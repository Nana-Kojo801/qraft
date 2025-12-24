import { Calendar, Check, Edit2, LogOut, Upload, X } from 'lucide-react'

interface User {
  name: string
  username: string
  joined: string
  stats: {
    quizzesCreated: number
    quizzesTaken: number
    averageScore: string
    totalLikes: number
  }
}

interface ProfileHeaderProps {
  user: User
  uploadingAvatar: boolean
  editingUsername: boolean
  newUsername: string
  handleAvatarUpload: () => void
  setEditingUsername: (editing: boolean) => void
  setNewUsername: (username: string) => void
  handleSaveUsername: () => void
}

export function ProfileHeader({
  user,
  uploadingAvatar,
  editingUsername,
  newUsername,
  handleAvatarUpload,
  setEditingUsername,
  setNewUsername,
  handleSaveUsername,
}: ProfileHeaderProps) {
  return (
    <div className="border-b border-border">
      <div className="px-6 md:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            {/* User Info */}
            <div className="flex items-start gap-4">
              <div className="relative group">
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                    uploadingAvatar ? 'bg-primary/20' : 'bg-primary/10'
                  }`}
                >
                  {uploadingAvatar ? (
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent mb-1"></div>
                      <span className="text-xs text-primary">Uploading...</span>
                    </div>
                  ) : (
                    <span className="text-primary text-2xl md:text-3xl font-bold">
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleAvatarUpload}
                  disabled={uploadingAvatar}
                  className="absolute -bottom-1 -right-1 p-1.5 bg-primary text-primary-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                >
                  <Upload size={14} />
                </button>
              </div>

              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  {user.name}
                </h1>

                <div className="flex items-center gap-2 mb-4">
                  {editingUsername ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="px-3 py-1.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        placeholder="Username"
                        autoFocus
                      />
                      <button
                        onClick={handleSaveUsername}
                        className="p-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => {
                          setEditingUsername(false)
                          setNewUsername(user.username)
                        }}
                        className="p-1.5 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-muted-foreground">
                        @{user.username}
                      </span>
                      <button
                        onClick={() => setEditingUsername(true)}
                        className="p-1 text-muted-foreground hover:text-foreground"
                      >
                        <Edit2 size={14} />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    Joined {user.joined}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div>
              <button className="px-4 py-2 border border-input rounded-xl hover:bg-rose-500/10 text-rose-500 transition-colors flex items-center gap-2">
                <LogOut size={16} />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
