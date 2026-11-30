class Pedido {
    constructor(id, fecha, estado, total, idCliente, idEmpleado) {
        this.id = id;
        this.fecha = fecha;
        this.estado = estado;
        this.total = total;
        this.idCliente = idCliente;
        this.idEmpleado = idEmpleado;
    }
}

export default Pedido;
