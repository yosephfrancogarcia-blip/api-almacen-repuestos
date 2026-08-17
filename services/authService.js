const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const usuarios = [
    {
        id: 1,
        usuario: "admin",
        password: bcrypt.hashSync("123456", 10)
    }
];

const SECRET_KEY = "clave_secreta_api_repuestos";

exports.login = (usuario, password) => {

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario
    );

    if (!usuarioEncontrado) {
        return null;
    }

    const passwordCorrecta = bcrypt.compareSync(
        password,
        usuarioEncontrado.password
    );

    if (!passwordCorrecta) {
        return null;
    }

    const token = jwt.sign(
        {
            id: usuarioEncontrado.id,
            usuario: usuarioEncontrado.usuario
        },
        SECRET_KEY,
        {
            expiresIn: "1h"
        }
    );

    return token;
};

exports.validarToken = (token) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        return null;
    }
};