import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">
        🏥 Hospital Management System
      </h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-2xl">
        Welcome to our digital healthcare portal. Patients can book appointments,
        doctors can manage consultations, and admins can oversee hospital records.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Link to="/login" state={{ role: "PATIENT" }}>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Login as Patient
          </button>
        </Link>

        <Link to="/login" state={{ role: "DOCTOR" }}>
          <button className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Login as Doctor
          </button>
        </Link>

        <Link to="/login" state={{ role: "ADMIN" }}>
          <button className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            Login as Admin
          </button>
        </Link>
      </div>

      <p className="text-gray-500">
        Don’t have an account?{" "}
        <Link to="/register" className="text-blue-600 underline">
          Register Now
        </Link>
      </p>

      <footer className="mt-10 text-gray-400 text-sm">
        © {new Date().getFullYear()} Hospital Management System. All rights reserved.
      </footer>
    </div>
  );
}