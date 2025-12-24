import { ChevronRight, Heart, MessageCircle } from 'lucide-react'

interface RecentQuiz {
  id: number
  title: string
  score: string
  date: string
  likes: number
  comments: number
}

interface RecentActivityTabProps {
  quizzes: RecentQuiz[]
}

export function RecentActivityTab({ quizzes }: RecentActivityTabProps) {
  return (
    <div className="space-y-3">
      {quizzes.map((quiz) => (
        <div
          key={quiz.id}
          className="bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <div
                  className={`text-2xl font-bold ${
                    parseInt(quiz.score) >= 90
                      ? 'text-green-500'
                      : parseInt(quiz.score) >= 80
                        ? 'text-amber-500'
                        : 'text-rose-500'
                  }`}
                >
                  {quiz.score}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {quiz.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{quiz.date}</span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Heart size={12} />
                        {quiz.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle size={12} />
                        {quiz.comments}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="p-2 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
