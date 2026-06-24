import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import employeeRoutes from './routes/employeeRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/employees', employeeRoutes)

app.get('/', (req, res) => {
  res.send({ message: 'Employee management API is running' })
})

const start = async () => {
  try {
    await connectDB()
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Server failed to start:', error)
    process.exit(1)
  }
}

start()
