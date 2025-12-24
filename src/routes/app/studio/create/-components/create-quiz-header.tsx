import { Link } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle, Eye, Save } from 'lucide-react'

interface CreateQuizHeaderProps {
  onPreview: () => void
  onSaveDraft: () => void
  onPublish: () => void
  isValid: boolean
}

export function CreateQuizHeader({
  onPreview,
  onSaveDraft,
  onPublish,
  isValid,
}: CreateQuizHeaderProps) {
  return (
    <div className="border-b border-border">
      <div className="px-6 md:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Create Quiz</h1>
            <p className="text-muted-foreground mt-1">
              Build your quiz with questions and options
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/app/studio"
              className="px-4 py-2 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span className="text-sm font-medium">Back to Studio</span>
            </Link>
            <button
              onClick={onPreview}
              className="px-4 py-2 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Eye size={16} />
              <span className="text-sm font-medium">Preview</span>
            </button>
            <button
              onClick={onSaveDraft}
              className="px-4 py-2 border border-input rounded-xl hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Save size={16} />
              <span className="text-sm font-medium">Save Draft</span>
            </button>
            <button
              onClick={onPublish}
              disabled={!isValid}
              className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-2 ${
                isValid
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-primary/20 text-primary/50 cursor-not-allowed'
              }`}
            >
              <CheckCircle size={16} />
              <span className="text-sm font-medium">Publish Quiz</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
