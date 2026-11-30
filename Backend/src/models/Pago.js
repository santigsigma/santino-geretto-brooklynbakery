class Pago {
    constructor(id, idPedido, monto, metodo, fecha) {
        this.id = id;
        this.idPedido = idPedido;
        this.monto = monto;
        this.metodo = metodo;
        this.fecha = fecha;
    }
}

export default Pago;
