import Button from "./Button.jsx";
import { formatPrice } from "../utils/formatters.js";
import { getCategoriaImagen } from "../utils/categorias.js";

function ProductCard({ producto, categoria, cantidadEnCarrito, onAdd }) {
    const sinStock = producto.stock === 0;
    const limiteAlcanzado = cantidadEnCarrito >= producto.stock;
    const imagen = getCategoriaImagen(producto.idCategoria);

    return (
        <article className="product-card">
            {imagen && <img src={imagen} alt="" width="64" height="64" />}
            {categoria && <p className="product-card__category">{categoria.nombre}</p>}
            <h3>{producto.nombre}</h3>
            <p className="product-card__description">{producto.descripcion || "Sin descripción"}</p>
            <p className="product-card__price">{formatPrice(producto.precio)}</p>
            <p className={sinStock ? "stock stock--empty" : "stock"}>
                {sinStock ? "Sin stock" : `Stock: ${producto.stock}`}
            </p>
            <Button
                onClick={() => onAdd(producto)}
                disabled={sinStock || limiteAlcanzado}
                aria-label={`Agregar ${producto.nombre} al carrito`}
            >
                {limiteAlcanzado && !sinStock ? "Máximo en carrito" : "Agregar al carrito"}
            </Button>
        </article>
    );
}

export default ProductCard;
