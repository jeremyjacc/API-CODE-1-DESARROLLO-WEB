import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditarProducto = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [producto, guardarProducto] = useState({
        nombre: "",
        precio: "",
        imagen: "",
    });

    const [archivo, guardarArchivo] = useState("");

    const consultarApi = async () => {
        try {
            const response = await fetch("http://localhost:5000/productos/" + id);
            const data = await response.json();
            console.log(data);
            guardarProducto(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        consultarApi();
    }, []);

    const editarProducto = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("nombre", producto.nombre);
        formData.append("precio", producto.precio);
        if (archivo) {
            formData.append("imagen", archivo);
        }

        try {
            const res = await fetch("http://localhost:5000/productos/" + id, {
                method: "PUT",
                body: formData,
            });

            const data = await res.json();
            if (res.ok) {
                alert("Producto editado correctamente");
                navigate("/productos");
            } else {
                alert("Error al editar el producto: " + (data.mensaje || "Intenta nuevamente"));
            }
        } catch (error) {
            console.log(error);
            alert("Hubo un error de conexión al editar el producto");
        }
    };

    const leerDatos = (e) => {
        guardarProducto({
            ...producto,
            [e.target.name]: e.target.value,
        });
    };

    const leerArchivos = (e) => {
        guardarArchivo(e.target.files[0]);
    };

    return (
        <div>
            <h2>Editar Producto</h2>
            <form onSubmit={editarProducto}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre Producto"
                        name="nombre"
                        onChange={leerDatos}
                        value={producto.nombre || ""}
                    />
                </div>

                <div className="campo">
                    <label>Precio:</label>
                    <input
                        type="text"
                        name="precio"
                        placeholder="Precio"
                        onChange={leerDatos}
                        value={producto.precio || ""}
                    />
                </div>

                <div className="campo">
                    <label>Imagen:</label>
                    {producto.imagen ? (
                        <img
                            src={`http://localhost:5000/${producto.imagen}`}
                            alt={producto.nombre}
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

export default EditarProducto;
