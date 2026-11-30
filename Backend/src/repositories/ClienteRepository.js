import Cliente from "../models/Cliente.js";
import { Roles } from "../enums/Roles.js";
import { hashPassword } from "../utils/password.js";

class ClienteRepository {
    constructor() {
        this.clientes = [];
        this.nextId = 1;

        this.create({
            nombre: "Admin",
            apellido: "Brooklyn",
            telefono: "",
            email: "admin@brooklyn.com",
            password: hashPassword("admin123"),
            rol: Roles.ADMIN
        });
    }

    findById(id) {
        return this.clientes.find((cliente) => cliente.id === id);
    }

    findByEmail(email) {
        return this.clientes.find((cliente) => cliente.email === email);
    }

    create({ nombre, apellido, telefono, email, password, rol }) {
        const cliente = new Cliente(this.nextId++, nombre, apellido, telefono, email, password, rol);
        this.clientes.push(cliente);
        return cliente;
    }
}

export default new ClienteRepository();
