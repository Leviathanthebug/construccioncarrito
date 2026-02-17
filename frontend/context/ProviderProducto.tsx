'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Producto } from '../models/Producto';

export interface CarritoItem {
    idcarrito: number;
    idproducto: number;
    totalpagar: number;
    producto?: Producto;
}

interface ProductoContextProps {
    producto: Producto[];
    carrito: CarritoItem[];
    obtenerProductos: () => Promise<void>;
    agregarProducto: (prod: Producto) => Promise<void>;
    agregarCarrito: (idproducto: number) => Promise<void>;
    eliminarCarrito: (idcarrito: number) => Promise<void>;
    obtenerCarrito: () => Promise<void>;
}

const ProductoContext = createContext<ProductoContextProps>({} as ProductoContextProps);

export const useProducto = () => {
    const context = useContext(ProductoContext);
    if (!context) throw new Error('useProducto debe usarse dentro de ProviderProducto');
    return context;
};

export default function ProviderProducto({ children }: { children: React.ReactNode }) {
    const [producto, setProducto] = useState<Producto[]>([]);
    const [carrito, setCarrito] = useState<CarritoItem[]>([]);

    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const obtenerProductos = async () => {
        try {
            const res = await fetch(`${API_URL}/producto`);
            if (!res.ok) throw new Error('Error al obtener productos');
            const data = await res.json();
            setProducto(data);
        } catch (error) {
            console.error('Error en obtenerProductos:', error);
        }
    };

    const agregarProducto = async (prod: Producto) => {
        try {
            const res = await fetch(`${API_URL}/producto`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(prod)
            });
            if (!res.ok) throw new Error('Error al agregar producto');
            await obtenerProductos();
        } catch (error) {
            console.error('Error en agregarProducto:', error);
        }
    };

    const obtenerCarrito = async () => {
        try {
            const res = await fetch(`${API_URL}/carrito`);
            if (!res.ok) throw new Error('Error al obtener carrito');
            const data = await res.json();
            setCarrito(data);
        } catch (error) {
            console.error('Error en obtenerCarrito:', error);
        }
    };

    const agregarCarrito = async (idproducto: number) => {
        try {
            const res = await fetch(`${API_URL}/carrito`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idproducto })
            });
            if (!res.ok) throw new Error('Error al agregar al carrito');
            await obtenerCarrito();
        } catch (error) {
            console.error('Error en agregarCarrito:', error);
        }
    };

    const eliminarCarrito = async (idcarrito: number) => {
        try {
            const res = await fetch(`${API_URL}/carrito/${idcarrito}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Error al eliminar del carrito');
            await obtenerCarrito();
        } catch (error) {
            console.error('Error en eliminarCarrito:', error);
        }
    };

    useEffect(() => {
        obtenerProductos();
        obtenerCarrito();
    }, []);

    return (
        <ProductoContext.Provider
            value={{
                producto,
                carrito,
                obtenerProductos,
                agregarProducto,
                agregarCarrito,
                eliminarCarrito,
                obtenerCarrito
            }}
        >
            {children}
        </ProductoContext.Provider>
    );
}