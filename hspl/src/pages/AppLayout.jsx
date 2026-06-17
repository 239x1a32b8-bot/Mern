import { Link, Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark shadow-lg"
        style={{
            background:
                 "linear-gradient(to right,rgb(112, 187, 245), #2b88d8)"
        }}
      >
        <div className="container">

          <Link
            className="navbar-brand fw-bold fs-2"
            to="/"
          >
            HSPL Management
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarNav"
          >
            <ul className="navbar-nav ms-auto align-items-center">

              <li className="nav-item mx-2">
                <Link className="nav-link text-white fw-bold" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item mx-2">
                <Link className="nav-link text-white fw-bold" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item mx-2">
                <Link className="nav-link text-white fw-bold" to="/contact">
                  Contact
                </Link>
              </li>

              <li className="nav-item mx-2">
                <Link
                  className="btn btn-light text-primary fw-bold px-4 rounded-pill"
                  to="/register"
                >
                  Sign Up
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}

export default AppLayout;