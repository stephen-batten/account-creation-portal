import React, { useState } from 'react'
import ForgotPassswordImg from '../assets/forgotpassword.jpg'

function ForgotPassword() {
  
  const [email, setEmail] = useState()

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:4000/forgot-password', {email})
      .then(result => {
        showToast(result?.data?.message || '', 'bg-success')
        setTimeout(() => {
          login(result.data.token)
          navigate('/login')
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
            src={ForgotPassswordImg}
            className='w-100 h-100 border-end'
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Right side - form section */}
        <div className='col-6 p-5 d-flex flex-column justify-content-center align-items-center bg-light'>
          <div className='m-auto'>
            <h1 className='fs-5 text-center'>FORGOT PASSWORD?</h1>
            <form style={ { width: '350px' } } onSubmit={handleSubmit}>

              <div className='mb-3'>
                <label htmlFor='email' className='form-label'>Email:</label>
                <input 
                  type="email"
                  pattern='^[^@]+@[^@]+\.(ca|com)$'
                  autoComplete='on'
                  name='email'
                  className='form-control rounded-1 border bg-light-subtle'
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type='submit' className='btn btn-info w-100 rounded-1 text-white'>RESET PASSWORD</button>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword