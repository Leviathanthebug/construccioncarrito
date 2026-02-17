'use client';
import Link from 'next/link';
import React from 'react';
import { useProducto } from '@/context/ProviderProducto';

export default function NavBar() {
    const { carrito } = useProducto();
    return (
        <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">CEUTEC</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavbar">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" href="/productos">Productos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/adminproducto">Administrar</Link>
                        </li>
                    </ul>
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link" href="/carrito">
                                <button className="btn btn-warning">
                                    Carrito <span className="badge bg-secondary">{carrito.length}</span>
                                </button>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}