'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2, RefreshCw, MessageCircle, Copy, Check, LogOut, Search, ChevronDown, Trash2, AlertTriangle } from 'lucide-react';
import { listarPedidos, atualizarPedido, excluirPedido, type PedidoRegistro, type PedidoStatus } from '@/lib/mc177Pedidos';

const LS_SENHA = 'mc177_painel_chave';

const STATUS_ORDEM: PedidoStatus[] = ['aguardando_pagamento', 'pago', 'separando', 'enviado', 'entregue', 'cancelado'];

const STATUS_INFO: Record<PedidoStatus, { label: string; curto: string; cls: string; num: string }> = {
    aguardando_pagamento: { label: 'Aguardando Pix', curto: 'Aguardando', cls: 'bg-yellow-950/60 text-yellow-300 border-yellow-800', num: 'text-yellow-300' },
    pago: { label: 'Pago', curto: 'Pagos', cls: 'bg-emerald-950/60 text-emerald-300 border-emerald-800', num: 'text-emerald-300' },
    separando: { label: 'Separando', curto: 'Separando', cls: 'bg-violet-950/60 text-violet-300 border-violet-800', num: 'text-violet-300' },
    enviado: { label: 'Enviado', curto: 'Enviados', cls: 'bg-sky-950/60 text-sky-300 border-sky-800', num: 'text-sky-300' },
    entregue: { label: 'Entregue', curto: 'Entregues', cls: 'bg-[#13261b] text-green-200 border-green-900', num: 'text-green-200' },
    cancelado: { label: 'Cancelado', curto: 'Cancelados', cls: 'bg-[#1a1a1a] text-gray-500 border-[#333]', num: 'text-gray-500' },
};

// Próximo passo natural de cada status (botão grande do card)
const PROXIMO: Partial<Record<PedidoStatus, { status: PedidoStatus; label: string; cls: string }>> = {
    aguardando_pagamento: { status: 'pago', label: '✓ Pix recebido — marcar PAGO', cls: 'bg-emerald-500 hover:bg-emerald-400' },
    pago: { status: 'separando', label: 'Começar a separar', cls: 'bg-violet-400 hover:bg-violet-300' },
    separando: { status: 'enviado', label: 'Marcar como ENVIADO', cls: 'bg-sky-400 hover:bg-sky-300' },
    enviado: { status: 'entregue', label: 'Marcar como ENTREGUE', cls: 'bg-green-300 hover:bg-green-200' },
};

type Filtro = 'todos' | PedidoStatus;

const brl = (v: number | string) => `R$ ${Number(v).toFixed(2).replace('.', ',')}`;
const dataHora = (iso: string) =>
    new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const fmtCpf = (c: string) => c.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
const fmtCep = (c: string) => c.replace(/(\d{5})(\d{3})/, '$1-$2');
const fmtTel = (t: string) =>
    t.length === 11 ? t.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3') : t.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');

// Pedido lançado à mão pelo extrato do banco (só nome e valor, sem endereço)
const ehManual = (p: PedidoRegistro) => p.origem === 'manual';

function textoEtiqueta(p: PedidoRegistro) {
    return [
        `Pedido ${p.codigo} - Camisetas: ${p.resumo_itens}`,
        p.nome,
        p.cpf && `CPF: ${fmtCpf(p.cpf)}`,
        p.telefone && `Tel: ${fmtTel(p.telefone)}`,
        p.rua && `${p.rua}, ${p.numero}${p.complemento ? ` - ${p.complemento}` : ''}`,
        (p.bairro || p.cidade) && [p.bairro, p.cidade].filter(Boolean).join(' - '),
        p.cep && `CEP: ${fmtCep(p.cep)}`,
        p.frete_servico ? `Frete: ${p.frete_servico} (${brl(p.frete_valor)})` : `Valor pago: ${brl(p.total)}`,
    ].filter(Boolean).join('\n');
}

export default function PainelPedidosPage() {
    const [senha, setSenha] = useState('');
    const [senhaInput, setSenhaInput] = useState('');
    const [pedidos, setPedidos] = useState<PedidoRegistro[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState('');
    const [filtro, setFiltro] = useState<Filtro>('todos');
    const [busca, setBusca] = useState('');
    const [aberto, setAberto] = useState<string | null>(null);
    const [salvando, setSalvando] = useState<string | null>(null);
    const [copiado, setCopiado] = useState<string | null>(null);
    const [atualizadoEm, setAtualizadoEm] = useState<Date | null>(null);
    const [obsEdit, setObsEdit] = useState<Record<string, string>>({});
    const [paraExcluir, setParaExcluir] = useState<PedidoRegistro | null>(null);
    const [excluindo, setExcluindo] = useState(false);

    const carregar = useCallback(async (chave: string) => {
        setLoading(true);
        setErro('');
        try {
            const lista = await listarPedidos(chave);
            setPedidos(lista);
            setSenha(chave);
            setAtualizadoEm(new Date());
            try { localStorage.setItem(LS_SENHA, chave); } catch { /* ignore */ }
        } catch (err) {
            const msg = err instanceof Error ? err.message : '';
            if (/senha_invalida/.test(msg)) {
                setErro('Senha incorreta.');
                setSenha('');
                setPedidos(null);
                try { localStorage.removeItem(LS_SENHA); } catch { /* ignore */ }
            } else {
                setErro('Não foi possível carregar os pedidos. Verifique a internet e tente de novo.');
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        try {
            const salva = localStorage.getItem(LS_SENHA);
            if (salva) carregar(salva);
        } catch { /* ignore */ }
    }, [carregar]);

    // Atualiza sozinho a cada 60s e quando o Malton volta para a aba
    useEffect(() => {
        if (!senha) return;
        const id = setInterval(() => {
            if (document.visibilityState === 'visible') carregar(senha);
        }, 60000);
        const onVisible = () => { if (document.visibilityState === 'visible') carregar(senha); };
        document.addEventListener('visibilitychange', onVisible);
        return () => {
            clearInterval(id);
            document.removeEventListener('visibilitychange', onVisible);
        };
    }, [senha, carregar]);

    const salvar = async (p: PedidoRegistro, status: PedidoStatus, extras: { rastreio?: string; obs?: string } = {}) => {
        setSalvando(p.codigo);
        try {
            await atualizarPedido(senha, p.codigo, status, extras);
            await carregar(senha);
        } catch {
            alert('Não foi possível atualizar o pedido. Tente novamente.');
        } finally {
            setSalvando(null);
        }
    };

    const mudarStatus = async (p: PedidoRegistro, status: PedidoStatus) => {
        if (status === p.status) return;
        let rastreio: string | undefined;
        if (status === 'enviado') {
            const r = window.prompt('Código de rastreio dos Correios (opcional):', p.rastreio || '');
            if (r === null) return;
            rastreio = r.trim() || undefined;
        }
        if (status === 'cancelado' && !window.confirm(`Cancelar o pedido ${p.codigo} de ${p.nome}?`)) return;
        await salvar(p, status, { rastreio });
    };

    const confirmarExclusao = async () => {
        if (!paraExcluir) return;
        setExcluindo(true);
        try {
            await excluirPedido(senha, paraExcluir.codigo);
            setAberto(null);
            setParaExcluir(null);
            await carregar(senha);
        } catch {
            alert('Não foi possível excluir o pedido. Tente novamente.');
        } finally {
            setExcluindo(false);
        }
    };

    const copiar = (id: string, texto: string) => {
        navigator.clipboard?.writeText(texto);
        setCopiado(id);
        setTimeout(() => setCopiado(null), 2000);
    };

    const resumo = useMemo(() => {
        const lista = pedidos ?? [];
        const contagem = Object.fromEntries(STATUS_ORDEM.map((s) => [s, lista.filter((p) => p.status === s).length])) as Record<PedidoStatus, number>;
        const pagos = lista.filter((p) => ['pago', 'separando', 'enviado', 'entregue'].includes(p.status));
        const recebido = pagos.reduce((acc, p) => acc + Number(p.total), 0);
        const camisetas = pagos.reduce((acc, p) => acc + p.quantidade, 0);
        // O que falta separar (pagos + separando), por tamanho
        const aSeparar: Record<string, number> = {};
        lista
            .filter((p) => p.status === 'pago' || p.status === 'separando')
            .forEach((p) => p.itens.forEach((i) => { aSeparar[i.tamanho] = (aSeparar[i.tamanho] || 0) + i.qtd; }));
        const aSepararTxt = ['P', 'M', 'G', 'GG', 'G1', 'G2', 'G3']
            .filter((t) => aSeparar[t])
            .map((t) => `${aSeparar[t]}x ${t}`)
            .join(' • ');
        const semWhats = lista.filter((p) => p.status === 'aguardando_pagamento' && !p.whatsapp_confirmado_em && p.origem !== 'manual').length;
        return { contagem, recebido, camisetas, aSepararTxt, semWhats, total: lista.length };
    }, [pedidos]);

    const visiveis = useMemo(() => {
        const q = busca.trim().toLowerCase();
        const qDigits = q.replace(/\D/g, '');
        return (pedidos ?? []).filter((p) => {
            if (filtro !== 'todos' && p.status !== filtro) return false;
            if (!q) return true;
            return (
                p.nome.toLowerCase().includes(q) ||
                (p.nome_pagador || '').toLowerCase().includes(q) ||
                p.codigo.toLowerCase().includes(q) ||
                p.cidade.toLowerCase().includes(q) ||
                (qDigits.length >= 3 && (p.cpf.includes(qDigits) || p.telefone.includes(qDigits))) ||
                brl(p.total).toLowerCase().includes(q)
            );
        });
    }, [pedidos, filtro, busca]);

    // ---------------- LOGIN ----------------
    if (!senha) {
        return (
            <main className="min-h-[100dvh] bg-black text-gray-200 font-sans flex items-center justify-center p-4">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (senhaInput.trim()) carregar(senhaInput.trim());
                    }}
                    className="w-full max-w-sm bg-[#0b0b0b] border border-[#2e2e2e] p-6"
                >
                    <h1 className="text-base font-black text-white uppercase tracking-wider">Pedidos // USA Tour 2027</h1>
                    <p className="text-xs text-gray-500 mt-1 mb-5">Acesso restrito ao Malton Coimbra 177.</p>
                    <label className="text-[11px] text-gray-400 uppercase font-bold block mb-1">Senha</label>
                    <input
                        type="password"
                        autoFocus
                        autoComplete="current-password"
                        value={senhaInput}
                        onChange={(e) => setSenhaInput(e.target.value)}
                        className="w-full bg-black border border-[#2e2e2e] text-white p-3.5 text-base focus:outline-none focus:border-mm-orange"
                    />
                    {erro && <p className="text-sm text-red-400 mt-2">{erro}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-4 bg-mm-orange hover:bg-mm-orange-hover text-black font-black uppercase text-sm tracking-wider py-3.5 flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                        {loading && <Loader2 size={16} className="animate-spin" />}
                        Entrar
                    </button>
                </form>
            </main>
        );
    }

    // ---------------- PAINEL ----------------
    return (
        <main className="min-h-[100dvh] bg-black text-gray-200 font-sans pb-16">
            <header className="sticky top-0 z-20 bg-black/95 backdrop-blur border-b border-[#1f1f1f] px-3 sm:px-4 py-2.5">
                <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
                    <div className="min-w-0">
                        <h1 className="text-sm font-black text-white uppercase tracking-wider truncate">Pedidos USA Tour</h1>
                        <p className="text-[10px] text-gray-500">
                            {atualizadoEm ? `Atualizado às ${atualizadoEm.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : ''}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                            type="button"
                            onClick={() => carregar(senha)}
                            disabled={loading}
                            className="bg-[#161616] border border-[#333] active:border-mm-orange text-white h-10 px-3 text-xs font-bold uppercase flex items-center gap-1.5"
                        >
                            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                            Atualizar
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                try { localStorage.removeItem(LS_SENHA); } catch { /* ignore */ }
                                setSenha('');
                                setPedidos(null);
                            }}
                            className="bg-[#161616] border border-[#333] text-gray-400 h-10 w-10 flex items-center justify-center"
                            aria-label="Sair"
                        >
                            <LogOut size={15} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-3">
                {erro && <p className="text-sm text-red-400 mb-3">{erro}</p>}

                {/* Resumo */}
                <div className="grid grid-cols-2 gap-2 mb-2">
                    <div className="bg-[#0b0b0b] border border-[#222] p-3">
                        <span className="text-[10px] text-gray-500 uppercase font-bold block">Recebido (pagos)</span>
                        <span className="text-lg font-black text-white">{brl(resumo.recebido)}</span>
                    </div>
                    <div className="bg-[#0b0b0b] border border-[#222] p-3">
                        <span className="text-[10px] text-gray-500 uppercase font-bold block">Camisetas pagas</span>
                        <span className="text-lg font-black text-white">{resumo.camisetas}</span>
                    </div>
                </div>

                {resumo.aSepararTxt && (
                    <div className="mb-2 p-3 border border-violet-900 bg-violet-950/30 text-xs text-violet-200">
                        <span className="font-black uppercase text-[10px] block text-violet-300 mb-0.5">Para separar (pagos)</span>
                        <span className="text-sm font-black">{resumo.aSepararTxt}</span>
                    </div>
                )}

                {resumo.semWhats > 0 && (
                    <div className="mb-2 p-3 border border-mm-orange/60 bg-mm-orange/10 text-xs text-orange-200 leading-snug">
                        <strong>{resumo.semWhats}</strong> pedido(s) aguardando Pix em que o cliente ainda <strong>não confirmou que enviou o pedido no WhatsApp</strong>. Os dados estão aqui mesmo assim — confira o Pix no banco.
                    </div>
                )}

                {/* Filtros por status (rolagem lateral no celular) */}
                <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1 -mx-3 px-3 sm:mx-0 sm:px-0 text-[11px] font-bold uppercase [scrollbar-width:none]">
                    {(['todos', ...STATUS_ORDEM] as Filtro[]).map((f) => {
                        const n = f === 'todos' ? resumo.total : resumo.contagem[f];
                        const ativo = filtro === f;
                        return (
                            <button
                                key={f}
                                type="button"
                                onClick={() => setFiltro(f)}
                                className={`h-9 px-3 border whitespace-nowrap flex items-center gap-1.5 ${
                                    ativo ? 'bg-mm-orange text-black border-mm-orange' : 'bg-[#0b0b0b] border-[#333] text-gray-300'
                                }`}
                            >
                                {f === 'todos' ? 'Todos' : STATUS_INFO[f].curto}
                                <span className={`font-black ${ativo ? 'text-black' : f === 'todos' ? 'text-white' : STATUS_INFO[f].num}`}>{n}</span>
                            </button>
                        );
                    })}
                </div>
                <div className="relative mb-3">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        type="search"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar nome do Pix, CPF, telefone ou valor"
                        className="w-full bg-[#0b0b0b] border border-[#2e2e2e] text-white pl-9 pr-3 py-3 text-base sm:text-sm focus:outline-none focus:border-mm-orange"
                    />
                </div>

                {/* Lista */}
                {!pedidos && loading && (
                    <p className="text-center text-sm text-gray-500 py-10 flex items-center justify-center gap-2">
                        <Loader2 size={16} className="animate-spin" /> Carregando pedidos...
                    </p>
                )}
                {pedidos && visiveis.length === 0 && (
                    <p className="text-center text-sm text-gray-500 py-10">Nenhum pedido encontrado.</p>
                )}
                <div className="space-y-2.5">
                    {visiveis.map((p) => {
                        const st = STATUS_INFO[p.status];
                        const expandido = aberto === p.codigo;
                        const proximo = PROXIMO[p.status];
                        const ocupado = salvando === p.codigo;
                        const waCliente = `https://wa.me/55${p.telefone}?text=${encodeURIComponent(
                            `Olá ${p.nome.split(' ')[0]}! Aqui é o Malton Coimbra 177, sobre o seu pedido ${p.codigo} da camiseta USA Tour 2027 (${p.resumo_itens}).`
                        )}`;
                        const obsValor = obsEdit[p.codigo] ?? p.obs_admin ?? '';
                        return (
                            <div key={p.codigo} className="bg-[#0b0b0b] border border-[#222]">
                                <button
                                    type="button"
                                    onClick={() => setAberto(expandido ? null : p.codigo)}
                                    className="w-full text-left p-3.5 active:bg-[#111]"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <div className="text-[15px] font-black text-white leading-tight">{p.nome}</div>
                                            {p.nome_pagador && (
                                                <div className="text-xs text-orange-300 mt-0.5">Pix pago por: {p.nome_pagador}</div>
                                            )}
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <div className="text-[15px] font-black text-mm-orange leading-tight">{brl(p.total)}</div>
                                            <span className={`inline-block mt-1 text-[10px] font-black uppercase px-1.5 py-0.5 border ${st.cls}`}>
                                                {st.label}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-white font-bold mt-1.5">👕 {p.resumo_itens}</div>
                                    <div className="text-[11px] text-gray-500 mt-0.5">
                                        {[p.codigo, dataHora(p.created_at), p.cidade].filter(Boolean).join(' • ')}
                                    </div>
                                    {ehManual(p) ? (
                                        <div className="mt-1.5 text-[11px] font-bold text-sky-400">
                                            📒 Lançado pelo extrato do banco (Pix recebido)
                                        </div>
                                    ) : (
                                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5 text-[11px] font-bold">
                                        <span className={p.whatsapp_confirmado_em ? 'text-emerald-500' : 'text-orange-400'}>
                                            {p.whatsapp_confirmado_em
                                                ? '✓ Confirmou que enviou no WhatsApp'
                                                : p.whatsapp_pedido_em
                                                    ? '⚠ Abriu o WhatsApp mas não confirmou o envio'
                                                    : '⚠ Não abriu o WhatsApp'}
                                        </span>
                                        <span className={p.comprovante_em ? 'text-emerald-500' : 'text-gray-500'}>
                                            {p.comprovante_em ? '✓ Disse que pagou' : '· Comprovante não enviado'}
                                        </span>
                                    </div>
                                    )}
                                    <div className="flex justify-center mt-1 text-gray-600">
                                        <ChevronDown size={16} className={`transition-transform ${expandido ? 'rotate-180' : ''}`} />
                                    </div>
                                </button>

                                {expandido && (
                                    <div className="border-t border-[#1f1f1f] p-3.5 space-y-3">
                                        {proximo && (
                                            <button
                                                type="button"
                                                disabled={ocupado}
                                                onClick={() => mudarStatus(p, proximo.status)}
                                                className={`w-full text-black font-black uppercase text-sm py-3.5 flex items-center justify-center gap-2 disabled:opacity-50 ${proximo.cls}`}
                                            >
                                                {ocupado && <Loader2 size={15} className="animate-spin" />}
                                                {proximo.label}
                                            </button>
                                        )}

                                        {!p.rua && (
                                            <p className="text-[11px] text-orange-300 border border-orange-900/60 bg-orange-950/20 p-2.5 leading-snug">
                                                Sem endereço cadastrado. Confira tamanho e endereço com o cliente no WhatsApp e anote na observação abaixo.
                                            </p>
                                        )}

                                        <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono bg-black border border-[#1a1a1a] p-3 leading-relaxed">
                                            {textoEtiqueta(p)}
                                            {p.rastreio ? `\nRastreio: ${p.rastreio}` : ''}
                                        </pre>

                                        <div className={`grid ${p.telefone ? 'grid-cols-2' : 'grid-cols-1'} gap-2 text-xs font-black uppercase`}>
                                            <button
                                                type="button"
                                                onClick={() => copiar(p.codigo, textoEtiqueta(p))}
                                                className="bg-[#161616] border border-[#333] text-white py-3 flex items-center justify-center gap-1.5"
                                            >
                                                {copiado === p.codigo ? <Check size={14} /> : <Copy size={14} />}
                                                {copiado === p.codigo ? 'Copiado' : 'Copiar dados'}
                                            </button>
                                            {p.telefone && (
                                            <a
                                                href={waCliente}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-[#25D366] text-black py-3 flex items-center justify-center gap-1.5"
                                            >
                                                <MessageCircle size={14} />
                                                Chamar cliente
                                            </a>
                                            )}
                                        </div>

                                        {/* Linha do tempo */}
                                        <div className="text-[11px] text-gray-400 grid grid-cols-2 gap-x-3 gap-y-0.5">
                                            <span>Pedido: {dataHora(p.created_at)}</span>
                                            {p.pago_em && <span>Pago: {dataHora(p.pago_em)}</span>}
                                            {p.separando_em && <span>Separando: {dataHora(p.separando_em)}</span>}
                                            {p.enviado_em && <span>Enviado: {dataHora(p.enviado_em)}</span>}
                                            {p.entregue_em && <span>Entregue: {dataHora(p.entregue_em)}</span>}
                                        </div>

                                        <div>
                                            <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Mudar status</label>
                                            <select
                                                value={p.status}
                                                disabled={ocupado}
                                                onChange={(e) => mudarStatus(p, e.target.value as PedidoStatus)}
                                                className="w-full bg-black border border-[#333] text-white p-3 text-base sm:text-sm"
                                            >
                                                {STATUS_ORDEM.map((s) => (
                                                    <option key={s} value={s}>{STATUS_INFO[s].label}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Observação interna</label>
                                            <textarea
                                                rows={2}
                                                value={obsValor}
                                                onChange={(e) => setObsEdit((prev) => ({ ...prev, [p.codigo]: e.target.value }))}
                                                placeholder="Ex.: trocou tamanho, retirada em mãos..."
                                                className="w-full bg-black border border-[#333] text-white p-3 text-base sm:text-sm resize-none"
                                            />
                                            {obsValor !== (p.obs_admin ?? '') && (
                                                <button
                                                    type="button"
                                                    disabled={ocupado}
                                                    onClick={async () => {
                                                        await salvar(p, p.status, { obs: obsValor });
                                                        setObsEdit((prev) => { const c = { ...prev }; delete c[p.codigo]; return c; });
                                                    }}
                                                    className="mt-1.5 w-full bg-[#161616] border border-mm-orange text-mm-orange text-xs font-black uppercase py-2.5"
                                                >
                                                    Salvar observação
                                                </button>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            disabled={ocupado}
                                            onClick={() => setParaExcluir(p)}
                                            className="w-full mt-1 border border-red-900 text-red-400 bg-red-950/20 active:bg-red-950/50 text-xs font-black uppercase py-3 flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <Trash2 size={14} />
                                            Excluir pedido
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
            {/* Pop-up de confirmação de exclusão */}
            {paraExcluir && (
                <div
                    className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
                    onClick={(e) => { if (e.target === e.currentTarget && !excluindo) setParaExcluir(null); }}
                >
                    <div role="alertdialog" aria-modal="true" aria-labelledby="titulo-excluir" className="w-full max-w-sm bg-[#0b0b0b] border border-red-900 p-5">
                        <div className="flex items-center gap-2 text-red-400">
                            <Trash2 size={18} />
                            <h2 id="titulo-excluir" className="text-base font-black uppercase tracking-wide">Excluir este pedido?</h2>
                        </div>

                        <div className="mt-3 bg-black border border-[#222] p-3 text-sm leading-snug">
                            <div className="font-black text-white">{paraExcluir.nome}</div>
                            <div className="text-gray-300">👕 {paraExcluir.resumo_itens} • {brl(paraExcluir.total)}</div>
                            <div className="text-[11px] text-gray-500 mt-0.5">
                                {paraExcluir.codigo} • {dataHora(paraExcluir.created_at)} • {STATUS_INFO[paraExcluir.status].label}
                            </div>
                        </div>

                        {['pago', 'separando', 'enviado', 'entregue'].includes(paraExcluir.status) && (
                            <div className="mt-3 p-2.5 border border-red-700 bg-red-950/50 text-red-300 text-xs font-bold flex gap-2">
                                <AlertTriangle size={15} className="flex-shrink-0" />
                                <span>Atenção: este pedido está marcado como {STATUS_INFO[paraExcluir.status].label.toUpperCase()}. Tem certeza que quer apagar?</span>
                            </div>
                        )}

                        <p className="text-xs text-gray-400 mt-3">
                            O pedido será apagado de vez e <strong className="text-white">não dá para desfazer</strong>.
                        </p>

                        <div className="grid grid-cols-2 gap-2 mt-4">
                            <button
                                type="button"
                                autoFocus
                                disabled={excluindo}
                                onClick={() => setParaExcluir(null)}
                                className="bg-[#161616] border border-[#333] text-white text-sm font-black uppercase py-3.5"
                            >
                                Voltar
                            </button>
                            <button
                                type="button"
                                disabled={excluindo}
                                onClick={confirmarExclusao}
                                className="bg-red-600 active:bg-red-700 text-white text-sm font-black uppercase py-3.5 flex items-center justify-center gap-2 disabled:opacity-60"
                            >
                                {excluindo && <Loader2 size={15} className="animate-spin" />}
                                Sim, excluir
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
