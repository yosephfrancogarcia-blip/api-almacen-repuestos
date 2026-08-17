const express = require("express");
const router = express.Router();

const controller = require("../controllers/productos.controller");

router.get("/", controller.listarProductos);
router.get("/:id", controller.buscarProducto);
router.post("/", controller.agregarProducto);
router.put("/:id", controller.actualizarProducto);
router.delete("/:id", controller.eliminarProducto);

module.exports = router;