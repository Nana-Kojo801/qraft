import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import {
  BookOpen,
  Eye,
  Edit2,
  Users,
  Heart,
  MessageCircle,
  Calendar,
  Clock,
  Filter,
  Search,
  PlusCircle,
  FileText,
  BarChart3,
  Trash2,
  Share2,
  Copy,
  CheckCircle2,
  X,
  Activity,
  TrendingUp,
  Play,
  Award,
} from 'lucide-react'

export const Route = createFileRoute('/app/studio/')({
  component: QuizStudioPage,
})

function QuizStudioPage() {
  const [activeTab, setActiveTab] = useState('published')
  const [searchQuery, setSearchQuery] = useState('')
  const [showActivityPanel, setShowActivityPanel] = useState(false)

  // Mock quizzes data
  const publishedQuizzes = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      status: 'published',
      questions: 15,
      plays: 1250,
      likes: 189,
      comments: 24,
      avgScore: '78%',
      publishedDate: '2 days ago',
      lastPlayed: '2 hours ago',
    },
    {
      id: 2,
      title: 'Modern Web Development',
      status: 'published',
      questions: 20,
      plays: 890,
      likes: 156,
      comments: 18,
      avgScore: '82%',
      publishedDate: '1 week ago',
      lastPlayed: '1 day ago',
    },
    {
      id: 3,
      title: 'React & TypeScript Basics',
      status: 'published',
      questions: 10,
      plays: 2100,
      likes: 312,
      comments: 42,
      avgScore: '85%',
      publishedDate: '2 weeks ago',
      lastPlayed: 'Just now',
    },
  ]

  const draftQuizzes = [
    {
      id: 4,
      title: 'UI/UX Principles',
      status: 'draft',
      questions: 18,
      lastEdited: 'Yesterday',
      progress: 'Complete',
    },
    {
      id: 5,
      title: 'Data Structures',
      status: 'draft',
      questions: 25,
      lastEdited: '3 days ago',
      progress: '5/25 questions',
    },
    {
      id: 6,
      title: 'Python Programming',
      status: 'draft',
      questions: 12,
      lastEdited: '1 week ago',
      progress: 'Outline only',
    },
  ]

  const stats = {
    totalQuizzes: 6,
    totalPlays: 4240,
    totalLikes: 657,
    avgScore: '81%',
  }

  const recentActivity = [
    {
      id: 1,
      type: 'play',
      quiz: 'JavaScript Fundamentals',
      user: 'Sarah Chen',
      time: '2 hours ago',
      icon: Play,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 2,
      type: 'comment',
      quiz: 'Modern Web Development',
      user: 'Mike Rodriguez',
      time: '4 hours ago',
      icon: MessageCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 3,
      type: 'like',
      quiz: 'React & TypeScript Basics',
      user: 'Priya Patel',
      time: '1 day ago',
      icon: Heart,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10',
    },
    {
      id: 4,
      type: 'score',
      quiz: 'JavaScript Fundamentals',
      score: '95%',
      user: 'David Kim',
      time: '2 days ago',
      icon: TrendingUp,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      id: 5,
      type: 'play',
      quiz: 'Modern Web Development',
      user: 'Lisa Brown',
      time: '3 days ago',
      icon: Play,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 6,
      type: 'comment',
      quiz: 'JavaScript Fundamentals',
      user: 'Tom Harris',
      time: '4 days ago',
      icon: MessageCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 7,
      type: 'score',
      quiz: 'React & TypeScript Basics',
      score: '92%',
      user: 'Emma Wilson',
      time: '5 days ago',
      icon: Award,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      id: 8,
      type: 'like',
      quiz: 'Modern Web Development',
      user: 'Alex Johnson',
      time: '1 week ago',
      icon: Heart,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10',
    },
  ]

  const getActivityText = (activity: any) => {
    switch (activity.type) {
      case 'play':
        return `played "${activity.quiz}"`
      case 'comment':
        return `commented on "${activity.quiz}"`
      case 'like':
        return `liked "${activity.quiz}"`
      case 'score':
        return `scored ${activity.score} on "${activity.quiz}"`
      default:
        return ''
    }
  }

  const handleDeleteQuiz = (quizId: number) => {
    if (confirm('Are you sure you want to delete this quiz?')) {
      console.log('Deleting quiz:', quizId)
      alert('Quiz deleted (mock)')
    }
  }

  const handleDuplicateQuiz = (quizId: number) => {
    console.log('Duplicating quiz:', quizId)
    alert('Quiz duplicated (mock)')
  }

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      {/* Header */}
      <div className="border-b border-border">
        <div className="px-6 md:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Quiz Studio</h1>
              <p className="text-muted-foreground mt-1">
                Manage your quizzes and view stats
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowActivityPanel(true)}
                className="px-4 py-2 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Activity size={16} />
                <span className="text-sm font-medium">Recent Activity</span>
              </button>
              <Link
                to="/app/create"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <PlusCircle size={16} />
                <span className="text-sm font-medium">Create New</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="px-6 md:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stats.totalQuizzes}</div>
                  <div className="text-sm text-muted-foreground">
                    Total Quizzes
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {stats.totalPlays.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total Plays
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BarChart3 size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stats.avgScore}</div>
                  <div className="text-sm text-muted-foreground">
                    Avg. Score
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {/* Search and Filter */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search your quizzes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>
              <button className="px-4 py-3 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2">
                <Filter size={16} />
                <span className="text-sm">Filter</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-border mb-6">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab('published')}
                  className={`pb-3 px-1 border-b-2 transition-colors ${
                    activeTab === 'published'
                      ? 'border-primary text-primary font-medium'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    <span>Published ({publishedQuizzes.length})</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('drafts')}
                  className={`pb-3 px-1 border-b-2 transition-colors ${
                    activeTab === 'drafts'
                      ? 'border-primary text-primary font-medium'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText size={16} />
                    <span>Drafts ({draftQuizzes.length})</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Quizzes List */}
            <div className="space-y-6">
              {activeTab === 'published'
                ? publishedQuizzes.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="bg-card rounded-xl border border-border overflow-hidden"
                    >
                      <div className="p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <span className="text-sm font-medium px-3 py-1.5 bg-green-500/10 text-green-500 rounded-full flex items-center gap-1.5">
                                <CheckCircle2 size={14} />
                                Published
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {quiz.publishedDate}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                •
                              </span>
                              <span className="text-sm text-muted-foreground">
                                Last played: {quiz.lastPlayed}
                              </span>
                            </div>

                            <h2 className="text-xl font-semibold text-foreground mb-4">
                              {quiz.title}
                            </h2>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleDuplicateQuiz(quiz.id)}
                              className="p-2 text-muted-foreground hover:text-amber-500 rounded-lg hover:bg-amber-500/10 transition-colors"
                              title="Duplicate"
                            >
                              <Copy size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteQuiz(quiz.id)}
                              className="p-2 text-muted-foreground hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="bg-background rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-primary mb-1">
                              {quiz.questions}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Questions
                            </div>
                          </div>

                          <div className="bg-background rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold mb-1">
                              {quiz.plays.toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Plays
                            </div>
                          </div>

                          <div className="bg-background rounded-lg p-4 text-center">
                            <div
                              className={`text-2xl font-bold mb-1 ${
                                parseInt(quiz.avgScore) >= 80
                                  ? 'text-green-500'
                                  : parseInt(quiz.avgScore) >= 70
                                    ? 'text-amber-500'
                                    : 'text-rose-500'
                              }`}
                            >
                              {quiz.avgScore}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Avg. Score
                            </div>
                          </div>

                          <div className="bg-background rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold mb-1">
                              {quiz.likes}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Likes
                            </div>
                          </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex items-center justify-between pt-6 border-t border-border">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <MessageCircle size={14} />
                              {quiz.comments} comments
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <Link
                              to={`/app/quiz/${quiz.id}`}
                              className="px-4 py-2 border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <Eye size={14} />
                              View
                            </Link>
                            <Link
                              to={`/app/create?edit=${quiz.id}`}
                              className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <Edit2 size={14} />
                              Edit
                            </Link>
                            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 text-sm font-medium">
                              <Share2 size={14} />
                              Share
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                : draftQuizzes.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="bg-card rounded-xl border border-border p-6"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-sm font-medium px-3 py-1.5 bg-amber-500/10 text-amber-500 rounded-full">
                              Draft
                            </span>
                            <span className="text-sm text-muted-foreground">
                              Last edited: {quiz.lastEdited}
                            </span>
                          </div>

                          <h3 className="text-lg font-semibold text-foreground mb-4">
                            {quiz.title}
                          </h3>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <BookOpen size={14} />
                              {quiz.questions} questions planned
                            </span>
                            <span className="text-amber-500 font-medium">
                              {quiz.progress}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/app/create?edit=${quiz.id}`}
                              className="p-2 text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 transition-colors"
                              title="Continue Editing"
                            >
                              <Edit2 size={16} />
                            </Link>
                            <button
                              onClick={() => handleDeleteQuiz(quiz.id)}
                              className="p-2 text-muted-foreground hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
                            Publish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>

            {/* Empty State */}
            {activeTab === 'published' && publishedQuizzes.length === 0 && (
              <div className="bg-card rounded-xl border border-border p-8 text-center">
                <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                  <BookOpen size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  No published quizzes yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Publish your first quiz to see it here
                </p>
                <Link
                  to="/app/create"
                  className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  <PlusCircle size={16} />
                  Create Quiz
                </Link>
              </div>
            )}

            {activeTab === 'drafts' && draftQuizzes.length === 0 && (
              <div className="bg-card rounded-xl border border-border p-8 text-center">
                <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                  <FileText size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No draft quizzes</h3>
                <p className="text-muted-foreground mb-6">
                  Start creating a quiz to save as draft
                </p>
                <Link
                  to="/app/create"
                  className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  <PlusCircle size={16} />
                  Create Quiz
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Activity Panel */}
      {/* Activity Panel */}
      {showActivityPanel && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowActivityPanel(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-96 bg-card border-l border-border animate-in slide-in-from-right duration-200 overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Activity size={18} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Recent Activity</h2>
                    <p className="text-sm text-muted-foreground">
                      Latest interactions with your quizzes
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowActivityPanel(false)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Activity List */}
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div
                      key={activity.id}
                      className="bg-card rounded-xl border border-border p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-lg ${activity.bgColor}`}>
                          <Icon size={18} className={activity.color} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-sm text-foreground">
                              {activity.user}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {activity.time}
                            </span>
                          </div>

                          <div className="mb-2">
                            <span className="text-sm text-foreground">
                              {getActivityText(activity)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="text-sm font-medium text-foreground truncate">
                              {activity.quiz}
                            </div>

                            {activity.type === 'score' && (
                              <div className="text-sm font-bold px-3 py-1 bg-amber-500/10 text-amber-500 rounded-lg">
                                {activity.score}
                              </div>
                            )}

                            {activity.type === 'play' && (
                              <div className="text-xs px-2 py-1 bg-blue-500/10 text-blue-500 rounded">
                                Played
                              </div>
                            )}

                            {activity.type === 'comment' && (
                              <div className="text-xs px-2 py-1 bg-green-500/10 text-green-500 rounded">
                                Commented
                              </div>
                            )}

                            {activity.type === 'like' && (
                              <div className="text-xs px-2 py-1 bg-rose-500/10 text-rose-500 rounded">
                                Liked
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
