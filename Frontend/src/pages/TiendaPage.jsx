import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Spinner from "../components/Spinner.jsx";
import StateMessage from "../components/StateMessage.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { useCart } from "../context/CartContext.jsx";
import useCategorias from "../hooks/useCategorias.js";
import { getProductos } from "../services/productoService.js";

function TiendaPage() {
    const notify = useNotification();
    const { items, addItem } = useCart();
    const categorias = useCategorias();
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categoriaFiltro, setCategoriaFiltro] = useState("");

    const loadProductos = async () => {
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
    };

    useEffect(() => {
        loadProductos();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleAdd = (producto) => {
        addItem(producto.id);
        notify.success(`Agregaste "${producto.nombre}" al carrito.`);
    };

    const productosFiltrados = productos.filter(
        (producto) => categoriaFiltro === "" || producto.idCategoria === Number(categoriaFiltro)
    );

    const renderContent = () => {
        if (loading) {
            return <Spinner label="Cargando productos..." />;
        }

        if (error) {
            return (
                <StateMessage
                    title="No se pudo cargar la tienda"
                    message={error}
                    actionLabel="Reintentar"
                    onAction={loadProductos}
                />
            );
        }

        if (productosFiltrados.length === 0) {
            return <StateMessage title="No hay productos para mostrar" />;
        }

        return (
            <div className="product-grid">
                {productosFiltrados.map((producto) => (
                    <ProductCard
                        key={producto.id}
                        producto={producto}
                        categoria={categorias.find((categoria) => categoria.id === producto.idCategoria)}
                        cantidadEnCarrito={items.find((item) => item.idProducto === producto.id)?.cantidad ?? 0}
                        onAdd={handleAdd}
                    />
                ))}
            </div>
        );
    };

    return (
        <>
            <PageHeader title="Tienda" description="Elegí tus productos y sumalos al carrito.">
                <div className="filter">
                    <label htmlFor="filtro-categoria">Categoría</label>
                    <select
                        id="filtro-categoria"
                        value={categoriaFiltro}
                        onChange={(event) => setCategoriaFiltro(event.target.value)}
                    >
                        <option value="">Todas</option>
                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                </div>
            </PageHeader>
            {renderContent()}
        </>
    );
}

export default TiendaPage;
