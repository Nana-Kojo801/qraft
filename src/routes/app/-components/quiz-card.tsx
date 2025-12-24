import { BookOpen, Clock, Heart, MessageCircle, Users } from 'lucide-react'

interface QuizCardProps {
  title: string
  author: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  questions: number
  likes: number
  time: string
  participants: number
  isNew?: boolean
}

export function QuizCard({
  title,
  author,
  difficulty,
  questions,
  likes,
  time,
  participants,
  isNew,
}: QuizCardProps) {
  const difficultyColor = {
    Easy: 'text-green-500',
    Medium: 'text-amber-500',
    Hard: 'text-rose-500',
  }

  return (
    <div className="bg-card rounded-xl p-4 border border-border hover:border-primary/40 transition-all duration-200 cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full ${difficultyColor[difficulty]} bg-${difficultyColor[difficulty].split('-')[1]}/10`}
            >
              {difficulty}
            </span>
            {isNew && (
              <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
                New
              </span>
            )}
          </div>
          <h3 className="font-semibold text-foreground text-base mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">By {author}</p>
        </div>
        <div className="p-2 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
          <BookOpen size={18} className="text-primary" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BookOpen size={14} />
            {questions} questions
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {time}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} />
            {participants.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-rose-500 transition-colors">
            <Heart size={16} className="fill-transparent hover:fill-rose-500" />
            <span className="text-sm font-medium">
              {likes.toLocaleString()}
            </span>
          </button>
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
            <MessageCircle size={16} />
            <span className="text-sm font-medium">Play</span>
          </button>
        </div>
      </div>
    </div>
  )
}
