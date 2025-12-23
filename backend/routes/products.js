import express from 'express'

const router = express.Router()

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', (req, res) => {
  res.json({ message: 'Get products endpoint' })
})

// @route   GET /api/products/:id
// @desc    Get product by ID
// @access  Public
router.get('/:id', (req, res) => {
  res.json({ message: 'Get product endpoint' })
})

// @route   POST /api/products/purchase
// @desc    Purchase a product
// @access  Private
router.post('/purchase', (req, res) => {
  res.json({ message: 'Purchase product endpoint' })
})

export default router
