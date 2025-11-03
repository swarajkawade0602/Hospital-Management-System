import React, { useEffect, useState, useContext } from "react";
import instance from "../../api/axiosInstance";
import { AuthContext } from "../../context/AuthContext";

const BookAppointment = () => {
  const { user } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [appointments, setAppointments] = useState([]);

  // Fetch all doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await instance.get("/users/doctors");
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };
    fetchDoctors();
  }, []);

  // Fetch patient's previous appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await instance.get(`/appointments/patient/${user.id}`);
        setAppointments(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchAppointments();
  }, [user]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!doctorId || !dateTime) return alert("Select doctor & date/time");

    try {
      await instance.post("/appointments", {
        patientId: user.id,
        doctorId,
        dateTime,
        status: "PENDING",
      });
      alert("Appointment booked successfully!");
      setDateTime("");
      setDoctorId("");
      // refresh appointments
      const res = await instance.get(`/appointments/patient/${user.id}`);
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>

      <form onSubmit={handleBooking} className="flex flex-col gap-2 mb-6">
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.fullName}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Book Appointment
        </button>
      </form>

      {/* Previous Appointments */}
      <h2 className="text-xl font-semibold mb-2">Your Appointments</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Doctor</th>
            <th>Date</th>
            <th>Status</th>
            <th>Prescription</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id} className="text-center border-t">
              <td>{appt.doctor?.fullName}</td>
              <td>{new Date(appt.dateTime).toLocaleString()}</td>
              <td>{appt.status}</td>
              <td>{appt.prescription || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookAppointment;