'use client';
import { useProducto } from '@/context/ProviderProducto';
import CardProducto from '@/components/CardProducto';

export default function ProductosPage() {
    const { producto } = useProducto();
    return (
        <>
            <h1>Productos disponibles</h1>
            <div className="row">
                {producto.map((prod) => (
                    <div key={prod.id} className="col-md-4 mb-4">
                        <CardProducto {...prod} />
                    </div>
                ))}
            </div>
        </>
    );
}