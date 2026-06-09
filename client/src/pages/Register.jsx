import { React, useContext, useState } from "react"
import { Link, useNavigate  } from "react-router-dom"
import myImg from "../assets/register.jpg"
import axios from "axios"
import { ToastContext } from "../context/ToastContext"

function Register() {

  const [isChecked, setIsChecked] = useState(false)
  const [firstName, setFirstName] = useState()
  const [lastName, setLastName] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()

  const navigate = useNavigate()

  const { showToast } = useContext(ToastContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const apiUrl = `${import.meta.env.VITE_API_URL}/register`
    
    axios.post(apiUrl, {firstName, lastName, email, password})
    .then(result => {
      showToast(result?.data?.message || "", "bg-success")
      setTimeout(() => {
        navigate("/login")
      }, 1000)
    })
    .catch(err => showToast(err?.response?.data?.message || "", "bg-danger")) 
  }

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center overflow-hidden">
      <div className="row w-200" style={{ height: "1080px" }}>
        
        {/* -----> Left side - image <----- */}
        <div className="col-6 p-0 position-relative">
          <img
            src={myImg}
            className="w-100 h-100 border-end"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* -----> Right side - form <----- */}
        <div className="col-6 p-5 d-flex flex-column justify-content-center align-items-center bg-light">
          <div className="m-auto">
            <h1 className="fs-5 text-center">REGISTER</h1>
            <form style={ { width: "350px" } } onSubmit={handleSubmit}>
              
              <div className="mb-3">
                <label htmlFor="firstname" className="form-label">First Name:</label>
                <input 
                  type="text"
                  autoComplete="off"
                  name="firstname"
                  className="form-control rounded-1 border bg-light-subtle"
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="lastname" className="form-label">Last Name:</label>
                <input 
                  type="text"
                  autoComplete="off"
                  name="lastname"
                  className="form-control rounded-1 border bg-light-subtle"
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email:</label>
                <input 
                  type="email"
                  pattern="^[^@]+@[^@]+\.(ca|com)$"
                  autoComplete="off"
                  name="email"
                  className="form-control rounded-1 border bg-light-subtle"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="name" className="form-label">Password:</label>
                <input 
                  type="password"
                  autoComplete="off"
                  name="password"
                  className="form-control rounded-1 border bg-light-subtle"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3 d-flex align-items-start">
                <input 
                  type="checkbox" 
                  className="mt-2"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                  required
                />
                <label htmlFor="checkbox" className="ms-3">
                  I am 18 years old and I have read and accept
                  the &nbsp;
                  <span className="text-decoration-underline text-info">Terms and Conditions</span>
                  &nbsp;
                  and
                  &nbsp; 
                  <span className="text-decoration-underline text-info">Privacy Policy</span>.
                </label>
              </div>

              <button type="submit" className={`btn ${!isChecked ? "btn-secondary" : "btn-success"} w-100 rounded-1 text-white ${!isChecked ? "disable" : ""}`}>REGISTER</button>

              <p className="mt-3 text-center">Already have an account?</p>
              <Link to="/login" className="btn btn-info w-100 rounded-1 text-white">LOGIN</Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register