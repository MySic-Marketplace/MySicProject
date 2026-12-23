import { Navigate } from "react-router-dom";

// Доступ только для авторизованных, иначе на страницу входа.
export default function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
