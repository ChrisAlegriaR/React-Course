import { useState } from "react"

export const BuscadorPeliculas = () => {
    const [busqueda, setBusqueda] = useState('');

    const [peliculas, setPeliculas] = useState([]);

    const urlBase = 'https://api.themoviedb.org/3/search//movie';

    const apiKey = '908b93ff99a9388e160f852ebb35694f';

    const handleInputChange = (event) => {
        setBusqueda(event.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        fetchPeliculas();
    }

    const fetchPeliculas = async () => {
        try{
            const response = await fetch(`${urlBase}?query=${busqueda}&api_key=${apiKey}`)
            const data = await response.json();
            setPeliculas(data.results);
        } catch (error){
            console.warn(`Ha ocurrido un error: ` + error);
        }
    }

    return (
        <div className="container">
            <h1 className="title">Buscador De Peliculas</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Ingresa una pelicula" value={busqueda} onChange={handleInputChange}/>
                <button type="submit" className="search-button">Buscar</button>
            </form>
            <div className="movie-list">
                {
                    peliculas.map((pelicula) => (
                        <div key={pelicula.id} className="movie-card">
                            <img src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`} alt={pelicula.title} />
                            <h2>{pelicula.title}</h2>
                            <p>{pelicula.overview}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}