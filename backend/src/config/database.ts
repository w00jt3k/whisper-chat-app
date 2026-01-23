import mongoose from 'mongoose'
import 'dotenv/config'

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI

    if (!uri) {
      throw new Error("MONGODB_URI is not set")
    }

    await mongoose.connect(uri)
    console.log("✅ MongoDB connected successfully!")
  } catch (error) {
    console.log("❌ MongoDB connection error!: ", error)
    throw error
  }
}