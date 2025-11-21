import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logoBDD from '../../assets/images/Registro-civil-logo.png';
import secondLogo from '../../assets/images/Registro-civil-2.png';

export const Header = () => {

  // Lista de enlaces de navegación que usarán las rutas de tu proyecto
  const navLinks = [
    { to: "/", label: "Inicio" },
    { to: "/ciudadanos", label: "Ciudadanos" },
    { to: "/nacimientos", label: "Nacimientos" },
    { to: "/matrimonios", label: "Matrimonios" },
    { to: "/divorcios", label: "Divorcios" },
    { to: "/defunciones", label: "Defunciones" },
    { to: "/certificados", label: "Certificados" },
    { to: "/reportes", label: "Reportes" },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm py-0">
      <div className="container-fluid px-0">

        <div className="d-flex align-items-center">
          <div className="d-flex align-items-center me-3 border-end">
            <Link className="navbar-brand py-2 px-3" to="/">
              <img
                src={secondLogo}
                alt="Vicepresidencia de la República Bolivariana de Venezuela"
                height="70"
              />
            </Link>
          </div>

          <Link className="navbar-brand fw-bold text-dark d-none d-sm-block" to="/">
            Registro Civil Único
          </Link>
        </div>

        <button
          className="navbar-toggler me-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active fw-bold text-primary" : "nav-link text-dark"
                  }
                  to={link.to}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};