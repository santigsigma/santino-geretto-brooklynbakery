import { Link, NavLink, Outlet } from "react-router-dom";
import logo from "../assets/logo.jpg";
import Button from "./Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useNotification } from "./Notifications.jsx";
import { ROLES } from "../utils/roles.js";

function Layout() {
    const { user, loading, logout } = useAuth();
    const { totalItems } = useCart();
    const notify = useNotification();

    const handleLogout = async () => {
        try {
            await logout();
            notify.success("Cerraste sesión.");
        } catch (err) {
            notify.error(err.message);
        }
    };

    return (
        <>
            <a className="skip-link" href="#contenido">
                Saltar al contenido
            </a>
            <header className="site-header">
                <div className="container site-header__inner">
                    <Link to="/" className="brand">
                        <img src={logo} alt="" width="48" height="48" />
                        <span className="brand__text">
                            <span className="brand__name">Brooklyn</span>
                            <span className="brand__tag">Coffee &amp; Bakery</span>
                        </span>
                    </Link>
                    <nav aria-label="Navegación principal">
                        <ul className="nav-list">
                            <li>
                                <NavLink to="/" end>
                                    Inicio
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/tienda">Tienda</NavLink>
                            </li>
                            <li>
                                <NavLink to="/carrito">
                                    Carrito
                                    {totalItems > 0 && (
                                        <span className="badge" aria-label={`${totalItems} productos en el carrito`}>
                                            {totalItems}
                                        </span>
                                    )}
                                </NavLink>
                            </li>
                            {user && (
                                <li>
                                    <NavLink to="/pedidos">Mis pedidos</NavLink>
                                </li>
                            )}
                            {user?.rol === ROLES.ADMIN && (
                                <li>
                                    <NavLink to="/productos">Gestión</NavLink>
                                </li>
                            )}
                            {user ? (
                                <li className="nav-user">
                                    <span>Hola, {user.nombre}</span>
                                    <Button variant="secondary" className="btn--small btn--light" onClick={handleLogout}>
                                        Salir
                                    </Button>
                                </li>
                            ) : (
                                !loading && (
                                    <>
                                        <li>
                                            <NavLink to="/ingresar">Ingresar</NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/registro">Crear cuenta</NavLink>
                                        </li>
                                    </>
                                )
                            )}
                        </ul>
                    </nav>
                </div>
            </header>
            <main id="contenido" className="container main">
                <Outlet />
            </main>
            <footer className="site-footer">
                <div className="container">
                    <p>
                        Brooklyn | Coffee &amp; Bakery ·{" "}
                        <a href="https://www.instagram.com/brooklynbakery.ar" target="_blank" rel="noreferrer">
                            @brooklynbakery.ar
                        </a>
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Layout;
