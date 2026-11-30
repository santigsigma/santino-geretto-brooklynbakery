import productoService from "../services/ProductoService.js";
import ApiResponse from "../responses/ApiResponse.js";
import parseId from "../utils/parseId.js";

class ProductoController {
    getAll(req, res) {
        const productos = productoService.getAll();
        return ApiResponse.success(res, productos);
    }

    getById(req, res) {
        const producto = productoService.getById(parseId(req.params.id));
        return ApiResponse.success(res, producto);
    }

    create(req, res) {
        const producto = productoService.create(req.body);
        return ApiResponse.success(res, producto, 201);
    }

    update(req, res) {
        const producto = productoService.update(parseId(req.params.id), req.body);
        return ApiResponse.success(res, producto);
    }

    delete(req, res) {
        const producto = productoService.delete(parseId(req.params.id));
        return ApiResponse.success(res, producto);
    }
}

export default new ProductoController();
