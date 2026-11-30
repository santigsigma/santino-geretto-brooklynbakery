import productoRepository from "../repositories/ProductoRepository.js";
import categoriaService from "./CategoriaService.js";
import { BadRequestError, ConflictError, NotFoundError } from "../exceptions/AppError.js";
import { Messages } from "../enums/Messages.js";

class ProductoService {
    getAll() {
        return productoRepository.findAll();
    }

    getById(id) {
        const producto = productoRepository.findById(id);

        if (!producto) {
            throw new NotFoundError(Messages.PRODUCT_NOT_FOUND);
        }

        return producto;
    }

    create(data) {
        this.validate(data);
        this.checkDuplicated(data.nombre);

        return productoRepository.create(this.sanitize(data));
    }

    update(id, data) {
        this.getById(id);
        this.validate(data);
        this.checkDuplicated(data.nombre, id);

        return productoRepository.update(id, this.sanitize(data));
    }

    delete(id) {
        this.getById(id);

        return productoRepository.delete(id);
    }

    adjustStock(id, delta) {
        const producto = this.getById(id);

        return productoRepository.setStock(id, producto.stock + delta);
    }

    validate(data) {
        const { nombre, descripcion, precio, stock, idCategoria } = data ?? {};

        const nombreValido = typeof nombre === "string" && nombre.trim() !== "";
        const descripcionValida = descripcion === undefined || typeof descripcion === "string";
        const precioValido = typeof precio === "number" && precio >= 0;
        const stockValido = Number.isInteger(stock) && stock >= 0;
        const categoriaValida =
            idCategoria === undefined || (Number.isInteger(idCategoria) && idCategoria > 0);

        if (!nombreValido || !descripcionValida || !precioValido || !stockValido || !categoriaValida) {
            throw new BadRequestError(Messages.INVALID_DATA);
        }

        if (idCategoria !== undefined && !categoriaService.exists(idCategoria)) {
            throw new BadRequestError(Messages.CATEGORY_NOT_FOUND);
        }
    }

    checkDuplicated(nombre, idActual) {
        const existente = productoRepository.findByNombre(nombre.trim());

        if (existente && existente.id !== idActual) {
            throw new ConflictError(Messages.DUPLICATED_RESOURCE);
        }
    }

    sanitize({ nombre, descripcion, precio, stock, idCategoria }) {
        return {
            nombre: nombre.trim(),
            descripcion: descripcion?.trim() ?? "",
            precio,
            stock,
            idCategoria
        };
    }
}

export default new ProductoService();
