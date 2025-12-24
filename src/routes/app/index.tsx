import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { 
  ChevronDown
} from 'lucide-react'

// Components
import { DesktopFeedHeader, MobileFeedHeader } from './-components/feed-header'
import { QuizCard } from './-components/quiz-card'
import { WelcomeBanner } from './-components/welcome-banner'

export const Route = createFileRoute('/app/')({
  component: FeedPage,
})

function FeedPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  
  // Mock quiz data
  const quizzes = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      author: 'Alex Johnson',
      difficulty: 'Medium' as const,
      questions: 15,
      likes: 245,
      time: '8 min',
      participants: 1250,
      isNew: true
    },
    {
      id: 2,
      title: 'Modern Web Development',
      author: 'Tech Academy',
      difficulty: 'Hard' as const,
      questions: 20,
      likes: 312,
      time: '12 min',
      participants: 890,
      isNew: false
    },
    {
      id: 3,
      title: 'React & TypeScript Basics',
      author: 'Frontend Masters',
      difficulty: 'Easy' as const,
      questions: 10,
      likes: 189,
      time: '6 min',
      participants: 2100,
      isNew: false
    },
    {
      id: 4,
      title: 'Data Structures Quiz',
      author: 'CS University',
      difficulty: 'Hard' as const,
      questions: 25,
      likes: 156,
      time: '15 min',
      participants: 745,
      isNew: true
    },
    {
      id: 5,
      title: 'UI/UX Principles',
      author: 'Design Studio',
      difficulty: 'Medium' as const,
      questions: 18,
      likes: 278,
      time: '10 min',
      participants: 1680,
      isNew: false
    },
    {
      id: 6,
      title: 'Git & Version Control',
      author: 'DevOps Team',
      difficulty: 'Easy' as const,
      questions: 12,
      likes: 134,
      time: '7 min',
      participants: 920,
      isNew: false
    },
    {
      id: 7,
      title: 'Python Programming',
      author: 'Code Academy',
      difficulty: 'Medium' as const,
      questions: 16,
      likes: 421,
      time: '9 min',
      participants: 1850,
      isNew: false
    },
    {
      id: 8,
      title: 'Database Systems',
      author: 'Data Engineers',
      difficulty: 'Hard' as const,
      questions: 22,
      likes: 298,
      time: '14 min',
      participants: 620,
      isNew: true
    }
  ]

  const displayedQuizzes = showAll ? quizzes : quizzes.slice(0, 4)

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <DesktopFeedHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <MobileFeedHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="px-6 md:px-8 py-6">
        <WelcomeBanner />

        {/* Recent Quizzes */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Recent Quizzes</h2>
              <p className="text-sm text-muted-foreground mt-1">Latest from the community</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {displayedQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} {...quiz} />
            ))}
          </div>
        </div>

        {/* Load More Button */}
        {!showAll && quizzes.length > 4 && (
          <div className="text-center mt-8">
            <button 
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-3 border border-input rounded-xl hover:bg-muted transition-colors text-sm font-medium"
            >
              Load More Quizzes
              <ChevronDown size={16} />
            </button>
          </div>
        )}

        {/* Show Less Button */}
        {showAll && (
          <div className="text-center mt-8">
            <button 
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 px-6 py-3 border border-input rounded-xl hover:bg-muted transition-colors text-sm font-medium"
            >
              Show Less
              <ChevronDown size={16} className="rotate-180" />
            </button>
          </div>
        )}
      </main>
    </div>
  )
}