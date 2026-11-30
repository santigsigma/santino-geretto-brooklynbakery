import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Spinner from "../components/Spinner.jsx";
import StateMessage from "../components/StateMessage.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { cancelPedido, getPedidos } from "../services/pedidoService.js";
import { formatDate, formatPrice } from "../utils/formatters.js";

const ESTADOS = {
    CONFIRMADO: { label: "Confirmado", className: "status status--ok" },
    CANCELADO: { label: "Cancelado", className: "status status--cancelled" }
};

function PedidosPage() {
    const notify = useNotification();
    const [pedidos, setPedidos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pedidoACancelar, setPedidoACancelar] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    const loadPedidos = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            setPedidos(await getPedidos());
        } catch (err) {
            setError(err.message);
            notify.error(err.message);
        } finally {
            setLoading(false);
        }
    }, [notify]);

    useEffect(() => {
        loadPedidos();
    }, [loadPedidos]);

    const handleConfirmCancel = async () => {
        setCancelling(true);

        try {
            const actualizado = await cancelPedido(pedidoACancelar.id);
            setPedidos((current) => current.map((pedido) => (pedido.id === actualizado.id ? actualizado : pedido)));
            notify.success(`Se canceló el pedido #${actualizado.id}.`);
        } catch (err) {
            notify.error(err.message);
        } finally {
            setCancelling(false);
            setPedidoACancelar(null);
        }
    };

    const renderContent = () => {
        if (loading) {
            return <Spinner label="Cargando pedidos..." />;
        }

        if (error) {
            return (
                <StateMessage
                    title="No se pudieron cargar tus pedidos"
                    message={error}
                    actionLabel="Reintentar"
                    onAction={loadPedidos}
                />
            );
        }

        if (pedidos.length === 0) {
            return (
                <>
                    <StateMessage title="Todavía no hiciste ninguna compra" />
                    <p className="center">
                        <Link to="/tienda" className="btn btn--primary">
                            Ir a la tienda
                        </Link>
                    </p>
                </>
            );
        }

        return (
            <div className="order-list">
                {pedidos.map((pedido) => {
                    const estado = ESTADOS[pedido.estado];

                    return (
                        <article key={pedido.id} className="order">
                            <header className="order__header">
                                <div>
                                    <h2>Pedido #{pedido.id}</h2>
                                    <p>{formatDate(pedido.fecha)}</p>
                                </div>
                                <span className={estado.className}>{estado.label}</span>
                            </header>
                            <ul className="order__items">
                                {pedido.items.map((item) => (
                                    <li key={item.idProducto}>
                                        <span>
                                            {item.cantidad} × {item.nombre}
                                        </span>
                                        <span>{formatPrice(item.subtotal)}</span>
                                    </li>
                                ))}
                            </ul>
                            <footer className="order__footer">
                                <p>
                                    Total: <strong>{formatPrice(pedido.total)}</strong>
                                </p>
                                {pedido.estado === "CONFIRMADO" && (
                                    <Button
                                        variant="danger"
                                        className="btn--small"
                                        aria-label={`Cancelar el pedido ${pedido.id}`}
                                        onClick={() => setPedidoACancelar(pedido)}
                                    >
                                        Cancelar pedido
                                    </Button>
                                )}
                            </footer>
                        </article>
                    );
                })}
            </div>
        );
    };

    return (
        <>
            <PageHeader title="Mis pedidos" description="Historial de tus compras." />
            {renderContent()}
            <ConfirmDialog
                open={pedidoACancelar !== null}
                title="Cancelar pedido"
                message={`¿Seguro que querés cancelar el pedido #${pedidoACancelar?.id ?? ""}? Los productos volverán al stock.`}
                confirmLabel="Cancelar pedido"
                cancelLabel="Volver"
                loading={cancelling}
                onConfirm={handleConfirmCancel}
                onCancel={() => setPedidoACancelar(null)}
            />
        </>
    );
}

export default PedidosPage;
