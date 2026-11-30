import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Pedidos // USA Tour 2027',
    robots: { index: false, follow: false, nocache: true },
};

export default function PedidosLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
