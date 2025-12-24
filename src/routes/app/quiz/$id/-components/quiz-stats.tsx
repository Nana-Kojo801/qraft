import { BookOpen, Trophy, Users } from 'lucide-react'

interface QuizStatsProps {
  stats: {
    questions: number
    participants: number
    avgScore: string
  }
}

export function QuizStats({ stats }: QuizStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <BookOpen size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.questions}</div>
            <div className="text-sm text-muted-foreground">Questions</div>
          </div>
        </div>
      </div>
      
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Users size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.participants.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Players</div>
          </div>
        </div>
      </div>
      
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Trophy size={18} className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.avgScore}</div>
            <div className="text-sm text-muted-foreground">Avg. Score</div>
          </div>
        </div>
      </div>
    </div>
  )
}
