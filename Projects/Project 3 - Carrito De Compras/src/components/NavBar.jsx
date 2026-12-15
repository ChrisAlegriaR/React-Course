import { Badge } from "@mui/material"
import { ShoppingCart } from "@mui/icons-material"
import { NavLink } from "react-router-dom"
import { CarritoContext } from "../context/CarritoContext";
import { useContext } from "react";

export const NavBar = () => {
    const { listaCompras} = useContext(CarritoContext);
    
    return (
        <nav className="navbar md:navbar-expand bg-1">
            <div className="container-fluid">
                <NavLink to='/' className="navbar-brand" href="#">Carrito</NavLink>
                <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                    </div>
                    <div className="drawer-body mb-2 md:mb-0">
                        <ul className="nav navbar-nav me-auto">
                            <li className="nav-item">
                                <NavLink to='/' className="nav-link active" aria-current="page" href="#">Compras</NavLink>
                            </li>
                        </ul>
                        <NavLink to='/carrito'>
                            <Badge badgeContent={listaCompras.length} color="secondary">
                                <ShoppingCart color="white" />
                            </Badge>
                        </NavLink>
                    </div>
                </dialog>
            </div>
        </nav>
    )
}
