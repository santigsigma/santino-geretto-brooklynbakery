import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ProductoTable from "../components/ProductoTable.jsx";
import Spinner from "../components/Spinner.jsx";
import StateMessage from "../components/StateMessage.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { deleteProducto, getProductos } from "../services/productoService.js";

function ProductosPage() {
    const notify = useNotification();
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [productoAEliminar, setProductoAEliminar] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const loadProductos = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            setProductos(await getProductos());
        } catch (err) {
            setError(err.message);
            notify.error(err.message);
        } finally {
            setLoading(false);
        }
    }, [notify]);

    useEffect(() => {
        loadProductos();
    }, [loadProductos]);

    const handleConfirmDelete = async () => {
        setDeleting(true);

        try {
            await deleteProducto(productoAEliminar.id);
            setProductos((current) => current.filter((item) => item.id !== productoAEliminar.id));
            notify.success(`Se eliminó "${productoAEliminar.nombre}".`);
        } catch (err) {
            notify.error(err.message);
        } finally {
            setDeleting(false);
            setProductoAEliminar(null);
        }
    };

    const renderContent = () => {
        if (loading) {
            return <Spinner label="Cargando productos..." />;
        }

        if (error) {
            return (
                <StateMessage
                    title="No se pudieron cargar los productos"
                    message={error}
                    actionLabel="Reintentar"
                    onAction={loadProductos}
                />
            );
        }

        if (productos.length === 0) {
            return (
                <StateMessage
                    title="Todavía no hay productos"
                    message="Agregá el primero para empezar a armar el catálogo."
                />
            );
        }

        return <ProductoTable productos={productos} onDelete={setProductoAEliminar} />;
    };

    return (
        <>
            <PageHeader title="Productos" description="Catálogo de Brooklyn Coffee & Bakery.">
                <Link to="/productos/nuevo" className="btn btn--primary">
                    Nuevo producto
                </Link>
            </PageHeader>
            {renderContent()}
            <ConfirmDialog
                open={productoAEliminar !== null}
                title="Eliminar producto"
                message={`¿Seguro que querés eliminar "${productoAEliminar?.nombre ?? ""}"? Esta acción no se puede deshacer.`}
                confirmLabel="Eliminar"
                loading={deleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => setProductoAEliminar(null)}
            />
        </>
    );
}

export default ProductosPage;
