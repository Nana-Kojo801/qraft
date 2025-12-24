import { Link } from '@tanstack/react-router'
import { Clock, Heart, MoreVertical, Play, User } from 'lucide-react'

interface QuizHeaderProps {
  quiz: {
    id: number
    title: string
    description: string
    category: string
    author: {
      name: string
      avatar: string
    }
    created: string
    likes: number
  }
  liked: boolean
  setLiked: (liked: boolean) => void
}

export function QuizHeader({ quiz, liked, setLiked }: QuizHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium px-3 py-1.5 bg-primary/10 text-primary rounded-full">
              {quiz.category}
            </span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold mb-3">{quiz.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5">
              <User size={14} />
              {quiz.author.name}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {quiz.created}
            </span>
          </div>
        </div>
        
        {/* Start Quiz Button */}
        <Link
          to="/app/quiz/$id/play"
          params={{ id: String(quiz.id) }}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors text-lg md:w-auto w-full"
        >
          <Play size={20} />
          <span>Start Quiz</span>
        </Link>
      </div>

      <p className="text-foreground mb-6">{quiz.description}</p>

      {/* Like Button */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            liked 
              ? 'bg-rose-500/10 text-rose-500' 
              : 'bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          <Heart size={18} className={liked ? 'fill-rose-500' : ''} />
          <span className="font-medium">{quiz.likes}</span>
        </button>
        <button className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  )
}
