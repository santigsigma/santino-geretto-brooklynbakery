import clienteRepository from "../repositories/ClienteRepository.js";
import sesionRepository from "../repositories/SesionRepository.js";
import { BadRequestError, ConflictError, UnauthorizedError } from "../exceptions/AppError.js";
import { Messages } from "../enums/Messages.js";
import { Roles } from "../enums/Roles.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { isNonEmptyString, isValidEmail } from "../utils/validators.js";

const MIN_PASSWORD_LENGTH = 6;

class AuthService {
    register(data) {
        const { nombre, apellido, telefono, email, password } = data ?? {};

        if (!isNonEmptyString(nombre) || !isNonEmptyString(apellido)) {
            throw new BadRequestError(Messages.INVALID_DATA);
        }

        if (telefono !== undefined && typeof telefono !== "string") {
            throw new BadRequestError(Messages.INVALID_DATA);
        }

        if (!isValidEmail(email)) {
            throw new BadRequestError(Messages.INVALID_EMAIL);
        }

        if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
            throw new BadRequestError(Messages.WEAK_PASSWORD);
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (clienteRepository.findByEmail(normalizedEmail)) {
            throw new ConflictError(Messages.EMAIL_ALREADY_REGISTERED);
        }

        const cliente = clienteRepository.create({
            nombre: nombre.trim(),
            apellido: apellido.trim(),
            telefono: telefono?.trim() ?? "",
            email: normalizedEmail,
            password: hashPassword(password),
            rol: Roles.CLIENTE
        });

        return this.startSession(cliente);
    }

    login(data) {
        const { email, password } = data ?? {};

        if (!isValidEmail(email) || typeof password !== "string") {
            throw new BadRequestError(Messages.INVALID_DATA);
        }

        const cliente = clienteRepository.findByEmail(email.trim().toLowerCase());

        if (!cliente || !verifyPassword(password, cliente.password)) {
            throw new UnauthorizedError(Messages.INVALID_CREDENTIALS);
        }

        return this.startSession(cliente);
    }

    logout(token) {
        sesionRepository.delete(token);
    }

    getClienteByToken(token) {
        const idCliente = sesionRepository.findIdClienteByToken(token);
        const cliente = idCliente === undefined ? undefined : clienteRepository.findById(idCliente);

        if (!cliente) {
            throw new UnauthorizedError(Messages.INVALID_TOKEN);
        }

        return cliente;
    }

    toPublic({ password, ...cliente }) {
        return cliente;
    }

    startSession(cliente) {
        return {
            token: sesionRepository.create(cliente.id),
            user: this.toPublic(cliente)
        };
    }
}

export default new AuthService();
