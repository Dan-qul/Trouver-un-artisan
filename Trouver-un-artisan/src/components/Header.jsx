import { Link } from "react-router-dom";

function Header() {
  return (

    <nav className="navbar navbar-expand-lg navbar-light header">

      <div className="container">

        <Link className="navbar-brand" to="/">
          Trouve ton artisan !
        </Link>

        <ul className="navbar-nav ms-4">

          <li className="nav-item">
            <Link className="nav-link" to="/artisans">Bâtiments</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/artisans">Services</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/artisans">Fabrication</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/artisans">Alimentation</Link>
          </li>

        </ul>

        <input
          className="form-control search"
          type="search"
          placeholder="Recherche..."
        />

      </div>

    </nav>

  );
}

export default Header;