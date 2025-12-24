import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

interface PlayQuizHeaderProps {
  quizId: string
  currentQuestion: number
  totalQuestions: number
}

export function PlayQuizHeader({ quizId, currentQuestion, totalQuestions }: PlayQuizHeaderProps) {
  return (
    <div className="border-b border-border">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/app/quiz/$id"
            params={{ id: quizId }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to quiz
          </Link>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {totalQuestions}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
