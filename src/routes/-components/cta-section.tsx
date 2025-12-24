import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <div className="px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-linear-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Challenge Yourself?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the community of curious minds. No sign-up required to start playing!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/sign-up"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start Free Play
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Join 500,000+ players worldwide
          </p>
        </div>
      </div>
    </div>
  )
}
