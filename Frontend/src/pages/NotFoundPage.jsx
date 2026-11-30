import { Link } from "react-router-dom";
import StateMessage from "../components/StateMessage.jsx";

function NotFoundPage() {
    return (
        <>
            <StateMessage title="Página no encontrada" message="La dirección que buscás no existe." />
            <p className="center">
                <Link to="/" className="btn btn--primary">
                    Volver al inicio
                </Link>
            </p>
        </>
    );
}

export default NotFoundPage;
