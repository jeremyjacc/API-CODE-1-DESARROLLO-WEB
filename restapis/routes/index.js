const express = require('express');
const cliente_controlador = require('../controladores/cliente_controlador');
const producto_controlador = require('../controladores/producto_controlador');
const pedido_controlador = require('../controladores/pedido_controlador');
const router = express.Router();

const usuario_controlador = require('../controladores/usuario_controlador')
module.exports = function () {

    // Rutas de Clientes
    router.get("/clientes", cliente_controlador.mostrar_clientes);
    router.get("/clientes/:idCliente", cliente_controlador.mostrar_cliente_por_id);
    router.post("/clientes", cliente_controlador.subirArchivo, cliente_controlador.nuevo_cliente);
    router.put("/clientes/:idCliente", cliente_controlador.subirArchivo, cliente_controlador.actualizar_cliente);
    router.delete("/clientes/:idCliente", cliente_controlador.eliminar_cliente)

    // Rutas de Productos
    router.get("/productos", producto_controlador.mostrar_productos);
    router.get("/productos/:idProducto", producto_controlador.mostrar_producto_por_id);
    router.post("/productos", producto_controlador.subirArchivo, producto_controlador.nuevo_producto);
    router.put("/productos/:idProducto", producto_controlador.subirArchivo, producto_controlador.actualizar_producto);
    router.delete("/productos/:idProducto", producto_controlador.eliminar_producto);

    // Rutas de Pedidos
    router.post("/pedidos", pedido_controlador.nuevo_pedido);
    router.get("/pedidos", pedido_controlador.mostrar_pedidos)

    // Rutas de Usuarios
    router.post('/crear-usuario', usuario_controlador.registrarUsuario)
    router.post('/autenticar-usuario', usuario_controlador.autenticarUsuario)

    return router

}