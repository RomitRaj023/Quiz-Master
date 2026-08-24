import { Link } from 'react-router-dom'

const QuizCard = ({ quiz }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{quiz.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{quiz.description || 'No description'}</p>
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span>By {quiz.creator?.name || 'Unknown'}</span>
        <span>{quiz.questionCount} question{quiz.questionCount !== 1 ? 's' : ''}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {new Date(quiz.createdAt).toLocaleDateString()}
        </span>
        <Link
          to={`/quiz/${quiz._id}`}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm"
        >
          Take Quiz
        </Link>
      </div>
    </div>
  )
}

export default QuizCard