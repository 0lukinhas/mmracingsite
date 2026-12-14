// Feed de pedidos da camiseta USA Tour 2027 (Malton Coimbra 177).
// Projeto Supabase PRÓPRIO do Malton — totalmente separado do MM Pedidos/iFuel
// (ver supabase/mc177_pedidos.sql). A chave anon é pública por natureza;
// a tabela só é acessível pelas funções RPC abaixo.

export const SUPABASE_URL = 'https://vkqepmythwlwilobojod.supabase.co';
export const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZrcWVwbXl0aHdsd2lsb2Jvam9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNjY2ODcsImV4cCI6MjExMTY0MjY4N30.QXhn9U3hp16t-mjIW_tEhCovsrJLTfvmUFZM5YwUqdA';

// Tamanhos na ordem de exibição (infantis/baby look primeiro).
export const TAMANHOS = ['12M', '14L', '16XL', 'P', 'M', 'G', 'GG', 'G1', 'G2', 'G3'];

// Estoque atual por tamanho. Tamanho com 0 (ou ausente) aparece normal no site,
// mas ao tocar nele mostra "Esgotado" e o botão AVISE-ME (WhatsApp do Malton).
export const ESTOQUE: Record<string, number> = {
    '12M': 2,
    '14L': 4,
    '16XL': 2,
    P: 0,
    M: 0,
    G: 0,
    GG: 21,
    G1: 12,
    G2: 1,
    G3: 0,
};

export type PedidoStatus = 'aguardando_pagamento' | 'pago' | 'separando' | 'enviado' | 'entregue' | 'cancelado';

export interface PedidoItem {
    tamanho: string;
    qtd: number;
}

export interface PedidoDados {
    nome: string;
    cpf: string;
    telefone: string;
    nome_pagador?: string;
    cep: string;
    rua: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    itens: PedidoItem[];
    valor_unitario: number;
    frete_servico: string;
    frete_valor: number;
}

export interface PedidoRegistro extends PedidoDados {
    codigo: string;
    status: PedidoStatus;
    created_at: string;
    updated_at: string;
    resumo_itens: string;
    quantidade: number;
    valor_camisetas: number;
    total: number;
    whatsapp_pedido_em: string | null;
    whatsapp_confirmado_em: string | null;
    comprovante_em: string | null;
    pago_em: string | null;
    separando_em: string | null;
    enviado_em: string | null;
    entregue_em: string | null;
    rastreio: string | null;
    obs_admin: string | null;
    origem: string | null;
}

async function rpc<T>(fn: string, body: Record<string, unknown>): Promise<T> {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
        method: 'POST',
        headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) {
        let message = text;
        try {
            message = JSON.parse(text).message || text;
        } catch {
            /* resposta não-JSON */
        }
        throw new Error(message);
    }
    return (text ? JSON.parse(text) : null) as T;
}

function randomChars(len: number, alphabet: string) {
    const bytes = new Uint8Array(len);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

export function novoCodigoPedido() {
    return 'MC177-' + randomChars(6, 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
}

export function novoTokenPedido() {
    return randomChars(32, 'abcdefghijklmnopqrstuvwxyz0123456789');
}

/** Grava (ou atualiza, se ainda aguardando pagamento) o pedido. Tenta 3 vezes. */
export async function registrarPedido(codigo: string, token: string, dados: PedidoDados) {
    const payload = {
        ...dados,
        origem: 'vercel',
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    };
    let lastError: unknown;
    for (let tentativa = 0; tentativa < 3; tentativa++) {
        try {
            return await rpc<string>('mc177_registrar_pedido', { p_codigo: codigo, p_token: token, p: payload });
        } catch (err) {
            lastError = err;
            // Erros de validação não adiantam repetir
            if (err instanceof Error && /bloqueado|invalido|incompletos/.test(err.message)) throw err;
            await new Promise((r) => setTimeout(r, 800 * (tentativa + 1)));
        }
    }
    throw lastError;
}

/** Registra etapas do cliente: 'whatsapp' (abriu o WhatsApp), 'confirmou' (confirmou que enviou) ou 'comprovante' (já pagou). */
export function marcarEtapa(codigo: string, token: string, etapa: 'whatsapp' | 'confirmou' | 'comprovante') {
    return rpc<null>('mc177_marcar_etapa', { p_codigo: codigo, p_token: token, p_etapa: etapa }).catch(() => null);
}

export function resumoItens(itens: PedidoItem[]) {
    return itens.map((i) => `${i.qtd}x ${i.tamanho}`).join(', ');
}

export function listarPedidos(chave: string) {
    return rpc<PedidoRegistro[]>('mc177_listar_pedidos', { chave });
}

export function atualizarPedido(
    chave: string,
    codigo: string,
    status: PedidoStatus,
    extras: { rastreio?: string; obs?: string } = {}
) {
    return rpc<null>('mc177_atualizar_pedido', {
        chave,
        p_codigo: codigo,
        p_status: status,
        p_rastreio: extras.rastreio ?? null,
        p_obs: extras.obs ?? null,
    });
}

/** Exclui o pedido de vez (exige a senha do painel). Retorna false se não existia. */
export function excluirPedido(chave: string, codigo: string) {
    return rpc<boolean>('mc177_excluir_pedido', { chave, p_codigo: codigo });
}

export function cpfValido(cpf: string) {
    const d = cpf.replace(/\D/g, '');
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    const calc = (n: number) => {
        let soma = 0;
        for (let i = 0; i < n; i++) soma += Number(d[i]) * (n + 1 - i);
        const resto = (soma * 10) % 11;
        return resto === 10 ? 0 : resto;
    };
    return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}
