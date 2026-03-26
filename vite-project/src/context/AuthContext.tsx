import type{ User } from "@supabase/supabase-js";
import { createContext, useState } from 'react';

interface AuthContextType {
    user: User | null;
    signInWithGitHub: () => void;
    signOut: () => void;
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({children}: {children: React.ReactNode}) => {

const [user, setUser] = useState<User | null>(null)

const signInWithGitHub = () => {

}

const signOut = () => {

}
    return <AuthContext.Provider value={{user, signInWithGitHub, signOut}}>
        {" "}
        {children} {" "}
    </AuthContext.Provider>
}