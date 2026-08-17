let productos = [
    {
        id: 1,
        nombre: "Aceite 20W50",
        marca: "Shell",
        precio: 42000,
        stock: 20
    },
    {
        id: 2,
        nombre: "Filtro de aceite",
        marca: "Bosch",
        precio: 18000,
        stock: 15
    }
];

exports.listar = () => {
    return productos;
};

exports.buscar = (id) => {
    return productos.find(producto => producto.id === id);
};

exports.agregar = (producto) => {
    producto.id = productos.length + 1;
    productos.push(producto);
    return producto;
};

exports.actualizar = (id, datos) => {
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return null;
    }

    producto.nombre = datos.nombre;
    producto.marca = datos.marca;
    producto.precio = datos.precio;
    producto.stock = datos.stock;

    return producto;
};

exports.eliminar = (id) => {
    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return false;
    }

    productos.splice(indice, 1);
    return true;
};
