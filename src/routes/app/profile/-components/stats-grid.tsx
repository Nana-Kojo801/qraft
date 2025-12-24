import { BookOpen, Star, TrendingUp, Trophy } from 'lucide-react'

interface StatsGridProps {
  stats: {
    quizzesCreated: number
    quizzesTaken: number
    averageScore: string
    totalLikes: number
  }
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <BookOpen size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.quizzesCreated}</div>
            <div className="text-sm text-muted-foreground">Created</div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Trophy size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.quizzesTaken}</div>
            <div className="text-sm text-muted-foreground">Taken</div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Star size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.averageScore}</div>
            <div className="text-sm text-muted-foreground">Avg. Score</div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <TrendingUp size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.totalLikes}</div>
            <div className="text-sm text-muted-foreground">Likes</div>
          </div>
        </div>
      </div>
    </div>
  )
}
