import React, { useEffect, useState, useContext } from "react";
import instance from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    try {
      const res = await instance.get(`/appointments/doctor/${user.id}`);
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus, prescription = "") => {
    try {
      await instance.put(`/appointments/${id}/status`, {
        status: newStatus,
        prescription,
      });
      fetchAppointments();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctor Dashboard</h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-3 py-1 rounded mb-4"
      >
        Logout
      </button>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">ID</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Status</th>
            <th>Prescription</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id} className="text-center border-t">
              <td>{appt.id}</td>
              <td>{appt.patient?.fullName}</td>
              <td>{appt.date}</td>
              <td>{appt.status}</td>
              <td>{appt.prescription || "-"}</td>
              <td className="flex justify-center gap-2">
                {appt.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => handleStatusChange(appt.id, "ACCEPTED")}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleStatusChange(appt.id, "REJECTED")}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}
                {appt.status === "ACCEPTED" && (
                  <button
                    onClick={() => {
                      const pres = prompt("Enter prescription:");
                      if (pres)
                        handleStatusChange(appt.id, "COMPLETED", pres);
                    }}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Complete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorDashboard;