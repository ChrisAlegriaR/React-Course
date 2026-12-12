import { useContext } from "react";
import { Card } from "../components/Card";
import { CarritoContext } from "../context/CarritoContext";
import { ProductosContext } from "../context/ProductosContext";

export const ComprasPage = () => {
    const { productos } = useContext(ProductosContext);

    const { listaCompras, agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra } = useContext(CarritoContext);

    const handleAgregar = (compra) => {
        agregarCompra(compra);
    }

    const handleQuitar = (id) => {
        eliminarCompra(id);
    } 

    const handleAumentar = (id) => {

    }

    const handleDisminuir = (id) => {
        
    }
    
    return (
        <>
            <h1>Compras</h1>
            <hr />
            {productos.map((producto) => {
                return <Card imagen={producto.image} titulo={producto.title} descripcion={producto.description} precio={producto.price} key={producto.id} handleAgregar={() => handleAgregar(producto)} handleQuitar={() => handleQuitar(producto.id)}/>
            })}
        </>
    )
}