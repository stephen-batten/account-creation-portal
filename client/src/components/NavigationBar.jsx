import React, { useContext, useEffect, useState } from 'react'
import { Button, Container, Navbar, Nav, Form, ButtonGroup, Row } from 'react-bootstrap'
import { Link, replace, useNavigate } from 'react-router-dom'
// import { jwtDecode } from 'jwt-decode'
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';

import { CgProfile } from "react-icons/cg";

function NavigationBar() {
  const { user, logout } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = () => {
    setIsLoggingOut(true)

    setTimeout(() => {
      logout()
      setIsLoggingOut(false)
      navigate('/login', {replace:true})
    }, 800)
  }

  const userState = () => {
    if (user === null) {
      return (
        <ButtonGroup>
          <Button variant='primary' className='me-1' as={Link} to='/login'>Login</Button>
          <Button variant='primary' as={Link} to='/register'>Register</Button>
        </ButtonGroup>
      )
    } else {
      return <Button variant='outline-danger' onClick={handleLogout} disabled={isLoggingOut}>
        {isLoggingOut ? 'Logging out...' : 'Logout'}
      </Button>
    }
  }

  return (
    <Navbar expand='sm' bg='light' data-bs-theme='light' className='border-bottom  px-4 sticky-top'>
      <Container fluid>
        <Navbar.Brand>
          <Nav.Link as={Link} to='/login'>Account Creation Portal</Nav.Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='navbarScroll'/>
        <Navbar.Collapse id='navbarScroll'>
          <Nav 
            className='me-auto my-2 my-lg-0' variant='underline'
            style={{maxHeight:'100px'}}
            navbarScroll
          >
            <Nav.Link as={Link} to='/home'>Home</Nav.Link>
            <Nav.Link as={Link} to='/about'>About</Nav.Link>
          </Nav>
          
          <Nav className='ms-auto'>
            <Nav.Link as={Link} to='/profile' className='mx-3'>
              <CgProfile size={24}/> Profile |
              <Navbar.Text className='me-auto text-nowrap me-3'>
                {user ? ` Welcome, ${user.firstName}` : '  Not signed in'}
              </Navbar.Text>
            </Nav.Link>

            <Form className='mx-3'>
              {userState()}
            </Form>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar