import Pedido from "../models/Pedido.js";
import DetallePedido from "../models/DetallePedido.js";

class PedidoRepository {
    constructor() {
        this.pedidos = [];
        this.detalles = [];
        this.nextPedidoId = 1;
        this.nextDetalleId = 1;
    }

    findByCliente(idCliente) {
        return this.pedidos.filter((pedido) => pedido.idCliente === idCliente);
    }

    findById(id) {
        return this.pedidos.find((pedido) => pedido.id === id);
    }

    create({ fecha, estado, total, idCliente }) {
        const pedido = new Pedido(this.nextPedidoId++, fecha, estado, total, idCliente, null);
        this.pedidos.push(pedido);
        return pedido;
    }

    updateEstado(id, estado) {
        const pedido = this.findById(id);
        pedido.estado = estado;
        return pedido;
    }

    findDetallesByPedido(idPedido) {
        return this.detalles.filter((detalle) => detalle.idPedido === idPedido);
    }

    createDetalle({ idPedido, idProducto, cantidad, precioUnitario }) {
        const detalle = new DetallePedido(this.nextDetalleId++, idPedido, idProducto, cantidad, precioUnitario);
        this.detalles.push(detalle);
        return detalle;
    }
}

export default new PedidoRepository();
