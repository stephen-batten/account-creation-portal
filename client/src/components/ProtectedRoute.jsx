import React, { useContext, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { ToastContext } from '../context/ToastContext'
import { AuthContext } from '../context/AuthContext'
import { Spinner } from 'react-bootstrap'

const ProtectedRoute = ({ children }) => {
    const { showToast } = useContext(ToastContext)
    const { isAuthenticated, isLoading, logoutState, setLogoutState } = useContext(AuthContext)

    useEffect(() => {
        if(!isLoading && !isAuthenticated) {
            if (logoutState === 'manual') {
                showToast('Logout successful.', 'bg-success')
                setLogoutState(null)
            } else {
                showToast('You must login to access this content.', 'bg-danger')
            }
        }
    }, [isLoading, isAuthenticated])

    if (isLoading) return null
    
    return isAuthenticated ? children : <Navigate to='/login' replace />

}
export default ProtectedRoute
