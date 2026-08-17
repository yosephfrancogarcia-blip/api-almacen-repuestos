const service = require("../services/authService");

exports.login = (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    const token = service.login(usuario, password);

    if (!token) {
        return res.status(401).json({
            mensaje: "Usuario o contraseña incorrectos"
        });
    }

    res.json({
        mensaje: "Login exitoso",
        token: token
    });
};