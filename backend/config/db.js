import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export const connectDB = async () => {
  try {
    console.log("MONGO_URI =", process.env.MONGODB_URI)

    await mongoose.connect(process.env.MONGODB_URI)

    console.log('MongoDB connected')
  } catch (err) {
    console.error('MongoDB Error:', err)
    throw err
  }
}