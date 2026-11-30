import { Link } from "react-router-dom";
import Button from "./Button.jsx";
import { formatPrice } from "../utils/formatters.js";
import { getCategoria } from "../utils/categorias.js";

function CategoriaCell({ idCategoria }) {
    const categoria = getCategoria(idCategoria);

    if (!categoria) {
        return "Sin categoría";
    }

    return (
        <span className="category">
            <img src={categoria.imagen} alt="" width="32" height="32" />
            {categoria.nombre}
        </span>
    );
}

function ProductoTable({ productos, onDelete }) {
    return (
        <div className="table-wrapper">
            <table className="table">
                <caption className="visually-hidden">Listado de productos</caption>
                <thead>
                    <tr>
                        <th scope="col">Nombre</th>
                        <th scope="col">Categoría</th>
                        <th scope="col">Descripción</th>
                        <th scope="col" className="numeric">
                            Precio
                        </th>
                        <th scope="col" className="numeric">
                            Stock
                        </th>
                        <th scope="col">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto) => (
                        <tr key={producto.id}>
                            <th scope="row">{producto.nombre}</th>
                            <td>
                                <CategoriaCell idCategoria={producto.idCategoria} />
                            </td>
                            <td>{producto.descripcion || "Sin descripción"}</td>
                            <td className="numeric">{formatPrice(producto.precio)}</td>
                            <td className="numeric">{producto.stock}</td>
                            <td>
                                <div className="table__actions">
                                    <Link
                                        to={`/productos/${producto.id}/editar`}
                                        className="btn btn--secondary btn--small"
                                        aria-label={`Editar ${producto.nombre}`}
                                    >
                                        Editar
                                    </Link>
                                    <Button
                                        variant="danger"
                                        className="btn--small"
                                        aria-label={`Eliminar ${producto.nombre}`}
                                        onClick={() => onDelete(producto)}
                                    >
                                        Eliminar
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductoTable;
