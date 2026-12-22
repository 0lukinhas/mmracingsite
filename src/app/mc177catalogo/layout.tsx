import type { Metadata } from 'next';
import { Barlow_Condensed, Chakra_Petch } from 'next/font/google';

const display = Barlow_Condensed({
    subsets: ['latin'],
    weight: ['700', '800', '900'],
    style: ['normal', 'italic'],
    variable: '--mc-display',
    display: 'swap',
});

const body = Chakra_Petch({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--mc-body',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'MM Motorsport - Performance Parts | Malton Coimbra 177',
    description: 'Conheça Malton Coimbra, o recorde do Civic 177 e o catálogo de peças de competição da MM Motorsport.',
    openGraph: {
        title: 'MM Motorsport - Performance Parts | Malton Coimbra 177',
        description: 'Os componentes do Honda Civic 177, recorde mundial FWD All Motor: 4,659 s a 246 km/h no 1/8 de milha.',
        images: [{ url: '/mc177catalogo/civic.jpg', width: 1024, height: 541, alt: 'Honda Civic 177 na pista de arrancada' }],
    },
};

export const viewport = { themeColor: '#050505' };

// As fontes vêm pelo next/font para não depender do @import do globals.css.
const escopoFontes = `
/* Laranja das latas MM: Pantone 1665 C */
.mc177{font-family:var(--mc-body),sans-serif;--color-mm-orange:#DC4405;--color-mm-orange-hover:#B83A04}
.mc177 .font-racing{font-family:var(--mc-display),'Barlow Condensed',sans-serif}
.mc177 .font-tactical{font-family:var(--mc-body),'Chakra Petch',sans-serif}
html:has(.mc177){scroll-behavior:smooth}
@media (prefers-reduced-motion: reduce){html:has(.mc177){scroll-behavior:auto}}
`;

export default function Mc177CatalogoLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={`mc177 ${display.variable} ${body.variable}`}>
            <style>{escopoFontes}</style>
            {children}
        </div>
    );
}
