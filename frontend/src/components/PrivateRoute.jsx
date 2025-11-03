import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * PrivateRoute component restricts routes based on login status and role
 * Example usage:
 * <Route element={<PrivateRoute role="ADMIN" />}>
 *    <Route path="/admin/dashboard" element={<AdminDashboard />} />
 * </Route>
 */
const PrivateRoute = ({ role }) => {
  const { auth } = useAuth();

  if (!auth?.token) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (role && auth?.role !== role) {
    // Logged in but wrong role
    return <Navigate to="/unauthorized" />;
  }

  return <Outlet />;
};

export default PrivateRoute;