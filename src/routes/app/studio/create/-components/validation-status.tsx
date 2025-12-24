import { AlertCircle } from 'lucide-react'

interface ValidationStatusProps {
  quizTitleSet: boolean
  allQuestionsHaveText: boolean
  allQuestionsHaveTwoOptions: boolean
  allQuestionsHaveCorrectAnswer: boolean
  totalQuestions: number
}

export function ValidationStatus({
  quizTitleSet,
  allQuestionsHaveText,
  allQuestionsHaveTwoOptions,
  allQuestionsHaveCorrectAnswer,
  totalQuestions,
}: ValidationStatusProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <AlertCircle size={18} className="text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold mb-3">Validation Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${quizTitleSet ? 'bg-green-500' : 'bg-amber-500'}`}
              />
              <div className="text-sm">
                <div className="font-medium">Quiz Title</div>
                <div className="text-muted-foreground">
                  {quizTitleSet ? 'Set' : 'Required'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  allQuestionsHaveText ? 'bg-green-500' : 'bg-amber-500'
                }`}
              />
              <div className="text-sm">
                <div className="font-medium">Question Text</div>
                <div className="text-muted-foreground">
                  {allQuestionsHaveText ? 'All set' : 'Some missing'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  allQuestionsHaveTwoOptions ? 'bg-green-500' : 'bg-amber-500'
                }`}
              />
              <div className="text-sm">
                <div className="font-medium">Options</div>
                <div className="text-muted-foreground">
                  {allQuestionsHaveTwoOptions
                    ? 'Minimum 2 each'
                    : 'Need more options'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  allQuestionsHaveCorrectAnswer
                    ? 'bg-green-500'
                    : 'bg-amber-500'
                }`}
              />
              <div className="text-sm">
                <div className="font-medium">Correct Answers</div>
                <div className="text-muted-foreground">
                  {allQuestionsHaveCorrectAnswer
                    ? 'All selected'
                    : 'Some missing'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-1">
            {totalQuestions}
          </div>
          <div className="text-sm text-muted-foreground">Questions</div>
        </div>
      </div>
    </div>
  )
}
