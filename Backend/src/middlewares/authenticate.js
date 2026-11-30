import authService from "../services/AuthService.js";
import { UnauthorizedError } from "../exceptions/AppError.js";
import { Messages } from "../enums/Messages.js";

export const extractToken = (req) => {
    const [scheme, token] = (req.headers.authorization ?? "").split(" ");
    return scheme === "Bearer" && token ? token : null;
};

const authenticate = (req, res, next) => {
    const token = extractToken(req);

    if (!token) {
        throw new UnauthorizedError(Messages.UNAUTHORIZED);
    }

    req.token = token;
    req.user = authService.getClienteByToken(token);
    next();
};

export default authenticate;
