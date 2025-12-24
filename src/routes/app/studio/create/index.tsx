import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { PlusCircle } from 'lucide-react'

// Components
import { CreateQuizHeader } from './-components/create-quiz-header'
import { QuizDetailsForm } from './-components/quiz-details-form'
import { ValidationStatus } from './-components/validation-status'
import { QuestionCard } from './-components/question-card'

export const Route = createFileRoute('/app/studio/create/')({
  component: CreateQuizPage,
})

function CreateQuizPage() {
  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    questions: [
      {
        id: 1,
        question: '',
        options: ['', ''],
        correctAnswer: 0
      }
    ]
  })

  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([1])

  const addQuestion = () => {
    const newId = quiz.questions.length + 1
    setQuiz(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          id: newId,
          question: '',
          options: ['', ''],
          correctAnswer: 0
        }
      ]
    }))
    setExpandedQuestions(prev => [...prev, newId])
  }

  const removeQuestion = (questionId: number) => {
    if (quiz.questions.length > 1) {
      setQuiz(prev => ({
        ...prev,
        questions: prev.questions.filter(q => q.id !== questionId)
      }))
      setExpandedQuestions(prev => prev.filter(id => id !== questionId))
    }
  }

  const toggleQuestion = (questionId: number) => {
    setExpandedQuestions(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    )
  }

  const updateQuestion = (questionId: number, field: string, value: any) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId ? { ...q, [field]: value } : q
      )
    }))
  }

  const updateOption = (questionId: number, optionIndex: number, value: string) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => {
        if (q.id === questionId) {
          const newOptions = [...q.options]
          newOptions[optionIndex] = value
          return { ...q, options: newOptions }
        }
        return q
      })
    }))
  }

  const addOption = (questionId: number) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId 
          ? { ...q, options: [...q.options, ''] }
          : q
      )
    }))
  }

  const removeOption = (questionId: number, optionIndex: number) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => {
        if (q.id === questionId && q.options.length > 2) {
          const newOptions = [...q.options]
          newOptions.splice(optionIndex, 1)
          const newCorrectAnswer = q.correctAnswer >= optionIndex && q.correctAnswer > 0 
            ? q.correctAnswer - 1 
            : q.correctAnswer
          return { ...q, options: newOptions, correctAnswer: newCorrectAnswer }
        }
        return q
      })
    }))
  }

  const duplicateQuestion = (questionId: number) => {
    const questionToDuplicate = quiz.questions.find(q => q.id === questionId)
    if (questionToDuplicate) {
      const newId = quiz.questions.length + 1
      setQuiz(prev => ({
        ...prev,
        questions: [
          ...prev.questions,
          {
            ...questionToDuplicate,
            id: newId,
            question: `${questionToDuplicate.question} (Copy)`
          }
        ]
      }))
      setExpandedQuestions(prev => [...prev, newId])
    }
  }

  const handleSaveDraft = () => {
    console.log('Saving draft:', quiz)
    alert('Quiz saved as draft!')
  }

  const handlePublishQuiz = () => {
    console.log('Publishing quiz:', quiz)
    alert('Quiz published successfully!')
  }

  const handlePreview = () => {
    console.log('Preview quiz:', quiz)
    alert('Preview would open in a new window')
  }

  const isValidQuiz = () => {
    return quiz.title.trim() && 
           quiz.questions.every(q => 
             q.question.trim() && 
             q.options.filter(opt => opt.trim()).length >= 2
           )
  }

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <CreateQuizHeader 
        onPreview={handlePreview}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublishQuiz}
        isValid={!!isValidQuiz()}
      />

      <main className="px-6 md:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <QuizDetailsForm 
            title={quiz.title}
            description={quiz.description}
            setTitle={(title) => setQuiz(prev => ({ ...prev, title }))}
            setDescription={(description) => setQuiz(prev => ({ ...prev, description }))}
          />

          <ValidationStatus 
            quizTitleSet={!!quiz.title.trim()}
            allQuestionsHaveText={quiz.questions.every(q => !!q.question.trim())}
            allQuestionsHaveTwoOptions={quiz.questions.every(q => q.options.filter(opt => opt.trim()).length >= 2)}
            allQuestionsHaveCorrectAnswer={quiz.questions.every(q => q.correctAnswer !== null)}
            totalQuestions={quiz.questions.length}
          />

          {/* Questions */}
          <div className="space-y-4">
            {quiz.questions.map((q) => (
              <QuestionCard 
                key={q.id}
                question={q}
                isExpanded={expandedQuestions.includes(q.id)}
                toggleExpand={() => toggleQuestion(q.id)}
                updateQuestion={(field, value) => updateQuestion(q.id, field, value)}
                updateOption={(index, value) => updateOption(q.id, index, value)}
                addOption={() => addOption(q.id)}
                removeOption={(index) => removeOption(q.id, index)}
                duplicateQuestion={() => duplicateQuestion(q.id)}
                removeQuestion={() => removeQuestion(q.id)}
                canDelete={quiz.questions.length > 1}
              />
            ))}
          </div>

          {/* Add Question Button */}
          <div className="mt-8">
            <button
              onClick={addQuestion}
              className="w-full py-4 border-2 border-dashed border-input rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-colors flex items-center justify-center gap-3"
            >
              <PlusCircle size={20} className="text-primary" />
              <span className="font-medium text-primary">Add Another Question</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}