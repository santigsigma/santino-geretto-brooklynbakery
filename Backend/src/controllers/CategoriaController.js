import categoriaService from "../services/CategoriaService.js";
import ApiResponse from "../responses/ApiResponse.js";

class CategoriaController {
    getAll(req, res) {
        return ApiResponse.success(res, categoriaService.getAll());
    }
}

export default new CategoriaController();
