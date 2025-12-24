import { Heart, MoreVertical, Send } from 'lucide-react'

interface Comment {
  id: number
  user: string
  avatar: string
  text: string
  time: string
  likes: number
  isLiked: boolean
}

interface CommentsSectionProps {
  comments: Comment[]
  commentCount: number
  commentText: string
  setCommentText: (text: string) => void
}

export function CommentsSection({ comments, commentCount, commentText, setCommentText }: CommentsSectionProps) {
  return (
    <div className="border-t border-border pt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Comments</h2>
          <p className="text-sm text-muted-foreground mt-1">{commentCount} comments</p>
        </div>
      </div>

      {/* Comment Input */}
      <div className="mb-8">
        <div className="flex gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
            <span className="text-primary font-semibold">JD</span>
          </div>
          <div className="flex-1">
            <div className="relative">
              <textarea
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none pr-12"
                rows={3}
              />
              <button
                disabled={!commentText.trim()}
                className={`absolute right-3 bottom-3 p-2 rounded-lg transition-colors ${
                  commentText.trim() 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-primary font-semibold">{comment.avatar}</span>
            </div>
            <div className="flex-1">
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-medium">{comment.user}</div>
                    <div className="text-xs text-muted-foreground">{comment.time}</div>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical size={16} />
                  </button>
                </div>
                <p className="text-foreground mb-3">{comment.text}</p>
                <div className="flex items-center gap-4">
                  <button 
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      comment.isLiked 
                        ? 'text-rose-500' 
                        : 'text-muted-foreground hover:text-rose-500'
                    }`}
                  >
                    <Heart size={14} className={comment.isLiked ? 'fill-rose-500' : ''} />
                    <span>{comment.likes}</span>
                  </button>
                  <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
