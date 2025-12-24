import { BookOpen } from 'lucide-react'

interface QuizDetailsFormProps {
  title: string
  description: string
  setTitle: (title: string) => void
  setDescription: (desc: string) => void
}

export function QuizDetailsForm({
  title,
  description,
  setTitle,
  setDescription,
}: QuizDetailsFormProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BookOpen size={18} className="text-primary" />
        </div>
        <h2 className="text-lg font-semibold">Quiz Details</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Quiz Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
            placeholder="Enter quiz title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
            rows={3}
            placeholder="Describe what this quiz is about"
          />
        </div>
      </div>
    </div>
  )
}
