const QuestionCard = ({ question, questionIndex, selectedAnswer, onSelectAnswer }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Question {questionIndex + 1}
      </h3>
      <p className="text-gray-700 mb-6">{question.questionText}</p>
      <div className="space-y-3">
        {question.options.map((option, optionIndex) => (
          <label
            key={optionIndex}
            className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedAnswer === option
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name={`question-${questionIndex}`}
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onSelectAnswer(questionIndex, option)}
              className="mr-3"
            />
            <span className="text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default QuestionCard