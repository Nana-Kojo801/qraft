import { BookOpen, Heart, MoreVertical, User } from 'lucide-react'

interface CreatedQuiz {
  id: number
  title: string
  questions: number
  plays: number
  likes: number
  created: string
}

interface QuizzesTabProps {
  quizzes: CreatedQuiz[]
}

export function QuizzesTab({ quizzes }: QuizzesTabProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {quizzes.map((quiz) => (
        <div
          key={quiz.id}
          className="bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-colors"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-muted-foreground">
                  {quiz.created}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {quiz.title}
              </h3>
            </div>
            <button className="text-muted-foreground hover:text-foreground p-1">
              <MoreVertical size={16} />
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <BookOpen size={12} />
                {quiz.questions} Qs
              </span>
              <span className="flex items-center gap-1">
                <User size={12} />
                {quiz.plays.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart size={12} />
                {quiz.likes}
              </span>
            </div>
            <button className="text-primary hover:text-primary/80 text-sm font-medium">
              Edit
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
