'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    motion,
    AnimatePresence,
    useInView,
    useScroll,
    useSpring,
    animate,
} from 'framer-motion';
import { ArrowRight, ArrowDown, Check, ExternalLink, Globe, Instagram, Plus, ShoppingBag, Trophy, X } from 'lucide-react';
import { catalogoEm, type Idioma, type Peca, type Secao } from './catalogo';
import { IDIOMAS, TEXTOS, type Textos } from './textos';

const WHATSAPP = 'https://wa.me/5548996653706';
const INSTAGRAM = 'https://www.instagram.com/maltoncoimbra/';
const CAMPANHA = '/mc177usa#camiseta';

// Vandão Tuning: número tirado do botão de WhatsApp do site oficial dele (vandaotuning.com.br).
const VANDAO_SITE = 'https://www.vandaotuning.com.br';
const VANDAO_WHATSAPP = '5545999888843';

const FILTROS = ['Todas', 'Motor', 'Embreagem'] as const;
type Filtro = (typeof FILTROS)[number];

const whatsUrl = (base: string, mensagem: string) => `${base}?text=${encodeURIComponent(mensagem)}`;

/* ---------- Idioma ---------- */

const CHAVE_IDIOMA = 'mc177catalogo-idioma';
const ehIdioma = (v: string | null | undefined): v is Idioma => v === 'pt' || v === 'en' || v === 'es';

type ContextoIdioma = { idioma: Idioma; t: Textos; locale: string; trocar: (i: Idioma) => void };
const IdiomaCtx = createContext<ContextoIdioma>({ idioma: 'pt', t: TEXTOS.pt, locale: 'pt-BR', trocar: () => {} });
const useIdioma = () => useContext(IdiomaCtx);

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Ícones de marca ---------- */

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.5 9.5 0 0 1-4.84-1.32l-.35-.21-3.6.94.96-3.5-.23-.36a9.46 9.46 0 0 1-1.45-5.05c0-5.24 4.27-9.5 9.52-9.5 2.54 0 4.93.99 6.72 2.79a9.43 9.43 0 0 1 2.78 6.72c0 5.24-4.27 9.5-9.5 9.5zm8.09-17.59A11.36 11.36 0 0 0 12.05.56C5.73.56.59 5.7.58 12.02c0 2.02.53 3.99 1.53 5.73L.48 23.7l6.08-1.6a11.4 11.4 0 0 0 5.48 1.4h.01c6.32 0 11.46-5.14 11.47-11.46 0-3.06-1.19-5.94-3.36-8.11z" />
        </svg>
    );
}

/* ---------- Animações utilitárias ---------- */

function Reveal({
    children,
    delay = 0,
    y = 28,
    className,
}: {
    children: React.ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

function Contador({ valor, casas = 0, duracao = 1.8 }: { valor: number; casas?: number; duracao?: number }) {
    const { locale } = useIdioma();
    const ref = useRef<HTMLSpanElement>(null);
    const visivel = useInView(ref, { once: true, margin: '-40px' });
    const [atual, setAtual] = useState(valor);

    useEffect(() => {
        if (!visivel) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const controle = animate(0, valor, {
            duration: duracao,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: setAtual,
        });
        return () => controle.stop();
    }, [visivel, valor, duracao]);

    return (
        <span ref={ref} className="tabular-nums">
            {atual.toLocaleString(locale, { minimumFractionDigits: casas, maximumFractionDigits: casas })}
        </span>
    );
}

/* ---------- Marca ---------- */

function Marca({ tamanho = 'md' }: { tamanho?: 'md' | 'lg' }) {
    const { t } = useIdioma();
    return (
        <a href="#inicio" className="group inline-flex flex-col leading-none select-none" aria-label={t.inicio}>
            <span
                className={`font-racing font-black italic uppercase tracking-tight ${
                    tamanho === 'lg' ? 'text-4xl' : 'text-[1.2rem] leading-[0.9] sm:text-3xl sm:leading-none'
                }`}
            >
                <span className="block sm:inline">Malton</span>
                <span className="sm:ml-[0.25em] whitespace-nowrap">
                    Coimbra <span className="text-mm-orange">177</span>
                </span>
            </span>
        </a>
    );
}

/* ---------- Seletor de idioma ---------- */

function SeletorIdioma() {
    const { idioma, trocar, t } = useIdioma();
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

    const atual = IDIOMAS.find((i) => i.id === idioma)!;

    return (
        <div ref={caixa} className="relative shrink-0">
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={aberto}
                aria-label={`${t.idioma}: ${atual.nome}`}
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
                        className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[11rem] border border-white/10 border-t-2 border-t-mm-orange bg-[#0d0d0d] py-1 shadow-2xl"
                    >
                        {IDIOMAS.map((i) => (
                            <li key={i.id} role="none">
                                <button
                                    type="button"
                                    role="menuitemradio"
                                    aria-checked={i.id === idioma}
                                    lang={i.html}
                                    onClick={() => {
                                        trocar(i.id);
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

/* ---------- Cabeçalho ---------- */

function Cabecalho() {
    const { t } = useIdioma();
    const [rolou, setRolou] = useState(false);
    const { scrollYProgress } = useScroll();
    const progresso = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

    useEffect(() => {
        const aoRolar = () => setRolou(window.scrollY > 24);
        aoRolar();
        window.addEventListener('scroll', aoRolar, { passive: true });
        return () => window.removeEventListener('scroll', aoRolar);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 border-b ${
                rolou
                    ? 'bg-[#070707]/85 backdrop-blur-md border-white/10'
                    : 'bg-[#070707] border-white/5'
            }`}
        >
            <div className="mx-auto flex h-16 sm:h-[76px] w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] items-center justify-between gap-3">
                <Marca />
                <nav aria-label={t.navegacao} className="flex items-center gap-4 sm:gap-8 font-tactical font-semibold text-[0.8rem] sm:text-[0.95rem]">
                    {[
                        ['#pecas', t.nav.pecas],
                        ['#piloto', t.nav.piloto],
                        ['#tour', t.nav.tour],
                    ].map(([href, rotulo]) => (
                        <a
                            key={href}
                            href={href}
                            className={`${href === '#piloto' ? 'hidden sm:inline' : ''} relative py-1 text-white/85 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-mm-orange after:transition-transform after:duration-300 hover:after:scale-x-100 whitespace-nowrap`}
                        >
                            {rotulo}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-2">
                    <a
                        href={WHATSAPP}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-tactical font-bold text-sm uppercase tracking-wider hover:border-mm-orange hover:text-mm-orange transition-colors tactical-notch"
                    >
                        <WhatsAppIcon className="w-4 h-4" />
                        {t.faleConosco}
                    </a>
                    <SeletorIdioma />
                </div>
            </div>
            <motion.div
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-[-1px] h-[2px] origin-left bg-mm-orange"
                style={{ scaleX: progresso }}
            />
        </header>
    );
}

/* ---------- Hero ---------- */

function Hero() {
    const { t } = useIdioma();
    return (
        <section aria-labelledby="principal" className="relative isolate overflow-hidden bg-[#050505] md:min-h-[min(88vh,760px)] md:flex md:items-center">
            {/* Foto: em fluxo no celular, fundo inteiro no desktop */}
            <motion.div
                className="relative aspect-[1024/541] md:absolute md:inset-0 md:aspect-auto -z-10"
                initial={{ scale: 1.12, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
            >
                <Image
                    src="/mc177catalogo/civic.jpg"
                    alt={t.heroAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[center_42%]"
                />
            </motion.div>
            {/* Degradês */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.94)_28%,rgba(5,5,5,0.35)_68%,rgba(5,5,5,0.15)_100%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden md:block h-40 bg-gradient-to-t from-[#050505] to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100vw*541/1024)] md:hidden bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

            {/* Linhas de velocidade */}
            <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-10 hidden md:flex flex-col gap-2 opacity-80">
                {[220, 150, 90].map((w, i) => (
                    <motion.span
                        key={w}
                        className="block h-[3px] bg-mm-orange ml-auto"
                        style={{ width: w }}
                        initial={{ x: 260, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.9, delay: 0.9 + i * 0.12, ease: EASE }}
                    />
                ))}
            </div>

            <div className="mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] pt-6 pb-10 md:py-24">

                <h1 id="principal" className="font-racing font-black italic uppercase leading-[0.88] tracking-[-0.01em] text-[clamp(2.25rem,7.4vw,6.2rem)] max-w-[12em] mb-5 sm:mb-6">
                    <motion.span
                        className="block w-[min(100%,clamp(17rem,44vw,36rem))] -ml-[1.5%] mb-2 sm:mb-3"
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
                    >
                        <span className="sr-only">MM Motorsport - </span>
                        <Image
                            src="/mc177catalogo/mm-motorsport-logo.webp"
                            alt=""
                            width={2000}
                            height={667}
                            priority
                            sizes="(min-width: 1024px) 576px, 80vw"
                            className="block w-full h-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                        />
                    </motion.span>
                    <motion.span
                        className="block"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                    >
                        {t.heroLinha2}
                    </motion.span>
                </h1>

                <motion.p
                    className="font-tactical text-[1rem] sm:text-lg text-white/75 max-w-[34rem] leading-relaxed mb-7 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
                >
                    {t.heroTexto}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
                >
                    <a
                        href="#pecas"
                        className="group inline-flex items-center gap-3 bg-mm-orange text-black px-6 py-3.5 font-racing font-black italic uppercase text-lg tracking-wide hover:bg-white transition-colors tactical-notch"
                    >
                        {t.explorar}
                        <ArrowDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" strokeWidth={2.6} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

/* ---------- Faixa do recorde ---------- */

function Marcas() {
    const { t } = useIdioma();
    const itens = [
        { id: 'tempo', valor: 4.659, casas: 3, unidade: 's', rotulo: t.marcas.tempo },
        { id: 'velocidade', valor: 246, casas: 0, unidade: 'km/h', rotulo: t.marcas.velocidade },
        { id: 'distancia', valor: 201, casas: 0, unidade: 'm', rotulo: t.marcas.distancia },
    ];
    return (
        <div aria-label={t.marcasRotulo} className="relative overflow-hidden bg-mm-orange text-black">
            {/* Listras diagonais de fundo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.09]"
                style={{ backgroundImage: 'repeating-linear-gradient(-55deg, #000 0 2px, transparent 2px 14px)' }}
            />
            {/* Brilho que atravessa a faixa */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
                initial={{ left: '-40%' }}
                whileInView={{ left: '140%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            />
            <div className="relative mx-auto grid grid-cols-3 w-[min(1180px,100%)]">
                {itens.map((item, i) => (
                    <motion.div
                        key={item.id}
                        className={`px-1.5 py-4 sm:px-4 sm:py-6 text-center ${i > 0 ? 'border-l border-black/20' : ''}`}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                    >
                        <strong className="block font-racing font-black italic leading-none tracking-tight text-[clamp(2rem,7vw,4.25rem)]">
                            <Contador valor={item.valor} casas={item.casas} />
                            <small className="ml-1 font-tactical not-italic font-bold text-[0.38em] tracking-normal align-baseline">
                                {item.unidade}
                            </small>
                        </strong>
                        <span className="mt-1.5 block font-tactical font-bold uppercase tracking-[0.02em] sm:tracking-[0.14em] text-[0.62rem] sm:text-sm whitespace-nowrap">
                            {item.rotulo}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

/* ---------- Piloto ---------- */

function Piloto() {
    const { t } = useIdioma();
    return (
        <section id="piloto" className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] py-16 sm:py-24 md:py-28 grid md:grid-cols-2 gap-10 md:gap-16 items-center scroll-mt-20">
            <div>
                <Reveal>
                    <p className="font-tactical font-bold text-[0.78rem] sm:text-sm tracking-[0.2em] text-mm-orange mb-3">{t.pilotoChamada}</p>
                    <h2 className="font-racing font-black italic uppercase leading-[0.9] text-[clamp(2.6rem,6vw,4.6rem)] mb-6">
                        Malton Coimbra
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="font-tactical text-white/70 text-[1rem] sm:text-[1.06rem] leading-relaxed mb-5 max-w-[38rem]">
                        {t.pilotoP1}
                    </p>
                </Reveal>
                <Reveal delay={0.18}>
                    <p className="font-tactical text-white/70 text-[1rem] sm:text-[1.06rem] leading-relaxed max-w-[38rem]">
                        {t.pilotoP2a}{' '}
                        <strong className="text-white font-bold bg-mm-orange/15 border-b-2 border-mm-orange px-1">{t.pilotoRecorde}</strong>
                        {t.pilotoP2b}
                    </p>
                </Reveal>
            </div>

            <Reveal delay={0.1} y={40} className="relative w-full max-w-[30rem] mx-auto md:mr-0">
                <div aria-hidden="true" className="absolute -top-3 -right-3 w-24 h-24 border-t-4 border-r-4 border-mm-orange" />
                <div aria-hidden="true" className="absolute -bottom-3 -left-3 w-24 h-24 border-b-4 border-l-4 border-mm-orange" />
                <div className="group relative overflow-hidden aspect-[4/5] bg-[#111]">
                    <Image
                        src="/mc177catalogo/malton.webp"
                        alt={t.pilotoAlt}
                        fill
                        sizes="(min-width: 768px) 560px, 100vw"
                        className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute left-4 bottom-4 font-racing font-black italic text-5xl sm:text-6xl text-white/90 leading-none">
                        #177
                    </span>
                </div>
            </Reveal>
        </section>
    );
}

/* ---------- Catálogo ---------- */

function CartaoPeca({ peca, onAbrir }: { peca: Peca; onAbrir: () => void }) {
    const { t } = useIdioma();
    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: EASE }}
            className="group relative flex flex-col bg-[#111111] border border-white/[0.08] hover:border-mm-orange/60 transition-colors"
        >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[3px] bg-mm-orange origin-left scale-x-[0.35] group-hover:scale-x-100 transition-transform duration-500" />
            <button
                type="button"
                onClick={onAbrir}
                aria-label={t.verFicha(peca.nome)}
                className="relative block aspect-[4/3] bg-white overflow-hidden cursor-zoom-in"
            >
                <Image
                    src={peca.imagem}
                    alt={peca.nome}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-5 transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <span className="absolute left-0 top-4 bg-black text-mm-orange font-tactical font-bold text-[0.7rem] tracking-[0.18em] uppercase px-3 py-1.5">
                    {t.filtros[peca.categoria]}
                </span>
            </button>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-racing font-black italic uppercase text-[1.6rem] leading-[1] mb-3">{peca.nome}</h3>
                <p className="font-tactical text-white/65 text-[0.95rem] leading-relaxed mb-5">{peca.resumo}</p>

                <button
                    type="button"
                    onClick={onAbrir}
                    className="mt-auto flex w-full items-center justify-between border-t border-white/10 py-3.5 font-tactical font-bold uppercase tracking-[0.14em] text-[0.8rem] text-white/90 hover:text-mm-orange transition-colors"
                >
                    {t.fichaCompleta}
                    <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90 group-hover:text-mm-orange" strokeWidth={2.6} />
                </button>

                <a
                    href={whatsUrl(WHATSAPP, t.mensagemPeca(peca.nome))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.consultarAria(peca.nome)}
                    className="mt-2 inline-flex items-center justify-center gap-2.5 bg-mm-orange text-black px-4 py-3 font-tactical font-bold uppercase tracking-wider text-sm hover:bg-[#25D366] transition-colors tactical-notch"
                >
                    <WhatsAppIcon className="w-[18px] h-[18px]" />
                    {t.consultar}
                </a>
            </div>
        </motion.article>
    );
}

function TituloSecao({ children }: { children: React.ReactNode }) {
    return (
        <h4 className="flex items-center gap-3 font-racing font-black italic uppercase text-[1.35rem] sm:text-2xl leading-none mb-4">
            <span aria-hidden="true" className="h-[3px] w-6 bg-mm-orange" />
            {children}
        </h4>
    );
}

function BlocoSecao({ secao }: { secao: Secao }) {
    if (secao.tipo === 'lista') {
        return (
            <section>
                <TituloSecao>{secao.titulo}</TituloSecao>
                <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                    {secao.itens.map((item) => (
                        <li key={item} className="flex gap-2.5 font-tactical text-[0.95rem] text-white/75 leading-snug">
                            <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-mm-orange rotate-45" />
                            {item}
                        </li>
                    ))}
                </ul>
            </section>
        );
    }
    if (secao.tipo === 'tabela') {
        return (
            <section>
                {secao.titulo && <TituloSecao>{secao.titulo}</TituloSecao>}
                <dl className="border border-white/10 divide-y divide-white/10">
                    {secao.linhas.map(([rotulo, valor]) => (
                        <div key={rotulo} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-4 px-4 py-2.5 odd:bg-white/[0.03]">
                            <dt className="font-tactical font-semibold uppercase tracking-wider text-[0.72rem] sm:text-[0.78rem] text-white/50 self-center">{rotulo}</dt>
                            <dd className="font-tactical font-semibold text-[0.92rem] text-white">{valor}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        );
    }
    if (secao.tipo === 'resultados') {
        return (
            <section>
                <TituloSecao>{secao.titulo}</TituloSecao>
                <div className="bg-mm-orange text-black p-4 sm:p-5">
                    <p className="flex items-center gap-2 font-tactical font-bold uppercase tracking-[0.14em] text-[0.8rem] mb-3">
                        <Trophy className="w-4 h-4" strokeWidth={2.6} />
                        {secao.recorde}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-black/20">
                        {secao.marcas.map((m) => (
                            <div key={m.rotulo} className="bg-mm-orange py-2.5 pr-2">
                                <span className="block font-racing font-black italic text-3xl leading-none">{m.valor}</span>
                                <span className="mt-1 block font-tactical font-bold uppercase tracking-wider text-[0.68rem]">{m.rotulo}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }
    return (
        <section className={secao.destaque ? 'border-l-[3px] border-mm-orange bg-white/[0.04] px-4 py-3.5 sm:px-5' : ''}>
            {secao.titulo && (
                <h4 className="font-tactical font-bold uppercase tracking-[0.16em] text-[0.8rem] text-mm-orange mb-1.5">{secao.titulo}</h4>
            )}
            {secao.paragrafos.map((p) => (
                <p key={p} className="font-tactical text-[0.95rem] text-white/80 leading-relaxed">{p}</p>
            ))}
        </section>
    );
}

function FichaCompleta({ peca, onFechar }: { peca: Peca; onFechar: () => void }) {
    const { t } = useIdioma();
    const fecharRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const anterior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        fecharRef.current?.focus();
        const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && onFechar();
        window.addEventListener('keydown', aoTeclar);
        return () => {
            document.body.style.overflow = anterior;
            window.removeEventListener('keydown', aoTeclar);
        };
    }, [onFechar]);

    return (
        <motion.div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
        >
            <div aria-hidden="true" className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onFechar} />
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="ficha-titulo"
                className="relative flex w-full max-w-4xl max-h-[92dvh] sm:max-h-[88vh] flex-col bg-[#0d0d0d] border border-white/10 border-t-[3px] border-t-mm-orange shadow-2xl"
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
            >
                <button
                    ref={fecharRef}
                    type="button"
                    onClick={onFechar}
                    aria-label={t.fecharFicha}
                    className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center bg-black text-white border border-white/15 hover:bg-mm-orange hover:text-black hover:border-mm-orange transition-colors"
                >
                    <X className="w-5 h-5" strokeWidth={2.6} />
                </button>

                <div className="overflow-y-auto overscroll-contain">
                    <div className="grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[320px] bg-white">
                            <Image src={peca.imagem} alt={peca.nome} fill sizes="(min-width: 768px) 400px, 100vw" className="object-contain p-6" />
                            <span className="absolute left-0 top-4 bg-black text-mm-orange font-tactical font-bold text-[0.7rem] tracking-[0.18em] uppercase px-3 py-1.5">
                                {t.filtros[peca.categoria]}
                            </span>
                        </div>
                        <div className="p-5 sm:p-7 md:pr-14">
                            <p className="font-tactical font-bold text-[0.72rem] tracking-[0.2em] text-mm-orange uppercase mb-2">{t.fichaCompleta}</p>
                            <h3 id="ficha-titulo" className="font-racing font-black italic uppercase text-[1.9rem] sm:text-[2.4rem] leading-[0.95] mb-4">
                                {peca.titulo}
                            </h3>
                            {peca.chamada && (
                                <p className="font-tactical font-semibold text-[0.98rem] text-white leading-snug border-l-[3px] border-mm-orange pl-3 mb-4">
                                    {peca.chamada}
                                </p>
                            )}
                            <div className="space-y-3">
                                {peca.introducao.map((p) => (
                                    <p key={p} className="font-tactical text-[0.95rem] text-white/70 leading-relaxed">{p}</p>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8 p-5 sm:p-7 border-t border-white/10">
                        {peca.secoes.map((secao, i) => (
                            <BlocoSecao key={i} secao={secao} />
                        ))}
                        <p className="font-racing font-black italic uppercase text-xl sm:text-2xl leading-tight text-white/90 pt-2">
                            {peca.fechamento}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 border-t border-white/10 bg-[#0a0a0a] p-4 sm:px-7">
                    <a
                        href={whatsUrl(WHATSAPP, t.mensagemPeca(peca.nome))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2.5 bg-mm-orange text-black px-4 py-3.5 font-tactical font-bold uppercase tracking-wider text-sm hover:bg-[#25D366] transition-colors tactical-notch"
                    >
                        <WhatsAppIcon className="w-[18px] h-[18px]" />
                        {t.consultar}
                    </a>
                    <button
                        type="button"
                        onClick={onFechar}
                        className="hidden sm:inline-flex items-center justify-center px-6 py-3.5 border border-white/15 font-tactical font-bold uppercase tracking-wider text-sm hover:border-white/40 transition-colors"
                    >
                        {t.voltar}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

function Catalogo() {
    const { idioma, t } = useIdioma();
    const catalogo = catalogoEm(idioma);
    const [filtro, setFiltro] = useState<Filtro>('Todas');
    const [abertaId, setAbertaId] = useState<string | null>(null);
    const fechar = useCallback(() => setAbertaId(null), []);
    const aberta = catalogo.find((p) => p.id === abertaId);
    const pecas = catalogo.filter((p) => filtro === 'Todas' || p.categoria === filtro);
    const contar = (f: Filtro) => (f === 'Todas' ? catalogo.length : catalogo.filter((p) => p.categoria === f).length);

    return (
        <section id="pecas" className="relative bg-[#0a0a0a] border-y border-white/[0.07] py-16 sm:py-24 scroll-mt-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />
            <div className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))]">
                <Reveal>
                    <p className="font-tactical font-bold text-[0.78rem] sm:text-sm tracking-[0.2em] text-mm-orange mb-3">{t.catalogoChamada}</p>
                    <h2 className="font-racing font-black italic uppercase leading-[0.9] text-[clamp(2.6rem,6vw,4.6rem)] mb-4">
                        {t.catalogoTitulo}
                    </h2>
                    <p className="font-tactical text-white/65 text-[1rem] sm:text-[1.06rem] max-w-[34rem]">
                        {t.catalogoTexto}
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <div role="group" aria-label={t.filtrarPor} className="flex flex-wrap gap-1.5 sm:gap-2 my-8">
                        {FILTROS.map((f) => {
                            const ativo = filtro === f;
                            return (
                                <button
                                    key={f}
                                    type="button"
                                    aria-pressed={ativo}
                                    onClick={() => setFiltro(f)}
                                    className={`relative inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 font-tactical font-bold uppercase tracking-wide sm:tracking-wider text-[0.78rem] sm:text-sm border transition-colors tactical-notch ${
                                        ativo
                                            ? 'text-black border-mm-orange'
                                            : 'text-white/85 border-white/15 bg-[#141414] hover:border-mm-orange/70 hover:text-white'
                                    }`}
                                >
                                    {ativo && (
                                        <motion.span
                                            layoutId="filtro-ativo"
                                            className="absolute inset-0 -z-0 bg-mm-orange"
                                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                        />
                                    )}
                                    <span className="relative">{t.filtros[f]}</span>
                                    <span className={`relative text-[0.7rem] ${ativo ? 'text-black/70' : 'text-white/40'}`}>{contar(f)}</span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <motion.div layout className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch" aria-live="polite">
                    <AnimatePresence mode="popLayout">
                        {pecas.map((peca) => (
                            <CartaoPeca key={peca.id} peca={peca} onAbrir={() => setAbertaId(peca.id)} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
            <AnimatePresence>{aberta && <FichaCompleta key={aberta.id} peca={aberta} onFechar={fechar} />}</AnimatePresence>
        </section>
    );
}

/* ---------- USA Tour ---------- */

function Tour() {
    const { t } = useIdioma();
    return (
        <section id="tour" className="relative overflow-hidden py-16 sm:py-24 md:py-28 scroll-mt-16">
            <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-mm-orange/10 blur-[120px]" />
            <div className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                <Reveal y={40} className="order-2 md:order-1">
                    <div className="group relative aspect-[859/1024] max-h-[36rem] mx-auto overflow-hidden bg-[#141414] border border-white/10">
                        <Image
                            src="/mc177catalogo/camiseta.jpg"
                            alt={t.tourAlt}
                            fill
                            sizes="(min-width: 768px) 520px, 100vw"
                            className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                    </div>
                </Reveal>
                <div className="order-1 md:order-2">
                    <Reveal>
                        <p className="font-tactical font-bold text-[0.78rem] sm:text-sm tracking-[0.2em] text-mm-orange mb-3">{t.tourChamada}</p>
                        <h2 className="font-racing font-black italic uppercase leading-[0.9] text-[clamp(2.6rem,6vw,4.6rem)] mb-6">
                            USA Tour 2027
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="font-tactical text-white/70 text-[1rem] sm:text-[1.06rem] leading-relaxed mb-7 max-w-[36rem]">
                            {t.tourTexto}
                        </p>
                    </Reveal>
                    <Reveal delay={0.18}>
                        <p className="font-racing font-black italic text-5xl sm:text-6xl leading-none mb-7">
                            <span className="text-mm-orange text-[0.5em] align-top mr-1">R$</span>{t.preco}
                        </p>
                        <Link
                            href={CAMPANHA}
                            className="group inline-flex items-center gap-3 bg-mm-orange text-black px-6 py-3.5 font-racing font-black italic uppercase text-lg tracking-wide hover:bg-white transition-colors tactical-notch"
                        >
                            <ShoppingBag className="w-5 h-5" strokeWidth={2.4} />
                            {t.comprar}
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" strokeWidth={2.6} />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

/* ---------- Vandão Tuning ---------- */

function Vandao() {
    const { t } = useIdioma();
    return (
        <section id="vandao" aria-labelledby="vandao-titulo" className="relative overflow-hidden border-t border-white/[0.07] bg-[#0a0a0a] py-16 sm:py-20 scroll-mt-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{ backgroundImage: 'repeating-linear-gradient(-55deg, #fff 0 1px, transparent 1px 16px)' }}
            />
            <div className="relative mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 md:gap-16 items-center">
                <Reveal y={30}>
                    <a
                        href={VANDAO_SITE}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Vandão Tuning - ${t.vandaoSite}`}
                        className="group relative block border border-white/10 bg-[#050505] px-8 py-10 sm:px-12 sm:py-14 hover:border-mm-orange/60 transition-colors"
                    >
                        <span aria-hidden="true" className="absolute -top-px -left-px w-16 h-16 border-t-[3px] border-l-[3px] border-mm-orange" />
                        <span aria-hidden="true" className="absolute -bottom-px -right-px w-16 h-16 border-b-[3px] border-r-[3px] border-mm-orange" />
                        <Image
                            src="/mc177catalogo/vandao-tuning-logo.png"
                            alt="Vandão Tuning"
                            width={2504}
                            height={1000}
                            sizes="(min-width: 768px) 420px, 80vw"
                            className="mx-auto w-full max-w-[26rem] h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                    </a>
                </Reveal>
                <div>
                    <Reveal>
                        <p className="font-tactical font-bold text-[0.78rem] sm:text-sm tracking-[0.2em] text-mm-orange mb-3">{t.vandaoChamada}</p>
                        <h2 id="vandao-titulo" className="font-racing font-black italic uppercase leading-[0.9] text-[clamp(2.4rem,5.4vw,4.2rem)] mb-5">
                            {t.vandaoTitulo}
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="font-tactical text-white/70 text-[1rem] sm:text-[1.06rem] leading-relaxed mb-7 max-w-[36rem]">{t.vandaoTexto}</p>
                    </Reveal>
                    <Reveal delay={0.18}>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <a
                                href={VANDAO_SITE}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-3 bg-mm-orange text-black px-6 py-3.5 font-racing font-black italic uppercase text-lg tracking-wide hover:bg-white transition-colors tactical-notch"
                            >
                                {t.vandaoSite}
                                <ExternalLink className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.4} />
                            </a>
                            <a
                                href={whatsUrl(`https://wa.me/${VANDAO_WHATSAPP}`, t.vandaoMensagem)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2.5 border border-white/15 px-6 py-3.5 font-tactical font-bold uppercase tracking-wider text-sm transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-black"
                            >
                                <WhatsAppIcon className="w-5 h-5" />
                                {t.vandaoWhats}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

/* ---------- Rodapé ---------- */

function Rodape() {
    return (
        <footer className="border-t border-white/10 bg-[#050505]">
            <div className="mx-auto flex flex-col sm:flex-row gap-6 sm:items-center justify-between w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] py-8">
                <Marca />
                <div className="flex gap-3">
                    <a
                        href={INSTAGRAM}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex flex-1 sm:flex-none items-center justify-center gap-2.5 border border-white/15 px-5 py-3 font-tactical font-bold uppercase tracking-wider text-sm transition-all hover:border-transparent hover:bg-[linear-gradient(45deg,#f9ce34,#ee2a7b_50%,#6228d7)]"
                    >
                        <Instagram className="w-5 h-5" />
                        Instagram
                    </a>
                    <a
                        href={WHATSAPP}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex flex-1 sm:flex-none items-center justify-center gap-2.5 border border-white/15 px-5 py-3 font-tactical font-bold uppercase tracking-wider text-sm transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-black"
                    >
                        <WhatsAppIcon className="w-5 h-5" />
                        WhatsApp
                    </a>
                </div>
            </div>
            <p className="pb-8 text-center font-tactical text-xs tracking-wider text-white/35">
                © {new Date().getFullYear()} MM Motorsport · Civic 177
            </p>
        </footer>
    );
}

export default function Mc177CatalogoPage() {
    const [idioma, setIdioma] = useState<Idioma>('pt');

    // Idioma inicial: ?lang= na URL, depois a última escolha salva, depois o idioma do navegador.
    useEffect(() => {
        const daUrl = new URLSearchParams(window.location.search).get('lang');
        let salvo: string | null = null;
        try {
            salvo = localStorage.getItem(CHAVE_IDIOMA);
        } catch {}
        const doNavegador = navigator.language?.slice(0, 2).toLowerCase();
        const inicial = ehIdioma(daUrl) ? daUrl : ehIdioma(salvo) ? salvo : ehIdioma(doNavegador) ? doNavegador : 'pt';
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (inicial !== 'pt') setIdioma(inicial);
    }, []);

    useEffect(() => {
        const info = IDIOMAS.find((i) => i.id === idioma)!;
        document.documentElement.lang = info.html;
        document.title = TEXTOS[idioma].tituloPagina;
    }, [idioma]);

    const trocar = useCallback((novo: Idioma) => {
        setIdioma(novo);
        try {
            localStorage.setItem(CHAVE_IDIOMA, novo);
        } catch {}
        const url = new URL(window.location.href);
        if (novo === 'pt') url.searchParams.delete('lang');
        else url.searchParams.set('lang', novo);
        window.history.replaceState(null, '', url);
    }, []);

    const info = IDIOMAS.find((i) => i.id === idioma)!;

    return (
        <IdiomaCtx.Provider value={{ idioma, t: TEXTOS[idioma], locale: info.locale, trocar }}>
            <div lang={info.html} className="min-h-screen bg-[#050505] text-white antialiased">
                <Cabecalho />
                <main id="inicio">
                    <Hero />
                    <Marcas />
                    <Piloto />
                    <Catalogo />
                    <Tour />
                    <Vandao />
                </main>
                <Rodape />
            </div>
        </IdiomaCtx.Provider>
    );
}
