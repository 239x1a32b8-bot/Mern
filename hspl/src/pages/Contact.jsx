function Contact() {
    const cardStyle = {
      borderRadius: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      transition: "0.3s",
      height: "100%",
    };
  
    return (
      <div
        className="container-fluid py-5"
        style={{ backgroundColor: "#f4f8fb", minHeight: "100vh" }}
      >
        <div className="container">
          <h1
            className="text-center mb-5 fw-bold"
            style={{ color: "#0d6efd" }}
          >
            Contact Us
          </h1>
  
          <div className="row g-4">
            {/* Branch 1 */}
            <div className="col-md-6">
              <div className="card p-4" style={cardStyle}>
                <h3 className="text-primary">Kurnool Branch</h3>
                <hr />
                <p>📍 Gayatri Estates</p>
                <p>Alexander Road</p>
                <p>📧 query@yashodamail.com</p>
                <p>📞 08065906165</p>
                <p>☎️ 040 6723 2348</p>
                <p>Kurnool - 518007</p>
              </div>
            </div>
  
            {/* Branch 2 */}
            <div className="col-md-6">
              <div className="card p-4" style={cardStyle}>
                <h3 className="text-primary">Hyderabad Branch</h3>
                <hr />
                <p>📍 Kothapet</p>
                <p>Alampur Road</p>
                <p>📧 query@yashodamail.com</p>
                <p>📞 08065906165</p>
                <p>☎️ 040 6723 2348</p>
                <p>Hyderabad - 500035</p>
              </div>
            </div>
  
            {/* Branch 3 */}
            <div className="col-md-6">
              <div className="card p-4" style={cardStyle}>
                <h3 className="text-primary">Hitec City Branch</h3>
                <hr />
                <p>📍 Kothaguda</p>
                <p>Hitec City</p>
                <p>📧 query@yashodamail.com</p>
                <p>📞 08065906165</p>
                <p>☎️ 040 6723 2348</p>
                <p>Telangana - 500084</p>
              </div>
            </div>
  
            {/* Branch 4 */}
            <div className="col-md-6">
              <div className="card p-4" style={cardStyle}>
                <h3 className="text-primary">Kothaguda Branch</h3>
                <hr />
                <p>📍 Kothaguda</p>
                <p>Hyderabad</p>
                <p>📧 query@yashodamail.com</p>
                <p>📞 08065906165</p>
                <p>☎️ 040 6723 2348</p>
                <p>Telangana - 500085</p>
              </div>
            </div>
          </div>
  
          {/* Contact Form */}
          <div className="card mt-5 p-4 shadow">
            <h3 className="text-center text-primary mb-4">
              Send Us a Message
            </h3>
  
            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>
  
                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>
              </div>
  
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                />
              </div>
  
              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                ></textarea>
              </div>
  
              <div className="text-center">
                <button className="btn btn-primary px-5">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
  
  export default Contact;