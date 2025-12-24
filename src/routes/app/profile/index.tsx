import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// Components
import { ProfileHeader } from './-components/profile-header'
import { StatsGrid } from './-components/stats-grid'
import { QuizzesTab } from './-components/quizzes-tab'
import { RecentActivityTab } from './-components/recent-activity-tab'

export const Route = createFileRoute('/app/profile/')({
  component: ProfilePage,
})

function ProfilePage() {
  const [activeTab, setActiveTab] = useState('quizzes')
  const [editingUsername, setEditingUsername] = useState(false)
  const [newUsername, setNewUsername] = useState('johndoe')
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  
  // Mock user data
  const user = {
    name: 'John Doe',
    username: 'johndoe',
    joined: 'January 2024',
    stats: {
      quizzesCreated: 8,
      quizzesTaken: 42,
      averageScore: '85%',
      totalLikes: 245
    }
  }

  // Mock quizzes created by user
  const createdQuizzes = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      questions: 15,
      plays: 1250,
      likes: 189,
      created: '2 days ago'
    },
    {
      id: 2,
      title: 'Modern Web Development',
      questions: 20,
      plays: 890,
      likes: 156,
      created: '1 week ago'
    },
    {
      id: 3,
      title: 'React & TypeScript Basics',
      questions: 10,
      plays: 2100,
      likes: 312,
      created: '2 weeks ago'
    },
    {
      id: 4,
      title: 'UI/UX Principles',
      questions: 18,
      plays: 745,
      likes: 98,
      created: '3 weeks ago'
    }
  ]

  // Mock recent quizzes taken by user
  const recentQuizzes = [
    {
      id: 5,
      title: 'Data Structures Mastery',
      score: '92%',
      date: 'Today',
      likes: 45,
      comments: 8
    },
    {
      id: 6,
      title: 'Python Programming',
      score: '88%',
      date: 'Yesterday',
      likes: 32,
      comments: 5
    },
    {
      id: 7,
      title: 'Database Systems',
      score: '95%',
      date: '2 days ago',
      likes: 67,
      comments: 12
    },
    {
      id: 8,
      title: 'Git & Version Control',
      score: '84%',
      date: '3 days ago',
      likes: 28,
      comments: 4
    },
    {
      id: 9,
      title: 'AI & Machine Learning',
      score: '78%',
      date: '5 days ago',
      likes: 89,
      comments: 15
    }
  ]

  const handleSaveUsername = () => {
    if (newUsername.trim()) {
      setEditingUsername(false)
      // In real app, would save to backend
    }
  }

  const handleAvatarUpload = () => {
    setUploadingAvatar(true)
    // Simulate upload
    setTimeout(() => {
      setUploadingAvatar(false)
      // In real app, would upload to backend
    }, 1500)
  }

  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <ProfileHeader 
        user={user}
        uploadingAvatar={uploadingAvatar}
        editingUsername={editingUsername}
        newUsername={newUsername}
        handleAvatarUpload={handleAvatarUpload}
        setEditingUsername={setEditingUsername}
        setNewUsername={setNewUsername}
        handleSaveUsername={handleSaveUsername}
      />

      <main className="px-6 md:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <StatsGrid stats={user.stats} />

          {/* Tabs */}
          <div className="border-b border-border mb-6">
            <div className="flex gap-6">
              <button
                onClick={() => setActiveTab('quizzes')}
                className={`pb-3 px-1 border-b-2 transition-colors ${
                  activeTab === 'quizzes'
                    ? 'border-primary text-primary font-medium'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                My Quizzes
              </button>
              <button
                onClick={() => setActiveTab('recent')}
                className={`pb-3 px-1 border-b-2 transition-colors ${
                  activeTab === 'recent'
                    ? 'border-primary text-primary font-medium'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Recent Quizzes
              </button>
            </div>
          </div>

          {/* Content based on active tab */}
          <div>
            {activeTab === 'quizzes' && (
              <QuizzesTab quizzes={createdQuizzes} />
            )}

            {activeTab === 'recent' && (
              <RecentActivityTab quizzes={recentQuizzes} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}