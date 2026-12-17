const Productos = require("../models/Productos.js");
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

exports.mostrar_productos = async (req, res, next) => {
    try {
        const productos = await Productos.find({});
        res.json(productos);

    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.nuevo_producto = async (req, res, next) => {
    const nuevoproducto = new Productos(req.body);

    try {
        if (req.file && req.file.filename) {
            nuevoproducto.imagen = req.file.filename;
        }
        await nuevoproducto.save();
        res.json("Producto agregado exitosamente");

    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.actualizar_producto = async (req, res, next) => {
    try {
        let producto_anterior = await Productos.findById(req.params.idProducto)
        let nuevo_producto = req.body
        if (req.file) {
            nuevo_producto.imagen = req.file.filename
        } else {
            nuevo_producto.imagen = producto_anterior.imagen
        }
        let producto = await Productos.findOneAndUpdate({ _id: req.params.idProducto },
            nuevo_producto, {
            new: true
        }
        )
        res.json(producto)
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.mostrar_producto_por_id = async (req, res, next) => {
    try {
        const producto = await Productos.findById(req.params.idProducto);
        if (!producto) {
            return res.json({ mensaje: "Este producto no existe" });
        }
        res.json(producto);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.eliminar_producto = async (req, res, next) => {
    try {
        await Productos.findOneAndDelete({
            _id: req.params.idProducto
        });
        res.json({
            mensaje: "El producto ha sido eliminado"
        });
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};