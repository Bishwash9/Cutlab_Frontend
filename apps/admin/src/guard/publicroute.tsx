import { Navigate, Outlet } from "react-router-dom";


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
    const accessToken = localStorage.getItem('accessToken');
    const isLoggedIn = isTokenValid(accessToken);
    
    //if the user is logged in, redirect to the dashboard
    if(isLoggedIn) {
        return < Navigate to="/dashboard" replace />;
    }

    //the outlet component will render the child routes of this route if the user is not logged in
    return <Outlet />;
}
