import React, { useEffect, useState } from "react";
import axios from "axios";

function DoctorDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/appointments/doctor/${user._id}`
    );
    setAppointments(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/appointments/status/${id}`,
      { status }
    );

    loadAppointments();
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Doctor Dashboard</h2>

      {appointments.map((a) => (
        <div key={a._id} className="border p-3 mt-2">
          <p>Patient: {a.patientId}</p>
          <p>Date: {a.date}</p>
          <p>Reason: {a.reason}</p>
          <p>Status: {a.status}</p>

          <button
            className="btn btn-success me-2"
            onClick={() => updateStatus(a._id, "approved")}
          >
            Accept
          </button>

          <button
            className="btn btn-danger"
            onClick={() => updateStatus(a._id, "rejected")}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}

export default DoctorDashboard;