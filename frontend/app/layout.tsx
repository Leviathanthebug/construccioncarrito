import ProviderProducto from '@/context/ProviderProducto';
import NavBar from '@/components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Mi Tienda',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es">
            <body>
                <ProviderProducto>
                    <NavBar />
                    <div className="container mt-4">
                        {children}
                    </div>
                </ProviderProducto>
            </body>
        </html>
    );
}
