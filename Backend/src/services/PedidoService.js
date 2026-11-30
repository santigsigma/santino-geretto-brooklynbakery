import pedidoRepository from "../repositories/PedidoRepository.js";
import productoRepository from "../repositories/ProductoRepository.js";
import productoService from "./ProductoService.js";
import { BadRequestError, ConflictError, NotFoundError } from "../exceptions/AppError.js";
import { EstadoPedido } from "../enums/EstadoPedido.js";
import { Messages } from "../enums/Messages.js";
import { isPositiveInteger } from "../utils/validators.js";

const roundMoney = (value) => Math.round(value * 100) / 100;

class PedidoService {
    create(idCliente, items) {
        const cantidades = this.groupItems(items);

        const lineas = [...cantidades].map(([idProducto, cantidad]) => {
            const producto = productoService.getById(idProducto);

            if (producto.stock < cantidad) {
                throw new ConflictError(`${Messages.INSUFFICIENT_STOCK} de "${producto.nombre}".`);
            }

            return { producto, cantidad };
        });

        const total = roundMoney(
            lineas.reduce((acumulado, { producto, cantidad }) => acumulado + producto.precio * cantidad, 0)
        );

        const pedido = pedidoRepository.create({
            fecha: new Date().toISOString(),
            estado: EstadoPedido.CONFIRMADO,
            total,
            idCliente
        });

        lineas.forEach(({ producto, cantidad }) => {
            pedidoRepository.createDetalle({
                idPedido: pedido.id,
                idProducto: producto.id,
                cantidad,
                precioUnitario: producto.precio
            });
            productoService.adjustStock(producto.id, -cantidad);
        });

        return this.withItems(pedido);
    }

    getByCliente(idCliente) {
        return pedidoRepository
            .findByCliente(idCliente)
            .map((pedido) => this.withItems(pedido))
            .reverse();
    }

    getById(idCliente, id) {
        return this.withItems(this.findOwned(idCliente, id));
    }

    cancel(idCliente, id) {
        const pedido = this.findOwned(idCliente, id);

        if (pedido.estado === EstadoPedido.CANCELADO) {
            throw new ConflictError(Messages.ORDER_ALREADY_CANCELLED);
        }

        pedidoRepository.findDetallesByPedido(pedido.id).forEach((detalle) => {
            if (productoRepository.findById(detalle.idProducto)) {
                productoService.adjustStock(detalle.idProducto, detalle.cantidad);
            }
        });

        return this.withItems(pedidoRepository.updateEstado(pedido.id, EstadoPedido.CANCELADO));
    }

    groupItems(items) {
        if (!Array.isArray(items) || items.length === 0) {
            throw new BadRequestError(Messages.EMPTY_ORDER);
        }

        const cantidades = new Map();

        items.forEach((item) => {
            if (!isPositiveInteger(item?.idProducto) || !isPositiveInteger(item?.cantidad)) {
                throw new BadRequestError(Messages.INVALID_DATA);
            }

            cantidades.set(item.idProducto, (cantidades.get(item.idProducto) ?? 0) + item.cantidad);
        });

        return cantidades;
    }

    findOwned(idCliente, id) {
        const pedido = pedidoRepository.findById(id);

        if (!pedido || pedido.idCliente !== idCliente) {
            throw new NotFoundError(Messages.ORDER_NOT_FOUND);
        }

        return pedido;
    }

    withItems(pedido) {
        const items = pedidoRepository.findDetallesByPedido(pedido.id).map((detalle) => ({
            idProducto: detalle.idProducto,
            nombre: productoRepository.findById(detalle.idProducto)?.nombre ?? "Producto eliminado",
            cantidad: detalle.cantidad,
            precioUnitario: detalle.precioUnitario,
            subtotal: roundMoney(detalle.precioUnitario * detalle.cantidad)
        }));

        return { ...pedido, items };
    }
}

export default new PedidoService();
