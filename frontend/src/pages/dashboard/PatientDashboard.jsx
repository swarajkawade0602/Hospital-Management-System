import React, { useEffect, useState, useContext } from "react";
import axios from "../../api/axiosInstance";
import { AuthContext } from "../../context/AuthContext";

const PatientDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [dateTime, setDateTime] = useState("");

  // Fetch patient's appointments
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`/appointments/patient/${user.id}`)
        .then((res) => setAppointments(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  // Fetch doctors for booking dropdown
  useEffect(() => {
    axios
      .get("/users/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!selectedDoctor || !dateTime) return alert("Select doctor and date/time");
    try {
      await axios.post(`/appointments/book`, null, {
        params: {
          patientId: user.id,
          doctorId: selectedDoctor,
          dateTime,
        },
      });
      alert("Appointment booked!");
    } catch (error) {
      console.error(error);
      alert("Failed to book appointment.");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Welcome, {user.fullName}</h1>

      {/* Book Appointment */}
      <div className="bg-white shadow-md rounded-lg p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>
        <form onSubmit={handleBookAppointment} className="flex flex-col gap-4">
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="border p-2 rounded"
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
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            Book Appointment
          </button>
        </form>
      </div>

      {/* Appointment List */}
      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Previous Appointments</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Doctor</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Prescription</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td className="border p-2">{a.doctor?.fullName}</td>
                <td className="border p-2">
                  {new Date(a.dateTime).toLocaleString()}
                </td>
                <td className="border p-2">{a.status}</td>
                <td className="border p-2">
                  {a.prescription || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={logout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default PatientDashboard;