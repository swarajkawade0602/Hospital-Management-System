import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { auth, logout } = useAuth();

  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🏥</span>
        <Link to="/" className="text-xl font-semibold">HMS</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/" className="text-sm">Home</Link>
        {!auth.token ? (
          <>
            <Link to="/login" className="text-sm">Login</Link>
            <Link to="/register" className="text-sm">Register</Link>
          </>
        ) : (
          <>
            <span className="text-sm">Hello, {auth.user?.name || "User"}</span>
            <button onClick={logout} className="text-sm text-red-600">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}