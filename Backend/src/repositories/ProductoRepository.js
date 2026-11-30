import Producto from "../models/Producto.js";

class ProductoRepository {
    constructor() {
        this.productos = [];
        this.nextId = 1;

        [
            ["Pan de campo", "Masa madre, corteza crocante", 4200, 12, 1],
            ["Baguette", "Clásica, recién horneada", 2500, 20, 1],
            ["Medialuna de manteca", "Hojaldrada y dulce", 1200, 40, 2],
            ["Budín de limón", "Con glaseado cítrico", 3800, 8, 2],
            ["Cookie de chips", "Chips de chocolate", 2800, 30, 3],
            ["Cookie de avena", "Avena y pasas de uva", 2600, 25, 3],
            ["Café con leche", "Taza grande", 3500, 50, 4],
            ["Limonada", "Con menta y jengibre", 3200, 15, 4]
        ].forEach(([nombre, descripcion, precio, stock, idCategoria]) =>
            this.create({ nombre, descripcion, precio, stock, idCategoria })
        );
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

    setStock(id, stock) {
        const producto = this.findById(id);
        producto.stock = stock;
        return producto;
    }

    delete(id) {
        const index = this.productos.findIndex((producto) => producto.id === id);
        return this.productos.splice(index, 1)[0];
    }
}

export default new ProductoRepository();
