const service = require("../services/authService");

module.exports = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            mensaje: "Token no proporcionado"
        });
    }

    const partes = authHeader.split(" ");

    if (partes.length !== 2 || partes[0] !== "Bearer") {
        return res.status(401).json({
            mensaje: "Formato de token inválido"
        });
    }

    const token = partes[1];

    const usuario = service.validarToken(token);

    if (!usuario) {
        return res.status(401).json({
            mensaje: "Token inválido o expirado"
        });
    }

    req.usuario = usuario;

    next();
};