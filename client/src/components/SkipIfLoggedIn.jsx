import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom' 
import { AuthContext } from '../context/AuthContext'

const SkipIfLoggedIn = () => {
    const { user } = useContext(AuthContext)
  
    return user ? <Navigate to='/home' replace /> : <Outlet />
}

export default SkipIfLoggedIn