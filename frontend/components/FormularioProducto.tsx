'use client';
import React, { useState } from 'react';
import { useProducto } from '@/context/ProviderProducto';
import { Producto } from '@/models/Producto';
import TablaProducto from './TablaProducto';

export default function FormularioProducto() {
    const { producto, agregarProducto } = useProducto();

    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState(0);
    const [isv, setIsv] = useState(0);
    const [stock, setStock] = useState(0);
    const [imagenUrl, setImagenUrl] = useState('');

    async function agregarProductoLocal() {
        const productoNuevo: Producto = {
            id: producto.length + 1,
            nombreProducto: nombre,
            precioProducto: precio,
            isvProducto: isv,
            stockProducto: stock,
            urlImageProducto: imagenUrl
        };
        await agregarProducto(productoNuevo);
        setNombre('');
        setPrecio(0);
        setIsv(0);
        setStock(0);
        setImagenUrl('');
    }

    return (
        <div className="row">
            <div className="col-md-6">
                <h3>Mantenimiento productos</h3>
                <form className="form">
                    <input
                        className="form-control mb-2"
                        placeholder="Nombre del producto"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                    <input
                        className="form-control mb-2"
                        type="number"
                        placeholder="Precio"
                        value={precio}
                        onChange={(e) => setPrecio(Number(e.target.value))}
                    />
                    <input
                        className="form-control mb-2"
                        type="number"
                        placeholder="ISV %"
                        value={isv}
                        onChange={(e) => setIsv(Number(e.target.value))}
                    />
                    <input
                        className="form-control mb-2"
                        type="number"
                        placeholder="Stock"
                        value={stock}
                        onChange={(e) => setStock(Number(e.target.value))}
                    />
                    <input
                        className="form-control mb-2"
                        placeholder="URL de la imagen"
                        value={imagenUrl}
                        onChange={(e) => setImagenUrl(e.target.value)}
                    />
                    <button className="btn btn-primary mt-2" type="button" onClick={agregarProductoLocal}>
                        Agregar producto
                    </button>
                </form>
            </div>
            <div className="col-md-6">
                <h3>Listado de productos</h3>
                <TablaProducto />
            </div>
        </div>
    );
}