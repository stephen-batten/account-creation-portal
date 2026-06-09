const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('../models/userModel')
require('dotenv/config')
const jwt_secret = process.env.JWT_SECRET

// -----> REGISTRATION <-----
router.post('/register', async(req, res) => {

    const {firstName, lastName, email, password} = req.body

    try {

        // -----> Email Domain Validation <-----
        const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(ca|com)$/
        if (!emailRegex.test(email)) {
            return res.status(400).json({message: 'Email must end with .ca or .com'})
        }
        
        // -----> Existing User Check <-----
        const existingUser = await userModel.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'Email already in use.' })
        }

        // -----> Password Hash <-----
        const hashedPassword = await bcrypt.hash(password, 10)

        // -----> User Creation <-----
        const newUser = await userModel.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })

        return res.status(200).json({
            message: 'Account created successfully!',
            user: newUser
        })

    } catch (err) {
        console.error(err)
        return res.status(500).json({
            message: 'Error creating account.',
            error: err.message
        })
    }
})

// -----> LOGIN <-----
router.post('/login', async(req, res) => {
    try {
        const { email, password } = req.body

        const user = await userModel.findOne({ email })
        if(!user) {
            return res.status(404).json({ message: 'Invalid user email.'})
        }

        const passwordMatch = await bcrypt.compare(password, user.password)
        if(!passwordMatch) {
            return res.status(401).json({ message: 'Incorrect password.' })
        }

        // -----> JWT Token Signature <-----
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            },
            jwt_secret,
            { expiresIn: '1h'}
        )

        return res.status(200).json({
            message: 'Login successful.',
            token
        })

    } catch (err) {
        return res.status(500).json({ message: 'Internal server error.'})
    }
})

// -----> TOKEN VERIFICATION <-----
const verifyToken = (req, res, next) => {
    
    // -----> Authorization Header <------
    // -----> Ex. "Authorization: Bearer <token>" <-----
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.sendStatus(401)
    }
    
    // -----> Extract the Token <-----
    // ( Ex. 'Bearer <token>' -> ['Bearer', '<token>'] )
    const token = authHeader.split(' ')[1]

    if (!token) {
        return res.sendStatus(401)
    }


    // -----> Verify the Token <-----
    jwt.verify(token, jwt_secret, (err, decoded) => {
        if (err) {
            return res.sendStatus(401)
        }
        req.user = decoded
        next()
    })
}

// -----> TOKEN VERIFICATION ROUTES <-----
router.use('/profile', verifyToken)
router.use('/home', verifyToken)


module.exports = router