import React, { useEffect, useState } from "react";
import axios from "axios";

function PatientDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [appointments, setAppointments] = useState([]);

  // BOOK APPOINTMENT
  const bookAppointment = async () => {
    await axios.post("http://localhost:5000/api/appointments/book", {
      patientId: user._id,
      doctorId,
      date,
      reason,
    });

    loadAppointments();
  };

  // LOAD APPOINTMENTS
  const loadAppointments = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/appointments/patient/${user._id}`
    );
    setAppointments(res.data);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Patient Dashboard</h2>

      {/* BOOK APPOINTMENT */}
      <div className="card p-3 mt-3">
        <h5>Book Appointment</h5>

        <input
          placeholder="Doctor ID"
          className="form-control mb-2"
          onChange={(e) => setDoctorId(e.target.value)}
        />

        <input
          type="date"
          className="form-control mb-2"
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          placeholder="Reason"
          className="form-control mb-2"
          onChange={(e) => setReason(e.target.value)}
        />

        <button className="btn btn-primary" onClick={bookAppointment}>
          Book
        </button>
      </div>

      {/* MY APPOINTMENTS */}
      <div className="mt-4">
        <h5>My Appointments</h5>

        {appointments.map((a) => (
          <div key={a._id} className="border p-2 mt-2">
            <p>Date: {a.date}</p>
            <p>Reason: {a.reason}</p>
            <p>Status: {a.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientDashboard;