import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import ProductoForm from "../components/ProductoForm.jsx";
import Spinner from "../components/Spinner.jsx";
import StateMessage from "../components/StateMessage.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { createProducto, getProductoById, updateProducto } from "../services/productoService.js";
import { fromProducto } from "../utils/validators.js";

function ProductoFormPage() {
    const { id } = useParams();
    const isEditing = id !== undefined;
    const navigate = useNavigate();
    const notify = useNotification();
    const [initialValues, setInitialValues] = useState(undefined);
    const [loading, setLoading] = useState(isEditing);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isEditing) {
            return;
        }

        let cancelled = false;

        getProductoById(id)
            .then((producto) => {
                if (!cancelled) {
                    setInitialValues(fromProducto(producto));
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.message);
                    notify.error(err.message);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id, isEditing, notify]);

    const handleSubmit = async (payload) => {
        try {
            if (isEditing) {
                await updateProducto(id, payload);
                notify.success("El producto se actualizó correctamente.");
            } else {
                await createProducto(payload);
                notify.success("El producto se creó correctamente.");
            }
            navigate("/productos");
        } catch (err) {
            notify.error(err.message);
        }
    };

    const renderContent = () => {
        if (loading) {
            return <Spinner label="Cargando producto..." />;
        }

        if (error) {
            return <StateMessage title="No se pudo cargar el producto" message={error} />;
        }

        return (
            <ProductoForm
                initialValues={initialValues}
                submitLabel={isEditing ? "Guardar cambios" : "Crear producto"}
                onSubmit={handleSubmit}
            />
        );
    };

    return (
        <>
            <PageHeader title={isEditing ? "Editar producto" : "Nuevo producto"} />
            {renderContent()}
        </>
    );
}

export default ProductoFormPage;
