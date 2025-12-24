export function WelcomeBanner() {
  return (
    <div className="bg-card rounded-2xl p-6 mb-8 border border-border">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-2">Welcome back, John!</h2>
          <p className="text-muted-foreground">
            Continue learning with these quizzes
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Quizzes played</div>
          <div className="text-2xl font-bold">42</div>
        </div>
      </div>
    </div>
  )
}
