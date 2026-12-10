// 
const Clientes = require("../models/Clientes.js");
const multer = require("multer");
const shortid = require("shortid");
const path = require("path");

const configuracionMulter = {
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, path.join(__dirname, "../uploads"));
        },
        filename: (req, file, cb) => {
            const extension = file.mimetype.split("/")[1];
            cb(null, `${shortid.generate()}.${extension}`);
        }
    }),
    fileFilter(req, file, cb) {
        if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
            cb(null, true);
        } else {
            cb(new Error("Formato no válido"));
        }
    }
};

// Pasar la configuración y el campo
const upload = multer(configuracionMulter).single("imagen");

// Sube un archivo
exports.subirArchivo = (req, res, next) => {
    upload(req, res, function (error) {
        if (error) {
            return res.status(400).json({ mensaje: error.message });
        }
        return next();
    });
};

exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes = await Clientes.find({});
        res.json(clientes);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.nuevo_cliente = async (req, res, next) => {
    const cliente = new Clientes(req.body);
    try {
        if (req.file && req.file.filename) {
            cliente.imagen = req.file.filename;
        }
        await cliente.save();
        res.json({ mensaje: "Cliente agregado correctamente" });

    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.actualizar_cliente = async (req, res, next) => {
    try {
        let cliente_anterior = await Clientes.findById(req.params.idCliente);
        let nuevo_cliente = req.body
        if (req.file) {
            nuevo_cliente.imagen = req.file.filename
        } else {
            nuevo_cliente.imagen = cliente_anterior.imagen
        }
        let cliente = await Clientes.findOneAndUpdate(
            { _id: req.params.idCliente },
            nuevo_cliente,
            { new: true }
        )
        res.json(cliente);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.mostrar_cliente_por_id = async (req, res, next) => {
    try {
        const cliente = await Clientes.findById(req.params.idCliente);
        if (!cliente) {
            return res.json({ mensaje: "Este cliente no existe" });
        }
        res.json(cliente);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.eliminar_cliente = async (req, res, next) => {
    try {
        await Clientes.findOneAndDelete({
            _id: req.params.idCliente
        })
        res.json({
            mensaje: "cliente ha sido eliminado"
        }) 
        
    }
    catch (error) {
        console.log("error", error);
        next(error);
    }
}