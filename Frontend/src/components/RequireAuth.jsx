import { Navigate, useLocation } from "react-router-dom";
import Spinner from "./Spinner.jsx";
import StateMessage from "./StateMessage.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function RequireAuth({ roles, children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <Spinner label="Verificando sesión..." />;
    }

    if (!user) {
        return <Navigate to="/ingresar" replace state={{ from: location.pathname }} />;
    }

    if (roles && !roles.includes(user.rol)) {
        return (
            <StateMessage
                title="Acceso restringido"
                message="No tenés permisos para ver esta pantalla."
            />
        );
    }

    return children;
}

export default RequireAuth;
