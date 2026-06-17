const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");

// BOOK APPOINTMENT (PATIENT)
router.post("/book", async (req, res) => {
  try {
    const { patientId, doctorId, date, reason } = req.body;

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      reason,
    });

    res.json({ message: "Appointment Booked", appointment });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET PATIENT APPOINTMENTS
router.get("/patient/:id", async (req, res) => {
  const data = await Appointment.find({ patientId: req.params.id });
  res.json(data);
});

// GET DOCTOR APPOINTMENTS
router.get("/doctor/:id", async (req, res) => {
  const data = await Appointment.find({ doctorId: req.params.id });
  res.json(data);
});

// UPDATE STATUS (DOCTOR)
router.put("/status/:id", async (req, res) => {
  const { status } = req.body;

  const updated = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(updated);
});

module.exports = router;