import { useState } from "react"

export const WheatherApp = () => {
    const urlBase = 'https://api.openweathermap.org/data/2.5/weather';

    const apiKey = '5a14d1df2b13b4153d0cb0d80ee479bc';

    const [ciudad, setCiudad] = useState('');

    const [dataClima, setDataClima] = useState(null)
    
    const handleCambioCiudad = (event) => {
        setCiudad(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if(ciudad.length > 0) fetchClima()
    }

    const fetchClima = async () => {
        try{
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${apiKey}`);
            const data = await response.json();
            setDataClima(data);
            console.log(data)
        } catch(error) {
            console.warn(error);
        }
    }
    
    return (
        <div className='container'>
            <h1>Aplicación de clima</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" value={ciudad} onChange={handleCambioCiudad}/>
                <button type="submit" >Buscar</button>
            </form>
        </div>
    )
}
