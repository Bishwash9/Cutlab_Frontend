import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/auth";



const isTokenValid = (token: string | null): boolean => {
    if(!token) return false;

    try{
        const paylaod = JSON.parse(atob(token.split('.')[1]));
        const exp = Number(paylaod?.exp);
        if(!exp) return false;
        return Date.now() < exp * 1000; //convert exp to milliseconds

    }catch {
        return false;
    }
};

export const PublicRoute =() => {
    const { user, isLoading } = useAuth();
    const accessToken = localStorage.getItem('accessToken');
    const isLoggedIn = isTokenValid(accessToken);

    //loading state while the user state is being restored
    if(isLoading){
        return <div>Loading...</div>;
    }
    
    //if the user is logged in, redirect to the dashboard
    if(isLoggedIn ) {
        return < Navigate to="/dashboard" replace />;
    }

    //the outlet component will render the child routes of this route if the user is not logged in
    return user && accessToken ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
