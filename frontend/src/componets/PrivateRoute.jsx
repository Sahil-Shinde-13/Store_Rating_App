import { Navigate } from "react-router-dom"

export default function PrivateRoute({children, roles}) {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!token) return <Navigate to="/login" />;
    if (roles && (!user || !roles.includes(user.role))) return <Navigate to="/" />;
    return children;
}