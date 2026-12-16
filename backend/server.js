
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const productRoutes = require('./routes/products')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/products', productRoutes)

// Home route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Fish E-Commerce Backend is running!'
  })
})

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  })
})

// MongoDB connection and server startup
const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env file')
    }

    await mongoose.connect(process.env.MONGO_URI)

    console.log('MongoDB Connected Successfully')

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server Startup Error:', error.message)
    process.exit(1)
  }
}

startServer()
