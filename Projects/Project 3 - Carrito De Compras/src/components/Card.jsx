import { useContext, useState } from "react"
import '../styles/card.css'
import { CarritoContext } from "../context/CarritoContext";

export const Card = ({ id, imagen, titulo, descripcion, precio, handleAgregar, handleQuitar }) => {
    const { listaCompras } = useContext(CarritoContext);

    const [added, setAdded] = useState(false);

    const clickAgregar = () => {
        handleAgregar();
        setAdded(true);
    }

    const clickQuitar = () => {
        handleQuitar();
        setAdded(false);
    }

    return (
        <div className="tarjeta">
            <img src={imagen} alt={titulo} className="tarjeta-imagen" />
            <div className="tarjeta-contenido">
                <h3 className="tarjeta-titulo">{titulo}</h3>
                <p className="tarjeta-descripcion">{descripcion}</p>
                <p className="tarjeta-precio">{precio}</p>
                {
                    listaCompras.some(item => item.id === id) ? (
                        <button type="button" className="boton-quitar" onClick={clickQuitar}>
                            Quitar del carrito
                        </button>
                    ) : (
                        <button type="button" className="boton-agregar" onClick={clickAgregar}>
                            Agregar al carrito
                        </button>
                    )
                }
            </div>
        </div>
    )
}
