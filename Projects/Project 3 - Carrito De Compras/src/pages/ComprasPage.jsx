import { useEffect, useState } from "react"

export const ComprasPage = () => {
    const [productos, setProductos] = useState([]);

    const fetchProductos = async () => {
        try{
            const response = await fetch('https://fakestoreapi.com/products');
            const data = await response.json();
            console.log(data);
            setProductos(data);
        } catch(error){
            console.warn('Hubo un error: ' + error);
        }
    }

    useEffect(() => {
        fetchProductos();
    }, [])

    return (
        <>
            <h1>Compras</h1>
            <hr />
            
        </>
    )
}
