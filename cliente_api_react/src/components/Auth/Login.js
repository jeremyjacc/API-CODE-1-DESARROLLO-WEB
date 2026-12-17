import React, { useState, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { CRMContext } from "../context/crmContext";

const Login = () => {
    const [auth, guardarAuth] = useContext(CRMContext);
    const navigate = useNavigate();
    const [credenciales, guardarCredenciales] = useState({
        email: "",
        password: ""
    });

    const leerDatos = (e) => {
        guardarCredenciales({
            ...credenciales,
            [e.target.name]: e.target.value
        });
    };

    const iniciarSesion = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/autenticar-usuario", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credenciales)
            });
            const data = await res.json();

            if (!res.ok) {
                Swal.fire({ icon: "error", title: "Error", text: data.mensaje });
                return;
            }

            // Guardar el JWT en localStorage y en el Context
            localStorage.setItem("token", data.token);
            guardarAuth({
                token: data.token,
                auth: true
            });
            Swal.fire("Bienvenido", "Has iniciado sesión", "success");
            navigate("/cliente");
        } catch (error) {
            console.log(error);
            Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
    };

    return (
        <div className="login">
            <h2>Iniciar Sesión</h2>
            <div className="contenedor-formulario">
                <form onSubmit={iniciarSesion}>
                    <div className="campo">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email para iniciar sesión"
                            required
                            onChange={leerDatos}
                        />
                    </div>

                    <div className="campo">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password para iniciar sesión"
                            required
                            onChange={leerDatos}
                        />
                    </div>

                    <input
                        type="submit"
                        value="Iniciar Sesión"
                        className="btn btn-verde btn-block"
                    />
                </form>

                <p style={{ textAlign: "center", marginTop: "2rem" }}>
                    ¿No tienes cuenta? <Link to="/crear-cuenta">Regístrate aquí</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;