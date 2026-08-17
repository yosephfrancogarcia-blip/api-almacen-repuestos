const service = require("../services/productos.service");

exports.listarProductos = (req, res) => {
    res.json(service.listar());
};

exports.buscarProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const producto = service.buscar(id);

    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
};

exports.agregarProducto = (req, res) => {
    const producto = service.agregar(req.body);
    res.status(201).json(producto);
};

exports.actualizarProducto = (req, res) => {
    const id = parseInt(req.params.id);
    const producto = service.actualizar(id, req.body);

    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
};

exports.eliminarProducto = (req, res) => {
    const id = parseInt(req.params.id);

    if (service.eliminar(id)) {
        res.json({ mensaje: "Producto eliminado correctamente" });
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
};