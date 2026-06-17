import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/api/appointments/doctor/all");
    setAppointments(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const total = appointments.length;
  const pending = appointments.filter(a => a.status === "pending").length;
  const approved = appointments.filter(a => a.status === "approved").length;
  const rejected = appointments.filter(a => a.status === "rejected").length;

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <div className="row mt-3">
        <div className="col card p-3 m-2">Total: {total}</div>
        <div className="col card p-3 m-2">Pending: {pending}</div>
        <div className="col card p-3 m-2">Approved: {approved}</div>
        <div className="col card p-3 m-2">Rejected: {rejected}</div>
      </div>
    </div>
  );
}

export default AdminDashboard;