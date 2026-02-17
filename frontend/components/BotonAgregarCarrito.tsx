'use client';
import { useProducto } from '@/context/ProviderProducto';

interface Props {
    idproducto: number;
}

export default function BotonAgregarCarrito({ idproducto }: Props) {
    const { agregarCarrito } = useProducto();
    return (
        <button className="btn btn-success w-100" onClick={() => agregarCarrito(idproducto)}>
            Agregar al Carrito
        </button>
    );
}