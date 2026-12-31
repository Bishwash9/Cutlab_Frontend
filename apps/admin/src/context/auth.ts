import { createContext, useContext} from 'react'

//define shape of user object
export interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  role: string;
  profileUrl: string | null;
  isEmailVerified: boolean;
  isProfileSetupCompleted: boolean;
}

//define what context will provide 
interface AuthContextValue{
    user: User | null;
    setUser: (user: User | null) => void;
    isLoading: boolean;
    login: (user: User, accessToken: string) => void;
    logout: () => Promise<void>;
}

export const AuthContextType = createContext<AuthContextValue | undefined>(undefined)

export function useAuth() {
    const context = useContext(AuthContextType)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
