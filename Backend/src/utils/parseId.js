import { BadRequestError } from "../exceptions/AppError.js";
import { Messages } from "../enums/Messages.js";

const parseId = (value) => {
    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
        throw new BadRequestError(Messages.INVALID_ID);
    }

    return id;
};

export default parseId;
