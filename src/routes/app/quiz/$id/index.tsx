import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { QuizHeader } from './-components/quiz-header'
import { QuizStats } from './-components/quiz-stats'
import { Leaderboard } from './-components/leaderboard'
import { CommentsSection } from './-components/comments-section'

export const Route = createFileRoute('/app/quiz/$id/')({
  component: QuizDetailPage,
})

function QuizDetailPage() {
  const [liked, setLiked] = useState(false)
  const [comment, setComment] = useState('')
  const { id } = Route.useParams()
  
  // Mock quiz data
  const quiz = {
    id: 1,
    title: 'JavaScript Fundamentals Mastery',
    description: 'Test your knowledge of JavaScript basics, ES6+ features, and common programming patterns. Perfect for developers looking to refresh their skills.',
    author: {
      name: 'Alex Johnson',
      avatar: 'AJ'
    },
    questions: 15,
    participants: 1250,
    likes: 245,
    comments: 42,
    plays: 1250,
    avgScore: '78%',
    created: '2 days ago',
    category: 'Programming'
  }

  // Leaderboard data
  const leaderboard = [
    { rank: 1, name: 'Sarah Chen', score: '95%', avatar: 'SC' },
    { rank: 2, name: 'Mike Rodriguez', score: '92%', avatar: 'MR' },
    { rank: 3, name: 'Priya Patel', score: '89%', avatar: 'PP' },
    { rank: 4, name: 'John Smith', score: '87%', avatar: 'JS' },
    { rank: 5, name: 'Emma Wilson', score: '84%', avatar: 'EW' },
    { rank: 6, name: 'David Kim', score: '82%', avatar: 'DK' },
    { rank: 7, name: 'Lisa Brown', score: '80%', avatar: 'LB' },
    { rank: 8, name: 'Tom Harris', score: '78%', avatar: 'TH' }
  ]

  const comments = [
    {
      id: 1,
      user: 'Sarah Chen',
      avatar: 'SC',
      text: 'Great quiz! Helped me refresh my JS knowledge. The questions were well-structured.',
      time: '2 hours ago',
      likes: 12,
      isLiked: false
    },
    {
      id: 2,
      user: 'Mike Rodriguez',
      avatar: 'MR',
      text: 'Some questions were challenging but fair. Learned a lot about ES6 features!',
      time: '1 day ago',
      likes: 8,
      isLiked: true
    },
    {
      id: 3,
      user: 'Priya Patel',
      avatar: 'PP',
      text: 'Perfect for interview preparation. The explanations were very helpful.',
      time: '3 days ago',
      likes: 15,
      isLiked: false
    }
  ]

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      {/* Back Navigation */}
      <div className="border-b border-border">
        <div className="px-6 py-4">
          <Link
            to="/app"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to feed
          </Link>
        </div>
      </div>

      <main className="px-6 md:px-8 py-6">
        <QuizHeader quiz={quiz} liked={liked} setLiked={setLiked} />
        
        <QuizStats stats={quiz} />

        <Leaderboard players={leaderboard} quizId={id} />

        <CommentsSection 
          comments={comments} 
          commentCount={quiz.comments} 
          commentText={comment} 
          setCommentText={setComment} 
        />
      </main>
    </div>
  )
}