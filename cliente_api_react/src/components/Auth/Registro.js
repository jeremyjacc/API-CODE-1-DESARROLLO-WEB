import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Registro = () => {
    const navigate = useNavigate();
    const [usuario, guardarUsuario] = useState({
        nombre: "",
        email: "",
        password: ""
    });

    const leerDatos = (e) => {
        guardarUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        });
    };

    const registrarUsuario = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/crear-usuario", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(usuario)
            });
            const data = await res.json();

            if (!res.ok) {
                Swal.fire({ icon: "error", title: "Error", text: data.mensaje });
                return;
            }

            Swal.fire("Registro", data.mensaje, "success");
            navigate("/iniciar-sesion");
        } catch (error) {
            console.log(error);
            Swal.fire("Error", "No se pudo crear el usuario", "error");
        }
    };

    return (
        <div className="login">
            <h2>Crear Cuenta</h2>
            <div className="contenedor-formulario">
                <form onSubmit={registrarUsuario}>
                    <div className="campo">
                        <label>Nombre</label>
                        <input
                            type="text"
                            name="nombre"
                            placeholder="Tu nombre"
                            required
                            onChange={leerDatos}
                        />
                    </div>

                    <div className="campo">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Tu email"
                            required
                            onChange={leerDatos}
                        />
                    </div>

                    <div className="campo">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Tu password"
                            required
                            onChange={leerDatos}
                        />
                    </div>

                    <input
                        type="submit"
                        value="Crear Cuenta"
                        className="btn btn-azul btn-block"
                    />
                </form>

                <p style={{ textAlign: "center", marginTop: "2rem" }}>
                    ¿Ya tienes cuenta? <Link to="/iniciar-sesion">Inicia Sesión</Link>
                </p>
            </div>
        </div>
    );
};

export default Registro;