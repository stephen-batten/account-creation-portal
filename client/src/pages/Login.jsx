import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import LoginImg from '../assets/login.jpg'
import { AuthContext } from '../context/AuthContext'
import { ToastContext } from '../context/ToastContext'

function Login() {

  const [email, setEmail] = useState()
  const [password, setPassword] = useState()

  const navigate = useNavigate()

  const { login } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)

  const handleSubmit = (e) => {
    e.preventDefault()

    const apiUrl = `${import.meta.env.VITE_API_URL}/login`

    axios.post(apiUrl, {email, password})
      .then(result => {
        showToast(result?.data?.message || '', 'bg-success')
        setTimeout(() => {
          login(result.data.token)
          navigate('/home')
        }, 1000)
      })
      .catch(err => showToast(err?.response?.data?.message || '', 'bg-danger')) 
  }

  return (
    <div className='container-fluid vh-100 d-flex justify-content-center align-items-center overflow-hidden'>
      <div className='row w-200' style={{ height: '1080px' }}>
        
        {/* Left side - image */}
        <div className='col-6 p-0'>
          <img
            src={LoginImg}
            className='w-100 h-100 border-end'
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Right side - form section */}
        <div className='col-6 p-5 d-flex flex-column justify-content-center align-items-center bg-light-subtle border-start'>
          <div className='m-auto'>
            <h1 className='fs-5 text-center'>LOGIN</h1>
            <form style={ { width: '350px' } } onSubmit={handleSubmit}>

              <div className='mb-3'>
                <label htmlFor='email' className='form-label'>Email:</label>
                <input 
                  type="email"
                  pattern='^[^@]+@[^@]+\.(ca|com)$'
                  autoComplete='off'
                  name='email'
                  className='form-control rounded-1 bg-light-subtle'
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className='mb-3'>
                <label htmlFor='name' className='form-label'>Password:</label>
                <input 
                  type="password"
                  autoComplete='off'
                  name='password'
                  className='form-control rounded-1 bg-light-subtle'

                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>

              <p className='text-decoration-underline text-primary mb-4 text-start'><Link as={Link} to='/forgot-password'>Forgot password?</Link></p>

              <button type='submit' className='btn btn-info w-100 rounded-1 text-white'>LOGIN</button>
            </form>

            <div style={ { width: '350px' } }>
              <p className='mt-3 text-center width'>Don't have an account?
                &nbsp;
                <Link to='/register' className='text-decoration-underline'>
                  <span>Resgister</span>
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login