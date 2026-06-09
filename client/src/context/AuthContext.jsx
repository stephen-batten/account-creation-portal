import { createContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [logoutState, setLogoutState] = useState()
    const [isLoading, setIsLoading] = useState(true)
    
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            try {
                setUser(jwtDecode(token))
            } catch {
                localStorage.removeItem('token')
            }
        }

        setIsLoading(false)
    }, [])

    const login = (token) => {
        localStorage.setItem('token', token)
        setUser(jwtDecode(token))
    }

    const logout = async () => {
        localStorage.removeItem('token')
        setUser(null)
        setLogoutState('manual')
    }

    return (
        <AuthContext.Provider value={{user, isAuthenticated: !!user, isLoading, login, logout, logoutState, setLogoutState }}>
            {children}
        </AuthContext.Provider>
    )
}