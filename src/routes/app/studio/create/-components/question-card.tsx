import {
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Copy,
  Hash,
  Minus,
  PlusCircle,
  Trash2,
} from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

interface QuestionCardProps {
  question: Question
  isExpanded: boolean
  toggleExpand: () => void
  updateQuestion: (field: string, value: any) => void
  updateOption: (index: number, value: string) => void
  addOption: () => void
  removeOption: (index: number) => void
  duplicateQuestion: () => void
  removeQuestion: () => void
  canDelete: boolean
}

export function QuestionCard({
  question: q,
  isExpanded,
  toggleExpand,
  updateQuestion,
  updateOption,
  addOption,
  removeOption,
  duplicateQuestion,
  removeQuestion,
  canDelete,
}: QuestionCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Question Header */}
      <div
        className="p-6 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={toggleExpand}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Hash size={18} className="text-primary" />
            </div>
            <div>
              <div className="text-lg font-semibold">Question {q.id}</div>
              <div className="text-sm text-muted-foreground">
                {q.question.trim() ? q.question : 'Untitled question'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm text-muted-foreground">
              {q.options.filter((opt) => opt.trim()).length} options
            </div>
            {isExpanded ? (
              <ChevronUp size={20} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={20} className="text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      {/* Question Content - Collapsible */}
      {isExpanded && (
        <div className="p-6 border-t border-border">
          {/* Question Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Question Text *
            </label>
            <textarea
              value={q.question}
              onChange={(e) => updateQuestion('question', e.target.value)}
              className="w-full px-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
              rows={3}
              placeholder="Enter your question here"
            />
          </div>

          {/* Options */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Options *</label>
              <button
                onClick={addOption}
                className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1"
              >
                <PlusCircle size={14} />
                Add Option
              </button>
            </div>

            {q.options.map((option, optionIndex) => (
              <div key={optionIndex} className="flex items-center gap-3">
                <div className="flex-1 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      q.correctAnswer === optionIndex
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <span className="font-medium">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                  </div>

                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(optionIndex, e.target.value)}
                    className="flex-1 px-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`}
                  />

                  <button
                    onClick={() => updateQuestion('correctAnswer', optionIndex)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      q.correctAnswer === optionIndex
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    Correct
                  </button>
                </div>

                {q.options.length > 2 && (
                  <button
                    onClick={() => removeOption(optionIndex)}
                    className="p-2 text-muted-foreground hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Question Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-border">
            <div className="flex items-center gap-4">
              <button
                onClick={duplicateQuestion}
                className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5"
              >
                <Copy size={14} />
                Duplicate
              </button>

              {q.correctAnswer !== null &&
                q.options.some((opt) => opt.trim()) && (
                  <div className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <CheckCircle size={14} className="text-green-500" />
                    Correct: {String.fromCharCode(65 + q.correctAnswer)}
                  </div>
                )}
            </div>

            <button
              onClick={removeQuestion}
              disabled={!canDelete}
              className={`text-sm flex items-center gap-1.5 ${
                !canDelete
                  ? 'text-muted-foreground cursor-not-allowed'
                  : 'text-rose-500 hover:text-rose-600'
              }`}
            >
              <Trash2 size={14} />
              Delete Question
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
