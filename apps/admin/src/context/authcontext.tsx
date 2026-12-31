import {apiClient} from '../config/api'
import {authService} from '../services/authservice'
import {AuthContextType, type User} from './auth'
import {useState, useEffect} from 'react'



export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(() => Boolean(localStorage.getItem('accessToken')));

    //restore user after page reload or hard refresh
    useEffect(() => {
        if(!localStorage.getItem('accessToken')) return;

        const controller = new AbortController();

        async function restoreUser() {
            try {
                const response = await apiClient('/auth/me', {
                    signal: controller.signal, // this enables fetch to know which controller is watching this req`
                })

                if(!controller.signal.aborted && response.httpStatus === 200 && response.id !== null){
                    setUser(response)
                }
            } catch (error) {
                if(!controller.signal.aborted) {
                    console.error('Failed to restore user:', error);
                }
            } finally {
                if(!controller.signal.aborted) {
                setIsLoading(false);
                }
            }
        }

        void restoreUser();
        
        return () => {
            controller.abort(); //cancel signal
        }
    }, [])

    function login(userData: User, accessToken: string) {
        localStorage.setItem('accessToken', accessToken);
        setUser(userData);
    };

    async function logout() {
        try {
            const response = await authService.logout();

            if(response.httpStatus !== 204) {
                throw new Error(response.message || "Unable to log out. Please try again.")
            }
        } finally {
            localStorage.removeItem('accessToken');
            setUser(null);
        }
    }

    return (
        <AuthContextType.Provider value={{user, setUser, login, logout, isLoading}}>
            {children}
        </AuthContextType.Provider>
    )
}

