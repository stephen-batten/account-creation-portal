import React from 'react'

import { ButtonGroup, Col, Container, ListGroup, Nav, NavLink, Row, Stack } from 'react-bootstrap'
import { CiLinkedin } from "react-icons/ci"
import { FaFacebook } from "react-icons/fa"
import { BsTwitterX } from "react-icons/bs"
import { FaInstagram } from "react-icons/fa"
import { FaReact } from "react-icons/fa6"

function Footer() {
  return (
    <footer>
        <Container fluid style={{maxHeight:'150px'}}>
            <Row className='border-top bg-light text-black pt-3'>
                <Col className='mx-5 '>
                    {/* Column I */}
                    <Stack className='text-nowrap'>
                        <h4 className='mb-0'><FaReact size={24} /> Company Name</h4>
                        <p  className='ps-5'>Company Slogan</p>
                    </Stack>
                </Col>
                <Col>
                    {/* Column II */}
                    <Stack className='col-md-7 justify-content-center align-items-center'>
                        <h4>Page Links:</h4>
                        <Nav variant='underline'>
                            <Nav.Link href='/home' className='text-black'>Home</Nav.Link>
                        </Nav>
                        <Nav variant='underline'>
                            <Nav.Link href='/about' className='text-black'>About</Nav.Link>
                        </Nav>
                    </Stack>
                </Col>
                <Col>
                    {/* Column III */}
                    <Nav className='justify-content-center align-items-center'>
                        <ButtonGroup>
                            <Nav.Link href='#' className='text-black'><FaFacebook size={48}/></Nav.Link>
                            <Nav.Link href='#' className='text-black'><FaInstagram size={48}/></Nav.Link>
                            <Nav.Link href='#' className='text-black'><CiLinkedin size={48}/></Nav.Link>
                            <Nav.Link href='#' className='text-black'><BsTwitterX size={48}/></Nav.Link>
                        </ButtonGroup>
                    </Nav>
                </Col>
            </Row>
        </Container>
    </footer>
  )
}

export default Footer