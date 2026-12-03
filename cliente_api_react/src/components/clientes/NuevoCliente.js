import React, { useState } from "react";

const NuevoCliente = () => {
    const [cliente, guardarCliente] = useState({
        nombre: '',
        apellido: '',
        empresa: '',
        email: '',
        telefono: ''
    });
    const [archivo, guardarArchivos] = useState('');

    const agregarCliente = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nombre', cliente.nombre);
        formData.append('apellido', cliente.apellido);
        formData.append('empresa', cliente.empresa);
        formData.append('email', cliente.email);
        formData.append('telefono', cliente.telefono);
        if (archivo) {
            formData.append('imagen', archivo);
        }

        try {
            const res = await fetch('http://localhost:5000/clientes', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            console.log(data);
            alert('Se agregó un nuevo cliente');
        } catch (error) {
            console.log(error);
        }
    };

    const leerDatos = (e) => {
        guardarCliente({
            ...cliente,
            [e.target.name]: e.target.value
        });
    };

    const leerArchivos = (e) => {
        guardarArchivos(e.target.files[0]);
    };

    return (
        <div>
            <h2>Nuevo Cliente</h2>
            <form onSubmit={agregarCliente}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre Cliente"
                        name="nombre"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Apellido:</label>
                    <input
                        type="text"
                        placeholder="Apellido Cliente"
                        name="apellido"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Empresa:</label>
                    <input
                        type="text"
                        placeholder="Empresa Cliente"
                        name="empresa"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Email:</label>
                    <input
                        type="email"
                        placeholder="Email Cliente"
                        name="email"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Teléfono:</label>
                    <input
                        type="tel"
                        placeholder="Teléfono Cliente"
                        name="telefono"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Imagen:</label>
                    <input
                        type="file"
                        name="imagen"
                        onChange={leerArchivos}
                    />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="Agregar Cliente" />
                </div>
            </form>
        </div>
    );
};

export default NuevoCliente;