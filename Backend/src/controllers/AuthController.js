import authService from "../services/AuthService.js";
import ApiResponse from "../responses/ApiResponse.js";

class AuthController {
    register(req, res) {
        return ApiResponse.success(res, authService.register(req.body), 201);
    }

    login(req, res) {
        return ApiResponse.success(res, authService.login(req.body));
    }

    logout(req, res) {
        authService.logout(req.token);
        return ApiResponse.success(res, null);
    }

    me(req, res) {
        return ApiResponse.success(res, authService.toPublic(req.user));
    }
}

export default new AuthController();
