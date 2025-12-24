import { createFileRoute, Outlet } from '@tanstack/react-router'
import { 
  Sparkles, 
  Trophy, 
  Users, 
  Zap
} from 'lucide-react'

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {/* Left Panel - Marketing */}
        <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-primary/5 via-background to-primary/5">
          <div className="flex flex-col p-12 w-full">
            {/* Header */}
            <div className="flex items-center gap-3 mb-16">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">QuizHub</h1>
                <p className="text-sm text-muted-foreground">Knowledge through play</p>
              </div>
            </div>

            {/* Hero Content */}
            <div className="flex-1 flex items-center">
              <div className="max-w-md">
                <h2 className="text-4xl font-bold tracking-tight mb-6">
                  Challenge Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                    Knowledge
                  </span>
                </h2>
                
                <p className="text-lg text-muted-foreground mb-8">
                  Join the world's most engaging quiz platform. Test, learn, and compete with thousands of players.
                </p>

                {/* Key Benefits */}
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Compete & Win</div>
                      <div className="text-sm text-muted-foreground">Climb global leaderboards</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Play Together</div>
                      <div className="text-sm text-muted-foreground">Challenge friends in real-time</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Zap className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Instant Access</div>
                      <div className="text-sm text-muted-foreground">Start playing in seconds</div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-6">
                  <div>
                    <div className="text-2xl font-bold">500K+</div>
                    <div className="text-sm text-muted-foreground">Players</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">10K+</div>
                    <div className="text-sm text-muted-foreground">Quizzes</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm text-muted-foreground">Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Auth Forms Only */}
        <div className="flex-1 lg:w-1/2">
          <Outlet />
        </div>
      </div>
    </div>
  )
}