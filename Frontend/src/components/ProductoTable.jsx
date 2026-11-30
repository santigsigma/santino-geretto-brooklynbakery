import { Link } from "react-router-dom";
import Button from "./Button.jsx";
import { formatPrice } from "../utils/formatters.js";

function ProductoTable({ productos, onDelete }) {
    return (
        <div className="table-wrapper">
            <table className="table">
                <caption className="visually-hidden">Listado de productos</caption>
                <thead>
                    <tr>
                        <th scope="col">Nombre</th>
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
