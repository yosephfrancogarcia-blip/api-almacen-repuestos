const express = require("express");

const app = express();

app.use(express.json());


// ===============================
// RUTAS DE AUTENTICACIÓN
// ===============================

const authRoutes = require("./routes/authRoutes");

app.use("/auth", authRoutes);


// ===============================
// MIDDLEWARE DE AUTENTICACIÓN
// ===============================

const authMiddleware = require("./middleware/authMiddleware");


// ===============================
// RUTAS DE PRODUCTOS
// ===============================

const productosRoutes = require("./routes/productos.routes");


// ===============================
// PRODUCTOS PROTEGIDOS POR JWT
// ===============================

app.use("/productos", authMiddleware, productosRoutes);


// ===============================
// INICIAR SERVIDOR
// ===============================

const PORT = 3000;

const server = app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

server.on("error", (error) => {
    console.error("Error del servidor:", error);
});