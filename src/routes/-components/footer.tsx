import { Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="px-4 py-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="font-bold text-lg">QuizHub</div>
              <div className="text-xs text-muted-foreground">Knowledge through play</div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            © 2024 QuizHub. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
