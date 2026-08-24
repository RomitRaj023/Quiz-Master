import { useLocation, Link } from 'react-router-dom'

const QuizResult = () => {
  const location = useLocation()
  const { results, quizTitle } = location.state || {}

  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500 mb-4">No results found</div>
          <Link to="/quizzes" className="text-indigo-600 hover:text-indigo-700">
            Browse Quizzes
          </Link>
        </div>
      </div>
    )
  }

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{quizTitle || 'Quiz Results'}</h1>
        <p className="text-gray-600">Here are your results</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-8 text-center">
        <div className={`text-6xl font-bold mb-4 ${getScoreColor(results.percentage)}`}>
          {results.percentage}%
        </div>
        <div className="text-xl text-gray-600 mb-2">
          You scored {results.score} out of {results.total}
        </div>
        <div className="text-sm text-gray-500">
          {results.percentage >= 80 ? 'Excellent work!' :
           results.percentage >= 60 ? 'Good effort!' : 'Keep practicing!'}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Question Details</h2>
        {results.results.map((result, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
              result.isCorrect ? 'border-green-500' : 'border-red-500'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-gray-800">Question {index + 1}</h3>
              <span className={`px-2 py-1 rounded text-sm ${
                result.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {result.isCorrect ? 'Correct' : 'Incorrect'}
              </span>
            </div>
            <p className="text-gray-700 mb-3">{result.question}</p>
            <div className="text-sm space-y-1">
              <p className="text-gray-600">
                <span className="font-medium">Your answer:</span>{' '}
                <span className={result.isCorrect ? 'text-green-600' : 'text-red-600'}>
                  {result.selectedAnswer || 'No answer'}
                </span>
              </p>
              {!result.isCorrect && (
                <p className="text-gray-600">
                  <span className="font-medium">Correct answer:</span>{' '}
                  <span className="text-green-600">{result.correctAnswer}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/quizzes"
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Browse More Quizzes
        </Link>
        <Link
          to="/"
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default QuizResult