const Quiz = require('../models/Quiz')

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .select('title description creator questions createdAt')
      .populate('creator', 'name')
      .sort({ createdAt: -1 })

    const result = quizzes.map(q => ({
      _id: q._id,
      title: q.title,
      description: q.description,
      creator: q.creator,
      questionCount: q.questions.length,
      createdAt: q.createdAt
    }))

    res.json(result)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('creator', 'name')

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    const questions = quiz.questions.map(q => ({
      questionText: q.questionText,
      options: q.options
    }))

    res.json({
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      questions,
      creator: quiz.creator,
      createdAt: quiz.createdAt
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.createQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Title and at least one question are required' })
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      if (!q.questionText || !q.options || q.options.length !== 4 || q.correctAnswer === undefined) {
        return res.status(400).json({
          message: `Question ${i + 1} is missing required fields (questionText, 4 options, correctAnswer)`
        })
      }
    }

    const quiz = await Quiz.create({
      title,
      description,
      creator: req.user._id,
      questions
    })

    res.status(201).json(quiz)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.getMyQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ creator: req.user._id })
      .select('title description questions createdAt')
      .sort({ createdAt: -1 })

    const result = quizzes.map(q => ({
      _id: q._id,
      title: q.title,
      description: q.description,
      questionCount: q.questions.length,
      createdAt: q.createdAt
    }))

    res.json(result)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    if (quiz.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this quiz' })
    }

    await Quiz.findByIdAndDelete(req.params.id)

    res.json({ message: 'Quiz deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.updateQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body

    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    if (quiz.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this quiz' })
    }

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Title and at least one question are required' })
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      if (!q.questionText || !q.options || q.options.length !== 4 || q.correctAnswer === undefined) {
        return res.status(400).json({
          message: `Question ${i + 1} is missing required fields (questionText, 4 options, correctAnswer)`
        })
      }
    }

    quiz.title = title
    quiz.description = description || ''
    quiz.questions = questions
    await quiz.save()

    res.json(quiz)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.getQuizForEdit = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('creator', 'name')

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    if (quiz.creator._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this quiz' })
    }

    res.json({
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      questions: quiz.questions,
      creator: quiz.creator,
      createdAt: quiz.createdAt
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body

    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'Answers array is required' })
    }

    let score = 0
    const results = quiz.questions.map((q, index) => {
      const selectedAnswer = answers[index] || ''
      const correctAnswerText = q.options[q.correctAnswer]
      const selectedIndex = q.options.indexOf(selectedAnswer)
      const isCorrect = selectedIndex === q.correctAnswer

      if (isCorrect) score++

      return {
        question: q.questionText,
        selectedAnswer,
        correctAnswer: correctAnswerText,
        isCorrect
      }
    })

    const total = quiz.questions.length
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0

    res.json({
      score,
      total,
      percentage,
      results
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
