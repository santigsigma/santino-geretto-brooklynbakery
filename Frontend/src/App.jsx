import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import HomePage from "./pages/HomePage.jsx";
import TiendaPage from "./pages/TiendaPage.jsx";
import CarritoPage from "./pages/CarritoPage.jsx";
import PedidosPage from "./pages/PedidosPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegistroPage from "./pages/RegistroPage.jsx";
import ProductosPage from "./pages/ProductosPage.jsx";
import ProductoFormPage from "./pages/ProductoFormPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { ROLES } from "./utils/roles.js";

const adminOnly = (page) => <RequireAuth roles={[ROLES.ADMIN]}>{page}</RequireAuth>;

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="tienda" element={<TiendaPage />} />
                <Route path="carrito" element={<CarritoPage />} />
                <Route path="ingresar" element={<LoginPage />} />
                <Route path="registro" element={<RegistroPage />} />
                <Route
                    path="pedidos"
                    element={
                        <RequireAuth>
                            <PedidosPage />
                        </RequireAuth>
                    }
                />
                <Route path="productos" element={adminOnly(<ProductosPage />)} />
                <Route path="productos/nuevo" element={adminOnly(<ProductoFormPage />)} />
                <Route path="productos/:id/editar" element={adminOnly(<ProductoFormPage />)} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;
