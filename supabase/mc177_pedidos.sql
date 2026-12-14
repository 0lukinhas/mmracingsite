-- ============================================================
-- FEED DE PEDIDOS // CAMISETA USA TOUR 2027 (MALTON COIMBRA 177)
-- Projeto Supabase PRÓPRIO do Malton — totalmente separado do
-- MM Pedidos / iFuel (outro banco, outras chaves, nenhum dado cruzado).
-- Executar no SQL Editor do projeto Supabase do Malton.
-- Pode ser executado de novo sem perder dados.
--
-- Segurança:
--  * A tabela NÃO é acessível diretamente pela chave pública (anon).
--  * O site só GRAVA pedidos via mc177_registrar_pedido() e marca as
--    etapas do cliente via mc177_marcar_etapa().
--  * LER/ATUALIZAR pedidos exige a senha do painel (hash SHA-256 em
--    mc177_admin_chave). A senha em si NUNCA vai para o repositório:
--      INSERT INTO public.mc177_admin_chave (chave_hash)
--      VALUES (encode(sha256(convert_to('SENHA_AQUI', 'UTF8')), 'hex'));
--    Trocar a senha: UPDATE mc177_admin_chave SET ativo = false; e inserir a nova.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.mc177_pedidos (
    codigo              TEXT PRIMARY KEY,
    token_edicao        TEXT NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    status              TEXT NOT NULL DEFAULT 'aguardando_pagamento',

    nome                TEXT NOT NULL,
    cpf                 TEXT NOT NULL,
    telefone            TEXT NOT NULL,
    nome_pagador        TEXT,
    cep                 TEXT NOT NULL,
    rua                 TEXT NOT NULL,
    numero              TEXT NOT NULL,
    complemento         TEXT,
    bairro              TEXT NOT NULL,
    cidade              TEXT NOT NULL,

    itens               JSONB NOT NULL DEFAULT '[]'::jsonb,   -- [{"tamanho":"G","qtd":2}, ...]
    resumo_itens        TEXT NOT NULL,                        -- "2x G, 1x M"
    quantidade          INT  NOT NULL DEFAULT 1,
    valor_unitario      NUMERIC(10, 2) NOT NULL,
    valor_camisetas     NUMERIC(10, 2) NOT NULL,
    frete_servico       TEXT,
    frete_valor         NUMERIC(10, 2) NOT NULL DEFAULT 0,
    total               NUMERIC(10, 2) NOT NULL,

    whatsapp_pedido_em  TIMESTAMPTZ,   -- cliente abriu o WhatsApp com o pedido
    whatsapp_confirmado_em TIMESTAMPTZ, -- cliente confirmou no site que enviou a mensagem
    comprovante_em      TIMESTAMPTZ,   -- cliente clicou em "já paguei / enviar comprovante"
    pago_em             TIMESTAMPTZ,
    separando_em        TIMESTAMPTZ,
    enviado_em          TIMESTAMPTZ,
    entregue_em         TIMESTAMPTZ,
    rastreio            TEXT,
    obs_admin           TEXT,
    origem              TEXT,
    user_agent          TEXT
);

ALTER TABLE public.mc177_pedidos DROP CONSTRAINT IF EXISTS mc177_pedidos_status_check;
ALTER TABLE public.mc177_pedidos ADD CONSTRAINT mc177_pedidos_status_check
    CHECK (status IN ('aguardando_pagamento', 'pago', 'separando', 'enviado', 'entregue', 'cancelado'));

ALTER TABLE public.mc177_pedidos ADD COLUMN IF NOT EXISTS whatsapp_confirmado_em TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_mc177_pedidos_created ON public.mc177_pedidos (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_mc177_pedidos_status  ON public.mc177_pedidos (status);

-- Sem políticas = ninguém acessa a tabela direto pela API pública.
ALTER TABLE public.mc177_pedidos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.mc177_pedidos FROM anon, authenticated;

CREATE TABLE IF NOT EXISTS public.mc177_admin_chave (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chave_hash  TEXT NOT NULL UNIQUE,
    ativo       BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.mc177_admin_chave ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.mc177_admin_chave FROM anon, authenticated;

-- ------------------------------------------------------------
-- Senha do painel
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.mc177_chave_ok(chave TEXT)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(length(chave) >= 8 AND EXISTS (
        SELECT 1 FROM public.mc177_admin_chave c
        WHERE c.ativo AND c.chave_hash = encode(sha256(convert_to(chave, 'UTF8')), 'hex')), false)
$$;
REVOKE ALL ON FUNCTION public.mc177_chave_ok(TEXT) FROM public, anon, authenticated;

-- ------------------------------------------------------------
-- SITE: grava (ou corrige) o pedido assim que o cliente preenche os dados
-- ------------------------------------------------------------
DROP FUNCTION IF EXISTS public.mc177_registrar_pedido(TEXT, TEXT, JSONB);
CREATE FUNCTION public.mc177_registrar_pedido(p_codigo TEXT, p_token TEXT, p JSONB)
RETURNS TEXT
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_nome     TEXT := left(btrim(coalesce(p->>'nome', '')), 120);
    v_cpf      TEXT := regexp_replace(coalesce(p->>'cpf', ''), '\D', '', 'g');
    v_tel      TEXT := regexp_replace(coalesce(p->>'telefone', ''), '\D', '', 'g');
    v_cep      TEXT := regexp_replace(coalesce(p->>'cep', ''), '\D', '', 'g');
    v_rua      TEXT := left(btrim(coalesce(p->>'rua', '')), 160);
    v_numero   TEXT := left(btrim(coalesce(p->>'numero', '')), 20);
    v_bairro   TEXT := left(btrim(coalesce(p->>'bairro', '')), 100);
    v_cidade   TEXT := left(btrim(coalesce(p->>'cidade', '')), 100);
    v_unit     NUMERIC := coalesce((p->>'valor_unitario')::NUMERIC, 0);
    v_frete    NUMERIC := coalesce((p->>'frete_valor')::NUMERIC, 0);
    v_itens    JSONB := '[]'::jsonb;
    v_resumo   TEXT;
    v_qtd      INT := 0;
    v_item     JSONB;
    v_tam      TEXT;
    v_q        INT;
BEGIN
    IF p_codigo !~ '^MC177-[A-Z0-9]{6}$' OR length(coalesce(p_token, '')) NOT BETWEEN 16 AND 64 THEN
        RAISE EXCEPTION 'codigo_invalido';
    END IF;
    IF length(v_nome) < 3 OR length(v_cpf) <> 11 OR length(v_tel) NOT BETWEEN 10 AND 11
       OR length(v_cep) <> 8 OR v_rua = '' OR v_numero = '' OR v_bairro = '' OR v_cidade = '' THEN
        RAISE EXCEPTION 'dados_incompletos';
    END IF;

    -- Itens: só tamanhos válidos, quantidades 1..20, total 1..30
    IF jsonb_typeof(p->'itens') <> 'array' THEN
        RAISE EXCEPTION 'pedido_invalido';
    END IF;
    FOR v_item IN SELECT * FROM jsonb_array_elements(p->'itens') LOOP
        v_tam := upper(btrim(coalesce(v_item->>'tamanho', '')));
        v_q := coalesce((v_item->>'qtd')::INT, 0);
        IF v_tam NOT IN ('12M', '14L', '16XL', 'P', 'M', 'G', 'GG', 'G1', 'G2', 'G3') OR v_q NOT BETWEEN 1 AND 20 THEN
            RAISE EXCEPTION 'pedido_invalido';
        END IF;
        v_itens := v_itens || jsonb_build_object('tamanho', v_tam, 'qtd', v_q);
        v_qtd := v_qtd + v_q;
    END LOOP;
    IF v_qtd NOT BETWEEN 1 AND 30 OR v_unit NOT BETWEEN 50 AND 500 OR v_frete NOT BETWEEN 0 AND 500 THEN
        RAISE EXCEPTION 'pedido_invalido';
    END IF;
    SELECT string_agg((i->>'qtd') || 'x ' || (i->>'tamanho'), ', ') INTO v_resumo FROM jsonb_array_elements(v_itens) i;

    INSERT INTO public.mc177_pedidos AS ped (
        codigo, token_edicao, nome, cpf, telefone, nome_pagador, cep, rua, numero, complemento,
        bairro, cidade, itens, resumo_itens, quantidade, valor_unitario, valor_camisetas,
        frete_servico, frete_valor, total, origem, user_agent
    ) VALUES (
        p_codigo, p_token, v_nome, v_cpf, v_tel,
        nullif(left(btrim(coalesce(p->>'nome_pagador', '')), 120), ''),
        v_cep, v_rua, v_numero,
        nullif(left(btrim(coalesce(p->>'complemento', '')), 100), ''),
        v_bairro, v_cidade, v_itens, v_resumo, v_qtd, v_unit, v_unit * v_qtd,
        left(coalesce(p->>'frete_servico', ''), 80), v_frete, v_unit * v_qtd + v_frete,
        left(coalesce(p->>'origem', ''), 40),
        left(coalesce(p->>'user_agent', ''), 300)
    )
    ON CONFLICT (codigo) DO UPDATE SET
        nome = EXCLUDED.nome, cpf = EXCLUDED.cpf, telefone = EXCLUDED.telefone,
        nome_pagador = EXCLUDED.nome_pagador, cep = EXCLUDED.cep, rua = EXCLUDED.rua,
        numero = EXCLUDED.numero, complemento = EXCLUDED.complemento, bairro = EXCLUDED.bairro,
        cidade = EXCLUDED.cidade, itens = EXCLUDED.itens, resumo_itens = EXCLUDED.resumo_itens,
        quantidade = EXCLUDED.quantidade, valor_unitario = EXCLUDED.valor_unitario,
        valor_camisetas = EXCLUDED.valor_camisetas, frete_servico = EXCLUDED.frete_servico,
        frete_valor = EXCLUDED.frete_valor, total = EXCLUDED.total, updated_at = now()
    WHERE ped.token_edicao = p_token AND ped.status = 'aguardando_pagamento';

    IF NOT FOUND THEN
        RAISE EXCEPTION 'pedido_bloqueado';
    END IF;
    RETURN p_codigo;
END $$;

-- SITE: registra as etapas do cliente ('whatsapp' = abriu o WhatsApp, 'confirmou' = confirmou que enviou, 'comprovante' = já pagou)
DROP FUNCTION IF EXISTS public.mc177_marcar_whatsapp(TEXT, TEXT);
CREATE OR REPLACE FUNCTION public.mc177_marcar_etapa(p_codigo TEXT, p_token TEXT, p_etapa TEXT)
RETURNS VOID
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
    UPDATE public.mc177_pedidos SET
        whatsapp_pedido_em = CASE WHEN p_etapa = 'whatsapp' THEN coalesce(whatsapp_pedido_em, now()) ELSE whatsapp_pedido_em END,
        whatsapp_confirmado_em = CASE WHEN p_etapa = 'confirmou' THEN coalesce(whatsapp_confirmado_em, now()) ELSE whatsapp_confirmado_em END,
        comprovante_em     = CASE WHEN p_etapa = 'comprovante' THEN coalesce(comprovante_em, now()) ELSE comprovante_em END
     WHERE codigo = p_codigo AND token_edicao = p_token
$$;

-- ------------------------------------------------------------
-- PAINEL DO MALTON (exige senha)
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.mc177_listar_pedidos(chave TEXT)
RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public.mc177_chave_ok(chave) THEN
        PERFORM pg_sleep(1.5);
        RAISE EXCEPTION 'senha_invalida';
    END IF;
    RETURN coalesce((
        SELECT jsonb_agg(to_jsonb(ped) - 'token_edicao' - 'user_agent' ORDER BY ped.created_at DESC)
        FROM public.mc177_pedidos ped
    ), '[]'::jsonb);
END $$;

DROP FUNCTION IF EXISTS public.mc177_atualizar_pedido(TEXT, TEXT, TEXT, TEXT, TEXT);
CREATE FUNCTION public.mc177_atualizar_pedido(
    chave TEXT, p_codigo TEXT, p_status TEXT, p_rastreio TEXT DEFAULT NULL, p_obs TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
    v_ordem INT;
BEGIN
    IF NOT public.mc177_chave_ok(chave) THEN
        PERFORM pg_sleep(1.5);
        RAISE EXCEPTION 'senha_invalida';
    END IF;
    -- posição na esteira: 0 aguardando, 1 pago, 2 separando, 3 enviado, 4 entregue (cancelado mantém datas)
    v_ordem := CASE p_status WHEN 'aguardando_pagamento' THEN 0 WHEN 'pago' THEN 1 WHEN 'separando' THEN 2
                             WHEN 'enviado' THEN 3 WHEN 'entregue' THEN 4 ELSE NULL END;
    UPDATE public.mc177_pedidos SET
        status       = coalesce(p_status, status),
        pago_em      = CASE WHEN v_ordem IS NULL THEN pago_em      WHEN v_ordem >= 1 THEN coalesce(pago_em, now())      ELSE NULL END,
        separando_em = CASE WHEN v_ordem IS NULL THEN separando_em WHEN v_ordem >= 2 THEN coalesce(separando_em, now()) ELSE NULL END,
        enviado_em   = CASE WHEN v_ordem IS NULL THEN enviado_em   WHEN v_ordem >= 3 THEN coalesce(enviado_em, now())   ELSE NULL END,
        entregue_em  = CASE WHEN v_ordem IS NULL THEN entregue_em  WHEN v_ordem >= 4 THEN coalesce(entregue_em, now())  ELSE NULL END,
        rastreio     = coalesce(nullif(btrim(p_rastreio), ''), rastreio),
        obs_admin    = coalesce(p_obs, obs_admin),
        updated_at   = now()
    WHERE codigo = p_codigo;
END $$;

-- Exclui um pedido de vez (testes, pedidos que não fecharam). O painel pede confirmação antes.
CREATE OR REPLACE FUNCTION public.mc177_excluir_pedido(chave TEXT, p_codigo TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public.mc177_chave_ok(chave) THEN
        PERFORM pg_sleep(1.5);
        RAISE EXCEPTION 'senha_invalida';
    END IF;
    DELETE FROM public.mc177_pedidos WHERE codigo = p_codigo;
    RETURN FOUND;
END $$;

REVOKE ALL ON FUNCTION public.mc177_registrar_pedido(TEXT, TEXT, JSONB) FROM public;
REVOKE ALL ON FUNCTION public.mc177_marcar_etapa(TEXT, TEXT, TEXT) FROM public;
REVOKE ALL ON FUNCTION public.mc177_listar_pedidos(TEXT) FROM public;
REVOKE ALL ON FUNCTION public.mc177_atualizar_pedido(TEXT, TEXT, TEXT, TEXT, TEXT) FROM public;
REVOKE ALL ON FUNCTION public.mc177_excluir_pedido(TEXT, TEXT) FROM public;
GRANT EXECUTE ON FUNCTION public.mc177_registrar_pedido(TEXT, TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mc177_marcar_etapa(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mc177_listar_pedidos(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mc177_atualizar_pedido(TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mc177_excluir_pedido(TEXT, TEXT) TO anon, authenticated;
