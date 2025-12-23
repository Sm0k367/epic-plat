import express from 'express'

const router = express.Router()

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', (req, res) => {
  res.json({ message: 'Get user profile endpoint' })
})

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', (req, res) => {
  res.json({ message: 'Update user profile endpoint' })
})

// @route   GET /api/user/preferences
// @desc    Get user preferences
// @access  Private
router.get('/preferences', (req, res) => {
  res.json({ message: 'Get user preferences endpoint' })
})

// @route   PUT /api/user/preferences
// @desc    Update user preferences
// @access  Private
router.put('/preferences', (req, res) => {
  res.json({ message: 'Update user preferences endpoint' })
})

export default router
