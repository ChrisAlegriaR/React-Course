import { useContext } from "react";
import { Card } from "../components/Card";
import { ProductosContext } from "../context/productosContext";

export const ComprasPage = () => {
    const { productos } = useContext(ProductosContext);
    
    return (
        <>
            <h1>Compras</h1>
            <hr />
            {productos.map((producto) => {
                return <Card imagen={producto.image} titulo={producto.title} descripcion={producto.description} precio={producto.price} key={producto.id}/>
            })}
        </>
    )
}
