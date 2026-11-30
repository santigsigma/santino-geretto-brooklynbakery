import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHeader from "../components/PageHeader.jsx";
import Spinner from "../components/Spinner.jsx";
import StateMessage from "../components/StateMessage.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { createPedido } from "../services/pedidoService.js";
import { getProductos } from "../services/productoService.js";
import { formatPrice } from "../utils/formatters.js";

function CarritoPage() {
    const navigate = useNavigate();
    const notify = useNotification();
    const { user } = useAuth();
    const { items, setCantidad, removeItem, clear } = useCart();
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
        getProductos()
            .then(setProductos)
            .catch((err) => {
                setError(err.message);
                notify.error(err.message);
            })
            .finally(() => setLoading(false));
    }, [notify]);

    const lineas = items.map((item) => {
        const producto = productos.find((candidato) => candidato.id === item.idProducto);
        return { ...item, producto };
    });

    const hayProblemas = lineas.some((linea) => !linea.producto || linea.cantidad > linea.producto.stock);
    const total = lineas.reduce((acumulado, linea) => acumulado + (linea.producto?.precio ?? 0) * linea.cantidad, 0);

    const handleConfirm = async () => {
        if (!user) {
            notify.error("Iniciá sesión para confirmar tu compra.");
            navigate("/ingresar", { state: { from: "/carrito" } });
            return;
        }

        setConfirming(true);

        try {
            const pedido = await createPedido(
                items.map(({ idProducto, cantidad }) => ({ idProducto, cantidad }))
            );
            clear();
            notify.success(`Compra confirmada por ${formatPrice(pedido.total)}.`);
            navigate("/pedidos");
        } catch (err) {
            notify.error(err.message);
            setProductos(await getProductos().catch(() => productos));
        } finally {
            setConfirming(false);
        }
    };

    const renderContent = () => {
        if (loading) {
            return <Spinner label="Cargando carrito..." />;
        }

        if (error) {
            return <StateMessage title="No se pudo cargar el carrito" message={error} />;
        }

        if (items.length === 0) {
            return (
                <>
                    <StateMessage title="Tu carrito está vacío" message="Sumá productos desde la tienda." />
                    <p className="center">
                        <Link to="/tienda" className="btn btn--primary">
                            Ir a la tienda
                        </Link>
                    </p>
                </>
            );
        }

        return (
            <>
                <div className="table-wrapper">
                    <table className="table">
                        <caption className="visually-hidden">Productos en el carrito</caption>
                        <thead>
                            <tr>
                                <th scope="col">Producto</th>
                                <th scope="col" className="numeric">
                                    Precio
                                </th>
                                <th scope="col">Cantidad</th>
                                <th scope="col" className="numeric">
                                    Subtotal
                                </th>
                                <th scope="col">
                                    <span className="visually-hidden">Acciones</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {lineas.map(({ idProducto, cantidad, producto }) => (
                                <tr key={idProducto}>
                                    <th scope="row">
                                        {producto ? producto.nombre : "Producto no disponible"}
                                        {producto && cantidad > producto.stock && (
                                            <span className="field__error">
                                                {" "}
                                                Stock disponible: {producto.stock}
                                            </span>
                                        )}
                                    </th>
                                    <td className="numeric">{producto ? formatPrice(producto.precio) : "-"}</td>
                                    <td>
                                        {producto && (
                                            <div className="stepper">
                                                <Button
                                                    variant="secondary"
                                                    className="btn--small"
                                                    aria-label={`Quitar una unidad de ${producto.nombre}`}
                                                    disabled={cantidad <= 1}
                                                    onClick={() => setCantidad(idProducto, cantidad - 1)}
                                                >
                                                    −
                                                </Button>
                                                <span aria-live="polite">{cantidad}</span>
                                                <Button
                                                    variant="secondary"
                                                    className="btn--small"
                                                    aria-label={`Agregar una unidad de ${producto.nombre}`}
                                                    disabled={cantidad >= producto.stock}
                                                    onClick={() => setCantidad(idProducto, cantidad + 1)}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        )}
                                    </td>
                                    <td className="numeric">
                                        {producto ? formatPrice(producto.precio * cantidad) : "-"}
                                    </td>
                                    <td>
                                        <Button
                                            variant="danger"
                                            className="btn--small"
                                            aria-label={`Quitar ${producto?.nombre ?? "producto"} del carrito`}
                                            onClick={() => removeItem(idProducto)}
                                        >
                                            Quitar
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="cart-summary">
                    <p className="cart-summary__total">
                        Total: <strong>{formatPrice(total)}</strong>
                    </p>
                    {hayProblemas && (
                        <p className="field__error">
                            Revisá los productos marcados antes de confirmar la compra.
                        </p>
                    )}
                    <div className="cart-summary__actions">
                        <Button variant="secondary" onClick={clear} disabled={confirming}>
                            Vaciar carrito
                        </Button>
                        <Button onClick={handleConfirm} loading={confirming} disabled={hayProblemas}>
                            Confirmar compra
                        </Button>
                    </div>
                </div>
            </>
        );
    };

    return (
        <>
            <PageHeader title="Carrito" description="Revisá tu compra antes de confirmarla." />
            {renderContent()}
        </>
    );
}

export default CarritoPage;
