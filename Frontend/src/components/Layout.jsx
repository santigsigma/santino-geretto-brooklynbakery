import { Link, NavLink, Outlet } from "react-router-dom";
import logo from "../assets/logo.svg";

function Layout() {
    return (
        <>
            <a className="skip-link" href="#contenido">
                Saltar al contenido
            </a>
            <header className="site-header">
                <div className="container site-header__inner">
                    <Link to="/" className="brand">
                        <img src={logo} alt="" width="40" height="40" />
                        <span>Brooklyn Bakery</span>
                    </Link>
                    <nav aria-label="Navegación principal">
                        <ul className="nav-list">
                            <li>
                                <NavLink to="/" end>
                                    Inicio
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/productos">Productos</NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
            <main id="contenido" className="container main">
                <Outlet />
            </main>
            <footer className="site-footer">
                <div className="container">
                    <p>Brooklyn Bakery · Panadería y pastelería</p>
                </div>
            </footer>
        </>
    );
}

export default Layout;
