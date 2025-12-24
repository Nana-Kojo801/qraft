import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight, Grid3x3 } from 'lucide-react'

interface QuizNavigationProps {
  handlePrevious: () => void
  handleNext: () => void
  setShowQuestionGrid: (show: boolean) => void
  currentQuestion: number
  totalQuestions: number
  isLastQuestion: boolean
  quizId: string
}

export function QuizNavigation({ 
  handlePrevious, 
  handleNext, 
  setShowQuestionGrid, 
  currentQuestion, 
  isLastQuestion,
  quizId
}: QuizNavigationProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Previous Button - Far Left */}
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`p-3 rounded-xl border transition-colors ${
              currentQuestion === 0
                ? 'border-input text-muted-foreground cursor-not-allowed'
                : 'border-input hover:bg-muted text-foreground'
            }`}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Center - Questions Button */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <button
              onClick={() => setShowQuestionGrid(true)}
              className="px-6 py-3 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Grid3x3 size={18} />
              <span className="font-medium">Questions</span>
            </button>
          </div>

          {/* Next/Submit Button - Far Right */}
          <div>
            {isLastQuestion ? (
              <Link
                to="/app/quiz/$id/play/result"
                params={{ id: quizId }}
                className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors"
              >
                Submit Quiz
              </Link>
            ) : (
              <button
                onClick={handleNext}
                className="p-3 rounded-xl border border-input hover:bg-muted transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
