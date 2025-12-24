import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// Components
import { PlayQuizHeader } from './-components/play-quiz-header'
import { QuestionDisplay } from './-components/question-display'
import { QuizNavigation } from './-components/quiz-navigation'
import { QuestionGrid } from './-components/question-grid'

export const Route = createFileRoute('/app/quiz/$id/play/')({
  component: PlayQuizPage,
})

function PlayQuizPage() {
  const { id } = Route.useParams()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showQuestionGrid, setShowQuestionGrid] = useState(false)
  
  // Mock quiz data
  const quiz = {
    title: 'JavaScript Fundamentals Mastery',
    totalQuestions: 15,
    questions: [
      {
        id: 1,
        question: 'What does the "const" keyword in JavaScript signify?',
        options: [
          'A variable that cannot be reassigned',
          'A variable with constant value that cannot be changed',
          'A variable that is only accessible within its block',
          'A variable that is hoisted to the top of its scope'
        ],
        correctAnswer: 1
      },
      {
        id: 2,
        question: 'Which method is used to add elements to the end of an array?',
        options: [
          'push()',
          'pop()',
          'shift()',
          'unshift()'
        ],
        correctAnswer: 0
      },
      {
        id: 3,
        question: 'What is the output of: console.log(typeof null)?',
        options: [
          '"null"',
          '"object"',
          '"undefined"',
          '"boolean"'
        ],
        correctAnswer: 1
      },
      {
        id: 4,
        question: 'Which of these is a JavaScript framework?',
        options: [
          'Django',
          'Laravel',
          'React',
          'Spring'
        ],
        correctAnswer: 2
      }
    ]
  }

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswer(optionIndex)
    setAnswers(prev => ({ ...prev, [currentQuestion]: optionIndex }))
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(answers[currentQuestion + 1] || null)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
      setSelectedAnswer(answers[currentQuestion - 1] || null)
    }
  }

  const handleQuestionSelect = (questionIndex: number) => {
    setCurrentQuestion(questionIndex)
    setSelectedAnswer(answers[questionIndex] || null)
    setShowQuestionGrid(false)
  }

  const currentQ = quiz.questions[currentQuestion]

  return (
    <div className="min-h-screen pb-20 md:pb-0 flex flex-col">
      <PlayQuizHeader 
        quizId={id} 
        currentQuestion={currentQuestion} 
        totalQuestions={quiz.totalQuestions} 
      />

      <div className="flex-1 px-6 md:px-8 py-8">
        <QuestionDisplay 
          question={currentQ}
          currentQuestionIndex={currentQuestion}
          selectedAnswer={selectedAnswer}
          handleAnswerSelect={handleAnswerSelect}
        />
      </div>

      <QuizNavigation 
        handlePrevious={handlePrevious}
        handleNext={handleNext}
        setShowQuestionGrid={setShowQuestionGrid}
        currentQuestion={currentQuestion}
        totalQuestions={quiz.totalQuestions}
        isLastQuestion={currentQuestion === quiz.questions.length - 1}
        quizId={id}
      />

      {showQuestionGrid && (
        <QuestionGrid 
          totalQuestions={quiz.totalQuestions}
          currentQuestion={currentQuestion}
          answers={answers}
          handleQuestionSelect={handleQuestionSelect}
          onClose={() => setShowQuestionGrid(false)}
        />
      )}
    </div>
  )
}