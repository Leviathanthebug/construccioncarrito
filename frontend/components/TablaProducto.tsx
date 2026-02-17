import React from 'react';
import { useProducto } from '@/context/ProviderProducto';
import { Producto } from '@/models/Producto';

export default function TablaProducto() {
    const { producto } = useProducto();
    return (
        <div>
            <h3>Tabla de productos</h3>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>ISV</th>
                        <th>Stock</th>
                        <th>Imagen</th>
                    </tr>
                </thead>
                <tbody>
                    {producto.map((p: Producto) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.nombreProducto}</td>
                            <td>${p.precioProducto}</td>
                            <td>{p.isvProducto}%</td>
                            <td>{p.stockProducto}</td>
                            <td><img src={p.urlImageProducto} alt={p.nombreProducto} width="100" height="100"/></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}