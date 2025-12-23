import express from 'express'

const router = express.Router()

// @route   POST /api/chat/message
// @desc    Send a chat message
// @access  Private
router.post('/message', (req, res) => {
  res.json({ message: 'Chat message endpoint' })
})

// @route   GET /api/chat/history
// @desc    Get chat history
// @access  Private
router.get('/history', (req, res) => {
  res.json({ message: 'Chat history endpoint' })
})

// @route   DELETE /api/chat/history/:id
// @desc    Delete a chat message
// @access  Private
router.delete('/history/:id', (req, res) => {
  res.json({ message: 'Delete chat message endpoint' })
})

export default router
