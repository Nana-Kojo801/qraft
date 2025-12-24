import { X } from 'lucide-react'

interface QuestionGridProps {
  totalQuestions: number
  currentQuestion: number
  answers: Record<number, number>
  handleQuestionSelect: (index: number) => void
  onClose: () => void
}

export function QuestionGrid({ 
  totalQuestions, 
  currentQuestion, 
  answers, 
  handleQuestionSelect, 
  onClose 
}: QuestionGridProps) {
  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="absolute inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-md w-full bg-card rounded-2xl border border-border animate-in fade-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold">Questions</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Select a question to navigate
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Questions Grid */}
        <div className="p-6">
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: totalQuestions }).map((_, index) => {
              const isCurrent = index === currentQuestion
              const isAnswered = answers[index] !== undefined
              
              return (
                <button
                  key={index}
                  onClick={() => handleQuestionSelect(index)}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'bg-primary text-primary-foreground ring-2 ring-primary/30'
                      : isAnswered
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
          
          {/* Legend */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary"></div>
                <span className="text-xs text-muted-foreground">Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary/20"></div>
                <span className="text-xs text-muted-foreground">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-muted"></div>
                <span className="text-xs text-muted-foreground">Not answered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
