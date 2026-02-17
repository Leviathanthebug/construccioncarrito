'use client';
import { useProducto } from '@/context/ProviderProducto';
import Link from 'next/link';

export default function CarritoPage() {
    const { carrito, eliminarCarrito } = useProducto();
    const total = carrito.reduce((acc, item) => acc + item.totalpagar, 0);

    return (
        <>
            <h1>Mi Carrito</h1>
            {carrito.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Imagen</th>
                                <th>Producto</th>
                                <th>Precio</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {carrito.map((item) => (
                                <tr key={item.idcarrito}>
                                    <td>
                                        <img
                                            src={item.producto?.urlImageProducto}
                                            alt={item.producto?.nombreProducto}
                                            width={80}
                                            height={80}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </td>
                                    <td>{item.producto?.nombreProducto}</td>
                                    <td>Lps. {item.totalpagar.toFixed(2)}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => eliminarCarrito(item.idcarrito)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="d-flex justify-content-between">
                        <h3>Total: Lps. {total.toFixed(2)}</h3>
                        <button className="btn btn-success">Proceder al pago</button>
                    </div>
                </>
            )}
            <Link href="/productos" className="btn btn-primary mt-3">
                Seguir comprando
            </Link>
        </>
    );
}