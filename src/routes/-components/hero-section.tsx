import { Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  const stats = [
    { value: '10K+', label: 'Active Quizzes' },
    { value: '500K+', label: 'Players' },
    { value: '95%', label: 'Satisfaction' },
    { value: '50+', label: 'Categories' }
  ]

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/5" />
      
      <div className="relative px-4 pt-12 pb-16 md:pt-20 md:pb-24 max-w-6xl mx-auto">
        <div className="text-center">
          {/* Logo/Brand */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 rounded-full">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Welcome to QuizHub</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Test Your Knowledge,
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/60">
              Challenge Your Mind
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of players in engaging quizzes across endless categories. 
            Create, compete, and learn in the most interactive quiz platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <Link
              to="/sign-up"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start Playing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-card/50 rounded-lg border border-border">
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
