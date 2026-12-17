import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CRMContext } from "../context/crmContext";
import Cliente from "./Cliente";

const Clientes = () => {
    const [clientes, guardarClientes] = useState([]);
    const [auth, guardarAuth] = useContext(CRMContext);
    const navigate = useNavigate();

    const consultar_api = async () => {
        try {
            const respuesta = await fetch("http://localhost:5000/clientes", {
                headers: {
                    Authorization: `Bearer ${auth.token}`
                }
            });
            const datos = await respuesta.json();
            console.log(datos);
            if (Array.isArray(datos)) {
                guardarClientes(datos);
            }
        } catch (error) {
            console.log(error);
            if (error.response && error.response.status === 500) {
                navigate("/iniciar-sesion");
            }
        }
    };

    useEffect(() => {
        if (auth.token !== "" && auth.auth) {
            consultar_api();
        } else {
            navigate("/iniciar-sesion");
        }
    }, [auth.token, auth.auth]);

    if (!auth.auth) {
        return null;
    }

    return (
        <>
            <h1>Clientes</h1>
            <Link to={"/clientes/nuevo"} className="btn btn-verde nvo-cliente">
                <i className="fas fa-plus-circle"></i>
                Nuevo Cliente
            </Link>
            <ul className="listado-clientes">
                {clientes.map(cliente => (
                    <Cliente
                        key={cliente._id}
                        cliente={cliente}
                        consultar_api={consultar_api}
                    />
                ))}
            </ul>
        </>
    );
};

export default Clientes;
