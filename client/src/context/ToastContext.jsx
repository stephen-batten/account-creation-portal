import { createContext, useState } from 'react'
import { Toast, ToastContainer } from 'react-bootstrap'

export const ToastContext = createContext(undefined)

export const ToastProvider = ({ children }) => {

  const [toast, setToast] = useState({
    show: false,
    message: '',
    color: 'bg-success'
  })

  const showToast = (message, color) => {
    setToast({show: true, message, color})
  }

  const handleCloseToast = () => {
    setToast((prevToast) => ({...prevToast, show: false}))
  }



  return (
    <ToastContext.Provider value={{ showToast }}>
        {children}
        <ToastContainer position='top-end' className='p-3'>
            <Toast 
            show = {toast.show} 
            onClose={handleCloseToast}
            delay={3000}
            autohide
            >
            <Toast.Header className={`${toast.color} text-white`}>
                <strong className='me-auto'>Notification</strong>
            </Toast.Header>
            <Toast.Body>{toast.message}</Toast.Body>
            </Toast>
        </ToastContainer>
    </ToastContext.Provider>
  )
}
