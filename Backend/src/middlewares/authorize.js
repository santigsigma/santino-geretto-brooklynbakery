import { ForbiddenError } from "../exceptions/AppError.js";
import { Messages } from "../enums/Messages.js";

const authorize = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.rol)) {
        throw new ForbiddenError(Messages.FORBIDDEN);
    }

    next();
};

export default authorize;
