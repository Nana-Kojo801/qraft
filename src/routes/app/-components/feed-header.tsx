import { Filter, Search } from 'lucide-react'

interface FeedHeaderProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export function DesktopFeedHeader({
  searchQuery,
  setSearchQuery,
}: FeedHeaderProps) {
  return (
    <div className="hidden md:block border-b border-border">
      <div className="px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Quiz Feed</h1>
            <p className="text-muted-foreground mt-1">
              Discover and play quizzes from the community
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={18}
              />
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 w-80 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              />
            </div>
            <button className="px-4 py-3 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2">
              <Filter size={16} />
              <span className="text-sm">Filter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileFeedHeader({
  searchQuery,
  setSearchQuery,
}: FeedHeaderProps) {
  return (
    <div className="md:hidden px-6 py-4 border-b border-border">
      <div>
        <h1 className="text-xl font-bold">Quiz Feed</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Discover and play quizzes
        </p>
      </div>
      <div className="mt-4">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search quizzes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
          />
        </div>
      </div>
    </div>
  )
}
