const express = require('express')
const router = express.Router()
const {
  getQuizzes,
  getQuizById,
  createQuiz,
  getMyQuizzes,
  deleteQuiz,
  submitQuiz,
  updateQuiz,
  getQuizForEdit
} = require('../controllers/quizController')
const authMiddleware = require('../middleware/authMiddleware')

router.get('/', getQuizzes)
router.get('/my-quizzes', authMiddleware, getMyQuizzes)
router.get('/:id', getQuizById)
router.get('/:id/edit', authMiddleware, getQuizForEdit)
router.post('/', authMiddleware, createQuiz)
router.post('/:id/submit', submitQuiz)
router.put('/:id', authMiddleware, updateQuiz)
router.delete('/:id', authMiddleware, deleteQuiz)

module.exports = router
