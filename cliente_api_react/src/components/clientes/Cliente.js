import React from "react";
import { Link } from "react-router-dom";

const Cliente = ({ cliente = {} }) => {
    const { _id, nombre, apellido, email, empresa, telefono, imagen } = cliente;
    return (
        <li className="cliente">
            <div className="info-cliente">
                <p className="nombre">{nombre} {apellido}</p>
                <p className="empresa">Empresa: {empresa}</p>
                <p>Email: {email}</p>
                <p>Tel: {telefono}</p>
                {
                    imagen ? (
                        <img
                            src={`http://localhost:5000/${imagen}`}
                            alt={nombre}
                            width={200}
                        />
                    ) : null
                }
            </div>
            <div className="acciones">
                <Link to={`/clientes/editar/${_id}`} className="btn btn-azul">
                    <i className="fas fa-pen-alt"></i>
                    Editar Cliente
                </Link>
                <button type="button" className="btn btn-rojo btn-eliminar">
                    <i className="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    );
};

export default Cliente;