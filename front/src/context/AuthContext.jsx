import React, { createContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';


export const AuthContext = createContext();
const AuthProvider = ({children}) => {
    const [token, setToken] =useState(localStorage.getItem("token"));
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");   
        navigate('/logout');
    }

  return (
    <AuthContext.Provider value={{token, setToken, user, setUser, navigate, logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;