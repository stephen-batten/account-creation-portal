const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const router = require('./routes/router')
require('dotenv/config')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/', router)

const database = process.env.MONGODB_URI
const port = process.env.PORT

mongoose.connect(database)
.then(() => console.log('Database Connected.'))
.catch(err => console.log(err))

app.listen(port, () => {
    console.log(`The server is running on port ${port}.`)
})