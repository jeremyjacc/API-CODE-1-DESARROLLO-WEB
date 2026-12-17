import React from "react";
import { Link } from "react-router-dom";
const Navegacion = () => {
    return (
        <aside className="sidebar col-3">
            <h2>Administracion</h2>
            <nav className="navegacion">
                <Link to={'/'} className="clientes"> Cliente</Link>
                <Link to={'/productos'} className="productos">Productos</Link>
                <Link to={'/pedidos'} className="pedidos">Pedidos</Link>
                <Link to={'/iniciar-sesion'}>Iniciar Sesión</Link>
                <Link to={'/crear-cuenta'}>Registrarse</Link>
            </nav>
        </aside>
    )
}

export default Navegacion;
