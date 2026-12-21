import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import Taskrouter from './routes/Task.route.js'

dotenv.config()

const PORT = process.env.PORT
const app = express()

app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173'
}))

app.use('/api/task', Taskrouter)

try {
    await mongoose.connect(process.env.MONGODB_CONN)
    console.log('Database connected.')
    app.listen(PORT, () => {
        console.log('Server running on port : ', PORT)
    })
} catch (error) {
    console.error('Database connection failed.', error)
    process.exitCode = 1
}
