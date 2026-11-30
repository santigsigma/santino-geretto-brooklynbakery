import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductosPage from "./pages/ProductosPage.jsx";
import ProductoFormPage from "./pages/ProductoFormPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="productos" element={<ProductosPage />} />
                <Route path="productos/nuevo" element={<ProductoFormPage />} />
                <Route path="productos/:id/editar" element={<ProductoFormPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;
