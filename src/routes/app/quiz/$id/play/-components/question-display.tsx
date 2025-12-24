import { BookOpen, CheckCircle2, XCircle } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

interface QuestionDisplayProps {
  question: Question
  currentQuestionIndex: number
  selectedAnswer: number | null
  handleAnswerSelect: (index: number) => void
}

export function QuestionDisplay({ 
  question, 
  currentQuestionIndex, 
  selectedAnswer, 
  handleAnswerSelect 
}: QuestionDisplayProps) {
  return (
    <div className="max-w-3xl mx-auto h-full">
      <div className="h-full flex flex-col">
        {/* Question Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BookOpen size={18} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-primary">Question {currentQuestionIndex + 1}</span>
          </div>
          
          <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
            {question.question}
          </h2>
        </div>

        {/* Options */}
        <div className="flex-1">
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correctAnswer
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 rounded-xl border text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-input hover:border-primary/40 hover:bg-primary/5'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <span className="font-medium">{String.fromCharCode(65 + index)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-foreground">{option}</p>
                    </div>
                    {isSelected && (
                      <div className={`p-1 rounded ${
                        isCorrect ? 'bg-green-500/10' : 'bg-rose-500/10'
                      }`}>
                        {isCorrect ? (
                          <CheckCircle2 size={18} className="text-green-500" />
                        ) : (
                          <XCircle size={18} className="text-rose-500" />
                        )}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Explanation */}
        {selectedAnswer !== null && (
          <div className={`mt-8 p-4 rounded-xl ${
            selectedAnswer === question.correctAnswer
              ? 'bg-green-500/10 border border-green-500/20'
              : 'bg-rose-500/10 border border-rose-500/20'
          }`}>
            <div className="flex items-start gap-3">
              <div className={
                selectedAnswer === question.correctAnswer 
                  ? 'text-green-500 mt-0.5' 
                  : 'text-rose-500 mt-0.5'
              }>
                {selectedAnswer === question.correctAnswer ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <XCircle size={18} />
                )}
              </div>
              <div>
                <p className={`font-medium mb-1 ${
                  selectedAnswer === question.correctAnswer 
                    ? 'text-green-500' 
                    : 'text-rose-500'
                }`}>
                  {selectedAnswer === question.correctAnswer 
                    ? 'Correct! Well done.' 
                    : 'Not quite right.'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedAnswer === question.correctAnswer 
                    ? 'The "const" keyword creates a block-scoped variable that cannot be reassigned.'
                    : 'Remember, "const" variables cannot be reassigned, but their properties can be modified if they are objects.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
