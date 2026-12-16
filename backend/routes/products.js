
const express = require('express')
const mongoose = require('mongoose')
const Product = require('../models/Product')

const router = express.Router()

// Validate product ID
const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: 'Invalid product ID'
    })
  }

  next()
}

// CREATE - Add a product
router.post('/', async (req, res) => {
  try {
    const { name, description, category, price, image, stock } = req.body

    const product = await Product.create({
      name,
      description,
      category,
      price,
      image,
      stock
    })

    res.status(201).json(product)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// READ - Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// READ - Get one product
router.get('/:id', validateId, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE - Update a product
router.put('/:id', validateId, async (req, res) => {
  try {
    const { name, description, category, price, image, stock } = req.body

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, category, price, image, stock },
      { new: true, runValidators: true }
    )

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json(product)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE - Delete a product
router.delete('/:id', validateId, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json({
      message: 'Product deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
