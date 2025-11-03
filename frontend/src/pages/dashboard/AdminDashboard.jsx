import React, { useEffect, useState, useContext } from "react";
import instance from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const { logout } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [newDoctor, setNewDoctor] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // 🧭 Fetch all doctors & patients
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const doctorRes = await instance.get("/users/doctors");
      const patientRes = await instance.get("/users/patients");
      setDoctors(doctorRes.data);
      setPatients(patientRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  // ➕ Register new doctor
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      await instance.post("/auth/register", {
        ...newDoctor,
        role: "DOCTOR",
      });
      alert("Doctor added successfully!");
      setNewDoctor({ fullName: "", email: "", password: "" });
      fetchData();
    } catch (err) {
      alert("Error adding doctor");
      console.error(err);
    }
  };

  // ❌ Delete doctor
  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    await instance.delete(`/users/${id}`);
    fetchData();
  };

  // ❌ Delete patient
  const handleDeletePatient = async (id) => {
    if (!window.confirm("Delete this patient?")) return;
    await instance.delete(`/users/${id}`);
    fetchData();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-3 py-1 rounded mb-4"
      >
        Logout
      </button>

      {/* ➕ Add Doctor Form */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Register New Doctor</h2>
        <form onSubmit={handleAddDoctor} className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Full Name"
            value={newDoctor.fullName}
            onChange={(e) =>
              setNewDoctor({ ...newDoctor, fullName: e.target.value })
            }
            className="border p-2"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newDoctor.email}
            onChange={(e) =>
              setNewDoctor({ ...newDoctor, email: e.target.value })
            }
            className="border p-2"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={newDoctor.password}
            onChange={(e) =>
              setNewDoctor({ ...newDoctor, password: e.target.value })
            }
            className="border p-2"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Add Doctor
          </button>
        </form>
      </div>

      {/* 👨‍⚕️ Doctor List */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">All Doctors</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (

<tr key={doc.id} className="text-center border-t">
                <td className="p-2">{doc.id}</td>
                <td>{doc.fullName}</td>
                <td>{doc.email}</td>
                <td>
                  <button
                    onClick={() => handleDeleteDoctor(doc.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🧑‍⚕️ Patient List */}
      <div>
        <h2 className="text-xl font-semibold mb-2">All Patients</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((pat) => (
              <tr key={pat.id} className="text-center border-t">
                <td className="p-2">{pat.id}</td>
                <td>{pat.fullName}</td>
                <td>{pat.email}</td>
                <td>
                  <button
                    onClick={() => handleDeletePatient(pat.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;