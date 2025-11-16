import { Navigate, Outlet } from "react-router-dom";
import { useAthu } from "../../context/AuthProvider";

const PrivateRoute = ({ role }) => {
    const { token, user } = useAthu();

    if (!token) return <Navigate to="/Login" />;

    if (role && user?.role !== role) return <Navigate to="/" />;

    if (!role && user?.role === "admin") return <Navigate to="/admin" />;

    return <Outlet />;
};

export default PrivateRoute;
