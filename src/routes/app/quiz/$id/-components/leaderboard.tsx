import { Link } from '@tanstack/react-router'
import { Crown, Medal, Trophy } from 'lucide-react'

interface Player {
  rank: number
  name: string
  score: string
  avatar: string
}

interface LeaderboardProps {
  players: Player[]
  quizId: string
}

export function Leaderboard({ players, quizId }: LeaderboardProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Trophy className="text-amber-500" size={20} />
            Leaderboard
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Top performers in this quiz</p>
        </div>
        <Link
          to="/app/quiz/$id"
          params={{ id: quizId }}
          className="text-primary hover:text-primary/80 text-sm font-medium"
        >
          View all
        </Link>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-12 px-4 py-3 border-b border-border text-xs text-muted-foreground font-medium">
          <div className="col-span-2">Rank</div>
          <div className="col-span-7">Player</div>
          <div className="col-span-3 text-right">Score</div>
        </div>
        
        <div className="divide-y divide-border">
          {players.map((player) => (
            <div key={player.rank} className="grid grid-cols-12 px-4 py-3 hover:bg-muted/50 transition-colors">
              <div className="col-span-2 flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  player.rank === 1 ? 'bg-amber-500/10 text-amber-500' :
                  player.rank === 2 ? 'bg-slate-400/10 text-slate-400' :
                  player.rank === 3 ? 'bg-amber-700/10 text-amber-700' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {player.rank === 1 && <Crown size={14} />}
                  {player.rank === 2 && <Medal size={14} />}
                  {player.rank === 3 && <Medal size={14} />}
                  {player.rank > 3 && player.rank}
                </div>
              </div>
              <div className="col-span-7 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-sm font-semibold">{player.avatar}</span>
                </div>
                <span className="font-medium">{player.name}</span>
              </div>
              <div className="col-span-3 text-right">
                <span className={`font-semibold ${
                  parseInt(player.score) >= 90 ? 'text-green-500' :
                  parseInt(player.score) >= 80 ? 'text-amber-500' :
                  'text-rose-500'
                }`}>
                  {player.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
