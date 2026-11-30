import pedidoService from "../services/PedidoService.js";
import ApiResponse from "../responses/ApiResponse.js";
import parseId from "../utils/parseId.js";

class PedidoController {
    getMine(req, res) {
        return ApiResponse.success(res, pedidoService.getByCliente(req.user.id));
    }

    getById(req, res) {
        return ApiResponse.success(res, pedidoService.getById(req.user.id, parseId(req.params.id)));
    }

    create(req, res) {
        return ApiResponse.success(res, pedidoService.create(req.user.id, req.body?.items), 201);
    }

    cancel(req, res) {
        return ApiResponse.success(res, pedidoService.cancel(req.user.id, parseId(req.params.id)));
    }
}

export default new PedidoController();
