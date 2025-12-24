import { Shield, Trophy, Users, Zap } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: 'Quick Creation',
      description: 'Create quizzes in minutes with our intuitive builder'
    },
    {
      icon: Trophy,
      title: 'Compete & Win',
      description: 'Climb leaderboards and earn achievements'
    },
    {
      icon: Users,
      title: 'Share & Play',
      description: 'Invite friends or join public quizzes instantly'
    },
    {
      icon: Shield,
      title: 'Quality Content',
      description: 'Curated quizzes from experts and community'
    }
  ]

  return (
    <div className="px-4 py-16 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-3">Why Choose QuizHub?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Designed for both casual players and quiz enthusiasts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {features.map((feature, index) => (
          <div key={index} className="bg-card p-5 rounded-lg border border-border hover:border-primary/30 transition-colors">
            <div className="inline-flex p-2.5 bg-primary/10 rounded-lg mb-4">
              <feature.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-card/50 rounded-xl border border-border p-6 md:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-3">How It Works</h2>
          <p className="text-muted-foreground">Get started in three simple steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full font-bold text-lg mb-4">
              1
            </div>
            <h3 className="font-semibold text-lg mb-2">Sign Up</h3>
            <p className="text-sm text-muted-foreground">
              Create your free account in seconds
            </p>
          </div>

          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full font-bold text-lg mb-4">
              2
            </div>
            <h3 className="font-semibold text-lg mb-2">Choose Quiz</h3>
            <p className="text-sm text-muted-foreground">
              Browse thousands of quizzes or create your own
            </p>
          </div>

          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full font-bold text-lg mb-4">
              3
            </div>
            <h3 className="font-semibold text-lg mb-2">Play & Compete</h3>
            <p className="text-sm text-muted-foreground">
              Answer questions, earn points, and climb leaderboards
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
