import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-indigo-600 mb-6">QuizMaster</h1>
        <p className="text-xl text-gray-700 mb-2">Create quizzes.</p>
        <p className="text-xl text-gray-700 mb-2">Challenge yourself.</p>
        <p className="text-xl text-gray-700 mb-8">Test your knowledge.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/quizzes"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-indigo-700"
          >
            Browse Quizzes
          </Link>
          {user ? (
            <Link
              to="/create-quiz"
              className="bg-white text-indigo-600 border-2 border-indigo-600 px-6 py-3 rounded-lg text-lg hover:bg-indigo-50"
            >
              Create Quiz
            </Link>
          ) : (
            <Link
              to="/register"
              className="bg-white text-indigo-600 border-2 border-indigo-600 px-6 py-3 rounded-lg text-lg hover:bg-indigo-50"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home
