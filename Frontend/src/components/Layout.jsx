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
