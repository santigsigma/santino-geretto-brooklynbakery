import Producto from "../models/Producto.js";

class ProductoRepository {
    constructor() {
        this.productos = [];
        this.nextId = 1;
    }

    findAll() {
        return this.productos;
    }

    findById(id) {
        return this.productos.find((producto) => producto.id === id);
    }

    findByNombre(nombre) {
        return this.productos.find(
            (producto) => producto.nombre.toLowerCase() === nombre.toLowerCase()
        );
    }

    create({ nombre, descripcion, precio, stock, idCategoria }) {
        const producto = new Producto(
            this.nextId++,
            nombre,
            descripcion,
            precio,
            stock,
            idCategoria
        );
        this.productos.push(producto);
        return producto;
    }

    update(id, { nombre, descripcion, precio, stock, idCategoria }) {
        const producto = this.findById(id);

        producto.nombre = nombre;
        producto.descripcion = descripcion;
        producto.precio = precio;
        producto.stock = stock;
        producto.idCategoria = idCategoria;

        return producto;
    }

    delete(id) {
        const index = this.productos.findIndex((producto) => producto.id === id);
        return this.productos.splice(index, 1)[0];
    }
}

export default new ProductoRepository();
