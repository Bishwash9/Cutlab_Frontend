import {Navigate, Outlet} from "react-router-dom";
import { useAuth } from "../context/auth";


export const RouteGuard = () => {
    const { user, isLoading } = useAuth();
    const accessToken = localStorage.getItem('accessToken');

    if(isLoading) {
        //render a loading indicator while the user state is being restored
        return <div>Loading...</div>;
    }
    

    //if user is logged in and access token is present, render the child routes of this route else redirect to login page
    return user && accessToken ? <Outlet /> : <Navigate to="/" replace />;

}