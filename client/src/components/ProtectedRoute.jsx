import {Navigate,Outlet} from "react-router-dom";
import {useAuth} from "../context/AuthContext.jsx";

const roleHome ={
    student:"/home",
    mentor:"/mentor",
    admin:"/admin",
};

function ProtectedRoute ({allowedRoles}){
    const {user, isLoading} = useAuth();
    if(isLoading) {
        return <p>Loading session....</p>;
    }
    if(!user){
        return <Navigate to="/login" replace />;
    }
    if(!allowedRoles.includes(user.role)){
        return <Navigate to={roleHome[user.role] || "/"} replace />
    }
    return <Outlet />;
}
export default ProtectedRoute;