import { apiClient } from '../config/api'

export const authService = {
    login: async (username:string, password:string) => {
        const loginData = await apiClient('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        })
        if(loginData.httpStatus === 200 && loginData.data?.accessToken) {
            localStorage.setItem('accessToken', loginData.data.accessToken);
        }

        return loginData;
    },

    logout: async () => {
        //first lets remove the access token from local storage
        localStorage.removeItem('accessToken');

        //then we will call the logout endpoint to clear the refresh token cookie
        const logoutData = await apiClient('/auth/logout', {
            method: 'POST',
        })

        return logoutData;
    }
}