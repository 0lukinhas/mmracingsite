'use client';

// Idioma compartilhado entre /mc177catalogo e /mc177usa.
// A escolha fica salva no aparelho e também vai na URL (?lang=en / ?lang=es),
// então quem trocou para inglês no catálogo já abre a página da camiseta em inglês.

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';

export type Idioma = 'pt' | 'en' | 'es';

export const IDIOMAS: { id: Idioma; sigla: string; nome: string; locale: string; html: string }[] = [
    { id: 'pt', sigla: 'PT', nome: 'Português', locale: 'pt-BR', html: 'pt-BR' },
    { id: 'en', sigla: 'EN', nome: 'English', locale: 'en-US', html: 'en' },
    { id: 'es', sigla: 'ES', nome: 'Español', locale: 'es-ES', html: 'es' },
];

const CHAVE = 'mc177-idioma';
const CHAVE_ANTIGA = 'mc177catalogo-idioma';

export const ehIdioma = (v: string | null | undefined): v is Idioma => v === 'pt' || v === 'en' || v === 'es';
export const infoIdioma = (i: Idioma) => IDIOMAS.find((x) => x.id === i)!;

/** Acrescenta ?lang= num link interno quando o idioma não é português. */
export const comIdioma = (href: string, idioma: Idioma) => {
    if (idioma === 'pt') return href;
    const [semHash, hash] = href.split('#');
    const sep = semHash.includes('?') ? '&' : '?';
    return `${semHash}${sep}lang=${idioma}${hash ? `#${hash}` : ''}`;
};

function salvar(idioma: Idioma) {
    try {
        localStorage.setItem(CHAVE, idioma);
    } catch {
        /* localStorage indisponível */
    }
}

/**
 * Idioma da página. Começa em português (igual ao HTML do servidor) e, ao abrir, usa:
 * ?lang= da URL, depois a última escolha salva, depois o idioma do navegador.
 */
export function useIdiomaMc177(titulos?: Record<Idioma, string>) {
    const [idioma, setIdioma] = useState<Idioma>('pt');

    useEffect(() => {
        const daUrl = new URLSearchParams(window.location.search).get('lang');
        let salvo: string | null = null;
        try {
            salvo = localStorage.getItem(CHAVE) ?? localStorage.getItem(CHAVE_ANTIGA);
        } catch {
            /* localStorage indisponível */
        }
        const doNavegador = navigator.language?.slice(0, 2).toLowerCase();
        const inicial: Idioma = ehIdioma(daUrl) ? daUrl : ehIdioma(salvo) ? salvo : ehIdioma(doNavegador) ? doNavegador : 'pt';
        if (ehIdioma(daUrl)) salvar(daUrl);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (inicial !== 'pt') setIdioma(inicial);
    }, []);

    useEffect(() => {
        document.documentElement.lang = infoIdioma(idioma).html;
        if (titulos) document.title = titulos[idioma];
    }, [idioma, titulos]);

    const trocar = useCallback((novo: Idioma) => {
        setIdioma(novo);
        salvar(novo);
        const url = new URL(window.location.href);
        if (novo === 'pt') url.searchParams.delete('lang');
        else url.searchParams.set('lang', novo);
        window.history.replaceState(window.history.state, '', url);
    }, []);

    return { idioma, trocar, info: infoIdioma(idioma) };
}

export function SeletorIdioma({
    idioma,
    onTrocar,
    rotulo = 'Idioma',
    className = '',
}: {
    idioma: Idioma;
    onTrocar: (i: Idioma) => void;
    rotulo?: string;
    className?: string;
}) {
    const [aberto, setAberto] = useState(false);
    const caixa = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!aberto) return;
        const fora = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberto(false);
        const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
        document.addEventListener('pointerdown', fora);
        document.addEventListener('keydown', tecla);
        return () => {
            document.removeEventListener('pointerdown', fora);
            document.removeEventListener('keydown', tecla);
        };
    }, [aberto]);

    const atual = infoIdioma(idioma);

    return (
        <div ref={caixa} className={`relative shrink-0 ${className}`}>
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={aberto}
                aria-label={`${rotulo}: ${atual.nome}`}
                onClick={() => setAberto((v) => !v)}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-2 font-tactical font-bold text-[0.78rem] sm:text-sm tracking-wider transition-colors ${
                    aberto ? 'border-mm-orange text-mm-orange' : 'border-white/15 text-white/85 hover:border-mm-orange hover:text-mm-orange'
                }`}
            >
                <Globe className="w-4 h-4" strokeWidth={2.2} />
                {atual.sigla}
            </button>
            <AnimatePresence>
                {aberto && (
                    <motion.ul
                        role="menu"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[11rem] border border-white/10 border-t-2 border-t-mm-orange bg-[#0d0d0d] py-1 shadow-2xl normal-case tracking-normal"
                    >
                        {IDIOMAS.map((i) => (
                            <li key={i.id} role="none">
                                <button
                                    type="button"
                                    role="menuitemradio"
                                    aria-checked={i.id === idioma}
                                    lang={i.html}
                                    onClick={() => {
                                        onTrocar(i.id);
                                        setAberto(false);
                                    }}
                                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left font-tactical text-sm transition-colors hover:bg-white/[0.06] ${
                                        i.id === idioma ? 'text-mm-orange font-bold' : 'text-white/85'
                                    }`}
                                >
                                    <span className="w-6 font-bold tracking-wider">{i.sigla}</span>
                                    <span className="flex-1">{i.nome}</span>
                                    {i.id === idioma && <Check className="w-4 h-4" strokeWidth={2.6} />}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
