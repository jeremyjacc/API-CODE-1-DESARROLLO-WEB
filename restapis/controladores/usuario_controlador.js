const Usuarios = require("../models/Usuarios")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
exports.registrarUsuario = async (req, res) => {
    const usuario = new Usuarios(req.body)
    try {
        usuario.password = await bcrypt.hash(String(req.body.password), 12)
        await usuario.save()
        res.json({ mensaje: 'El usuario ha sido creado correctamente ' })
    } catch (error) {
        res.status(400).json({ mensaje: 'El usuario no fue creado' })
        console.log('Error', error)
    }
}

exports.autenticarUsuario = async (req, res, next) => {
    const { email, password } = req.body
    const usuario = await Usuarios.findOne({ email })
    if (!usuario) {
        res.status(401).json({ mensaje: 'El usuarios no existe' })
    }
    else {
        if (!bcrypt.compareSync(password, usuario.password)) {
            res.status(401).json({ mensaje: "No coincide la contraseña" })
        }
        else {
            const token = jwt.sign({
                email: usuario.email,
                nombre: usuario.nombre,
                id: usuario._id
            }, "LLAVESECRETA",
                {
                    expiresIn: "1h",

                },
            );
            res.json({ token })
        }
    }
}