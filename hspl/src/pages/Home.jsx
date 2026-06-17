import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <div
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          minHeight: "90vh",
          background:
                "linear-gradient(to right, #111827, #1f2937, #374151)"
        }}
      >
        <div>

          <h1 className="display-2 fw-bold">
            HSPL Management
          </h1>

          <p className="lead fs-3 mt-4">
            Smart Employee & Project Management System
          </p>

          <p className="fs-5">
            Developed using MERN Stack Technology
          </p>

        <div className="mt-4">

        <Link
            to="/login"
            className="btn btn-light btn-lg px-5 me-3"
            >
            Explore
            </Link>

            <Link
            to="/login"
            className="btn btn-outline-light btn-lg px-5"
            >
            Learn More
        </Link>

        </div>

        </div>
      </div>

      <div className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          Why Choose HSPL?
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Employee Management</h4>
                <p>
                  Manage employee records efficiently.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Project Tracking</h4>
                <p>
                  Monitor projects and progress in real-time.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body text-center">
                <h4>Secure Access</h4>
                <p>
                  Role-based authentication and security.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default Home;