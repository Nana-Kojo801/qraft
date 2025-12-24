import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { 
  CheckCircle2,
  XCircle,
  BarChart3,
  Home,
  BookOpen,
  Crown,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

export const Route = createFileRoute('/app/quiz/$id/play/result/')({
  component: QuizResultPage,
})

function QuizResultPage() {
  const { id } = Route.useParams()
  const [expandedQuestions, setExpandedQuestions] = useState<number[]>([])
  
  // Mock quiz results data
  const quiz = {
    title: 'JavaScript Fundamentals Mastery',
    totalQuestions: 15,
    dateCompleted: 'Today at 2:30 PM'
  }

  const results = {
    score: '85%',
    correctAnswers: 13,
    incorrectAnswers: 2,
    accuracy: '87%',
    leaderboardPosition: '#42'
  }

  const questions = [
    {
      id: 1,
      question: 'What does the "const" keyword in JavaScript signify?',
      userAnswer: 'A variable with constant value that cannot be changed',
      correctAnswer: 'A variable that cannot be reassigned',
      isCorrect: false,
      options: [
        'A variable that cannot be reassigned',
        'A variable with constant value that cannot be changed',
        'A variable that is only accessible within its block',
        'A variable that is hoisted to the top of its scope'
      ],
      explanation: 'The "const" keyword creates a block-scoped variable that cannot be reassigned, but its properties can be modified if it\'s an object.'
    },
    {
      id: 2,
      question: 'Which method is used to add elements to the end of an array?',
      userAnswer: 'push()',
      correctAnswer: 'push()',
      isCorrect: true,
      options: [
        'push()',
        'pop()',
        'shift()',
        'unshift()'
      ],
      explanation: 'The push() method adds one or more elements to the end of an array and returns the new length of the array.'
    },
    {
      id: 3,
      question: 'What is the output of: console.log(typeof null)?',
      userAnswer: '"object"',
      correctAnswer: '"object"',
      isCorrect: true,
      options: [
        '"null"',
        '"object"',
        '"undefined"',
        '"boolean"'
      ],
      explanation: 'This is a known quirk in JavaScript - typeof null returns "object" due to historical reasons in the language implementation.'
    },
    {
      id: 4,
      question: 'Which of these is a JavaScript framework?',
      userAnswer: 'Django',
      correctAnswer: 'React',
      isCorrect: false,
      options: [
        'Django',
        'Laravel',
        'React',
        'Spring'
      ],
      explanation: 'React is a JavaScript library for building user interfaces, often referred to as a framework in the ecosystem.'
    },
    {
      id: 5,
      question: 'What does "IIFE" stand for in JavaScript?',
      userAnswer: 'Immediately Invoked Function Expression',
      correctAnswer: 'Immediately Invoked Function Expression',
      isCorrect: true,
      options: [
        'Immediately Invoked Function Expression',
        'Inline Invoked Function Expression',
        'Immediately Initialized Function Expression',
        'Inline Initialized Function Expression'
      ],
      explanation: 'An IIFE is a JavaScript function that runs as soon as it is defined, creating a private scope.'
    },
    {
      id: 6,
      question: 'What is the purpose of the "use strict" directive?',
      userAnswer: 'Enables strict mode',
      correctAnswer: 'Enables strict mode',
      isCorrect: true,
      options: [
        'Enables strict mode',
        'Disables type coercion',
        'Enables ES6 features',
        'Improves performance'
      ],
      explanation: 'The "use strict" directive enables strict mode, which catches common coding errors and prevents the use of certain unsafe features.'
    },
    {
      id: 7,
      question: 'Which operator returns the data type of a variable?',
      userAnswer: 'typeof',
      correctAnswer: 'typeof',
      isCorrect: true,
      options: [
        'typeof',
        'instanceof',
        'type',
        'instance'
      ],
      explanation: 'The typeof operator returns a string indicating the type of the unevaluated operand.'
    },
    {
      id: 8,
      question: 'What does NaN stand for?',
      userAnswer: 'Not a Number',
      correctAnswer: 'Not a Number',
      isCorrect: true,
      options: [
        'Not a Number',
        'Null and None',
        'No assigned Number',
        'Negative Number'
      ],
      explanation: 'NaN stands for "Not a Number" and represents a value that is not a legal number.'
    },
    {
      id: 9,
      question: 'Which method removes the last element from an array?',
      userAnswer: 'pop()',
      correctAnswer: 'pop()',
      isCorrect: true,
      options: [
        'pop()',
        'push()',
        'shift()',
        'slice()'
      ],
      explanation: 'The pop() method removes the last element from an array and returns that element.'
    },
    {
      id: 10,
      question: 'What is the result of: 3 + 2 + "7"?',
      userAnswer: '"57"',
      correctAnswer: '"57"',
      isCorrect: true,
      options: [
        '"57"',
        '12',
        '"12"',
        '57'
      ],
      explanation: 'JavaScript evaluates from left to right: 3 + 2 = 5, then 5 + "7" = "57" (string concatenation).'
    },
    {
      id: 11,
      question: 'Which keyword is used to declare a variable in JavaScript?',
      userAnswer: 'let',
      correctAnswer: 'All of the above',
      isCorrect: false,
      options: [
        'var',
        'let',
        'const',
        'All of the above'
      ],
      explanation: 'JavaScript has three keywords for variable declaration: var, let, and const.'
    },
    {
      id: 12,
      question: 'What does the "this" keyword refer to in a method?',
      userAnswer: 'The object itself',
      correctAnswer: 'The object itself',
      isCorrect: true,
      options: [
        'The object itself',
        'The parent object',
        'The window object',
        'The calling function'
      ],
      explanation: 'In an object method, "this" refers to the object that the method belongs to.'
    },
    {
      id: 13,
      question: 'Which method converts a string to an integer?',
      userAnswer: 'parseInt()',
      correctAnswer: 'parseInt()',
      isCorrect: true,
      options: [
        'parseInt()',
        'toInteger()',
        'convertToInt()',
        'stringToInt()'
      ],
      explanation: 'parseInt() parses a string argument and returns an integer.'
    },
    {
      id: 14,
      question: 'What is the purpose of the "return" statement?',
      userAnswer: 'To return a value from a function',
      correctAnswer: 'To return a value from a function',
      isCorrect: true,
      options: [
        'To return a value from a function',
        'To stop function execution',
        'To exit a loop',
        'To break a switch statement'
      ],
      explanation: 'The return statement stops function execution and specifies a value to be returned to the function caller.'
    },
    {
      id: 15,
      question: 'Which operator is used for strict equality comparison?',
      userAnswer: '===',
      correctAnswer: '===',
      isCorrect: true,
      options: [
        '===',
        '==',
        '=',
        '!=='
      ],
      explanation: 'The === operator checks both value and type equality, while == performs type coercion.'
    }
  ]

  const toggleQuestion = (questionId: number) => {
    setExpandedQuestions(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link
                to="/app/feed"
                className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
              >
                <Home size={18} />
              </Link>
              <div>
                <h1 className="text-base font-semibold">Results</h1>
                <p className="text-xs text-muted-foreground line-clamp-1">{quiz.title}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="px-4 py-4">
        {/* Main Result Card - Mobile First */}
        <div className="bg-card rounded-xl border border-border p-4 mb-4">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <BookOpen size={14} className="text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">{quiz.dateCompleted}</span>
            </div>
            
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-primary mb-1">{results.score}</div>
              <div className="text-xs text-muted-foreground">Final Score</div>
            </div>
            
            <h2 className="text-lg font-semibold text-center mb-4 line-clamp-2">{quiz.title}</h2>
          </div>

          {/* Stats Grid - Mobile Optimized */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-green-500 mb-0.5">{results.correctAnswers}</div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-rose-500 mb-0.5">{results.incorrectAnswers}</div>
              <div className="text-xs text-muted-foreground">Incorrect</div>
            </div>
            
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-amber-500 mb-0.5">{results.accuracy}</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
            </div>
            
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-blue-500 mb-0.5">{results.leaderboardPosition}</div>
              <div className="text-xs text-muted-foreground">Leaderboard</div>
            </div>
          </div>

          {/* Question Count */}
          <div className="text-center text-sm text-muted-foreground">
            {quiz.totalQuestions} questions completed
          </div>
        </div>

        {/* Question Review Section */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <BarChart3 size={14} className="text-primary" />
            </div>
            <h3 className="text-base font-semibold">Question Review</h3>
          </div>

          <div className="space-y-3">
            {questions.map((q) => {
              const isExpanded = expandedQuestions.includes(q.id)
              
              return (
                <div key={q.id} className="border border-border rounded-lg overflow-hidden">
                  {/* Question Header - Mobile Optimized */}
                  <div 
                    className="p-3 cursor-pointer hover:bg-muted/50 transition-colors active:bg-muted"
                    onClick={() => toggleQuestion(q.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded flex items-center justify-center ${
                          q.isCorrect ? 'bg-green-500/10' : 'bg-rose-500/10'
                        }`}>
                          {q.isCorrect ? (
                            <CheckCircle2 size={12} className="text-green-500" />
                          ) : (
                            <XCircle size={12} className="text-rose-500" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium truncate">Q{q.id}: {q.question}</div>
                          <div className={`text-xs font-medium ${
                            q.isCorrect ? 'text-green-500' : 'text-rose-500'
                          }`}>
                            {q.isCorrect ? 'Correct' : 'Incorrect'}
                          </div>
                        </div>
                      </div>
                      
                      <div className="pl-2">
                        {isExpanded ? (
                          <ChevronUp size={16} className="text-muted-foreground" />
                        ) : (
                          <ChevronDown size={16} className="text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Question Details - Collapsible */}
                  {isExpanded && (
                    <div className="p-3 border-t border-border bg-background">
                      {/* Question Text */}
                      <div className="mb-3">
                        <div className="text-xs text-muted-foreground mb-1">Question</div>
                        <div className="text-sm font-medium">{q.question}</div>
                      </div>

                      {/* Options List - Mobile Optimized */}
                      <div className="mb-3">
                        <div className="text-xs text-muted-foreground mb-1">Options</div>
                        <div className="space-y-1.5">
                          {q.options.map((option, index) => {
                            const isUserAnswer = option === q.userAnswer
                            const isCorrectAnswer = option === q.correctAnswer
                            
                            return (
                              <div 
                                key={index}
                                className={`p-2 rounded ${
                                  isCorrectAnswer
                                    ? 'bg-green-500/10 border border-green-500/20'
                                    : isUserAnswer && !isCorrectAnswer
                                    ? 'bg-rose-500/10 border border-rose-500/20'
                                    : 'bg-muted/50'
                                }`}
                              >
                                <div className="flex items-start gap-2">
                                  <div className={`w-5 h-5 rounded flex items-center justify-center text-xs font-medium mt-0.5 ${
                                    isCorrectAnswer
                                      ? 'bg-green-500 text-white'
                                      : isUserAnswer && !isCorrectAnswer
                                      ? 'bg-rose-500 text-white'
                                      : 'bg-muted text-muted-foreground'
                                  }`}>
                                    {String.fromCharCode(65 + index)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className={`text-xs font-medium ${
                                      isCorrectAnswer ? 'text-green-500' :
                                      isUserAnswer && !isCorrectAnswer ? 'text-rose-500' :
                                      'text-foreground'
                                    }`}>
                                      {option}
                                    </div>
                                    <div className="mt-0.5">
                                      {isCorrectAnswer && (
                                        <div className="text-xs text-green-500">Correct Answer</div>
                                      )}
                                      {isUserAnswer && !isCorrectAnswer && (
                                        <div className="text-xs text-rose-500">Your Answer</div>
                                      )}
                                      {isUserAnswer && isCorrectAnswer && (
                                        <div className="text-xs text-green-500">Your Correct Answer</div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Explanation - Mobile Optimized */}
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Explanation</div>
                        <div className="p-2 bg-primary/5 rounded">
                          <div className="text-xs text-foreground">{q.explanation}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Leaderboard Position - Mobile Optimized */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-500/10 rounded-lg">
                  <Crown size={14} className="text-blue-500" />
                </div>
                <div>
                  <div className="text-sm font-medium">Leaderboard</div>
                  <div className="text-xs text-muted-foreground">Your position</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-blue-500">{results.leaderboardPosition}</div>
                <div className="text-xs text-muted-foreground">Global rank</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Buttons for Mobile */}
        <div className="sticky bottom-0 left-0 right-0 bg-card border-t border-border p-4 mt-4 -mx-4">
          <div className="flex gap-3">
            <Link
              to={`/app/quiz/${id}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              <span>View Full Leaderboard</span>
            </Link>
            <Link
              to="/app/feed"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-input text-sm font-medium rounded-lg hover:bg-muted transition-colors"
            >
              <Home size={14} />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}