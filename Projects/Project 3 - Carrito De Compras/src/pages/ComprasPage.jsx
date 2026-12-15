import { useContext } from "react";
import { Card } from "../components/Card";
import { CarritoContext } from "../context/CarritoContext";
import { ProductosContext } from "../context/ProductosContext";

export const ComprasPage = () => {
    const { productos } = useContext(ProductosContext);

    const { agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra } = useContext(CarritoContext);

    const handleAgregar = (compra) => {
        agregarCompra(compra);
    }

    const handleQuitar = (id) => {
        eliminarCompra(id);
    }
    
    return (
        <>
            <h1>Compras</h1>
            <hr />
            {productos.map((producto) => {
                return <Card id={producto.id} imagen={producto.image} titulo={producto.title} descripcion={producto.description} precio={producto.price} key={producto.id} handleAgregar={() => handleAgregar(producto)} handleQuitar={() => handleQuitar(producto.id)}/>
            })}
        </>
    )
}