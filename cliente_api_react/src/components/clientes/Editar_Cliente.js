import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditarCliente = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cliente, guardarClientes] = useState({
        nombre: "",
        apellido: "",
        email: "",
        telefono: "",
        empresa: "",
        imagen: "",
    });

    const [archivo, guardarArchivo] = useState("");

    const consultarApi = async () => {
        try {
            const response = await fetch("http://localhost:5000/clientes/" + id);
            const data = await response.json();
            console.log(data);
            guardarClientes(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        consultarApi();
    }, []);

    const editarCliente = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("nombre", cliente.nombre);
        formData.append("apellido", cliente.apellido);
        formData.append("email", cliente.email);
        formData.append("telefono", cliente.telefono);
        formData.append("empresa", cliente.empresa);
        if (archivo) {
            formData.append("imagen", archivo);
        }

        try {
            const res = await fetch("http://localhost:5000/clientes/" + id, {
                method: "PUT",
                body: formData,
            });

            const data = await res.json();
            if (res.ok) {
                alert("Cliente editado correctamente");
                navigate("/clientes");
            } else {
                alert("Error al editar el cliente");
            }
        } catch (error) {
            console.log(error);
            alert("Hubo un error de conexión al editar el cliente");
        }
    };

    const leerDatos = (e) => {
        guardarClientes({
            ...cliente,
            [e.target.name]: e.target.value,
        });
    };

    const leerArchivos = (e) => {
        guardarArchivo(e.target.files[0]);
    };

    return (
        <div>
            <h2>Editar Cliente</h2>
            <form onSubmit={editarCliente}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre"
                        name="nombre"
                        onChange={leerDatos}
                        value={cliente.nombre || ""}
                    />
                </div>

                <div className="campo">
                    <label>Apellido:</label>
                    <input
                        type="text"
                        name="apellido"
                        placeholder="Apellido"
                        onChange={leerDatos}
                        value={cliente.apellido || ""}
                    />
                </div>

                <div className="campo">
                    <label>Correo:</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Correo"
                        onChange={leerDatos}
                        value={cliente.email || ""}
                    />
                </div>

                <div className="campo">
                    <label>Teléfono:</label>
                    <input
                        type="tel"
                        name="telefono"
                        placeholder="Teléfono"
                        onChange={leerDatos}
                        value={cliente.telefono || ""}
                    />
                </div>

                <div className="campo">
                    <label>Empresa:</label>
                    <input
                        type="text"
                        name="empresa"
                        placeholder="Empresa"
                        onChange={leerDatos}
                        value={cliente.empresa || ""}
                    />
                </div>

                <div className="campo">
                    <label>Imagen:</label>
                    {cliente.imagen ? (
                        <img
                            src={`http://localhost:5000/${cliente.imagen}`}
                            alt={cliente.nombre}
                            width={200}
                        />
                    ) : null}
                    <input
                        type="file"
                        name="imagen"
                        onChange={leerArchivos}
                    />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="Guardar Cambios" />
                </div>
            </form>
        </div>
    );
};

export default EditarCliente;