import React from 'react';
import { Producto } from '@/models/Producto';
import BotonAgregarCarrito from './BotonAgregarCarrito';

export default function CardProducto(item: Producto) {
    return (
        <div className="card h-100">
            <img
                src={item.urlImageProducto}
                className="card-img-top"
                alt={item.nombreProducto}
                style={{ height: '200px', objectFit: 'cover' }}
            />
            <div className="card-body">
                <h5 className="card-title">{item.nombreProducto}</h5>
                <p className="card-text">Lps. {item.precioProducto}</p>
                <p className="card-text">ISV: {item.isvProducto}%</p>
                <p className="card-text">Stock: {item.stockProducto}</p>
                <BotonAgregarCarrito idproducto={item.id} />
            </div>
        </div>
    );
}