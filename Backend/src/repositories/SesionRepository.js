import { randomUUID } from "node:crypto";

class SesionRepository {
    constructor() {
        this.sesiones = new Map();
    }

    create(idCliente) {
        const token = randomUUID();
        this.sesiones.set(token, idCliente);
        return token;
    }

    findIdClienteByToken(token) {
        return this.sesiones.get(token);
    }

    delete(token) {
        this.sesiones.delete(token);
    }
}

export default new SesionRepository();
