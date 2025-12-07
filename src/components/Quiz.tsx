import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { cn } from '@/lib/utils'
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react'

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface QuizProps {
  title: string
  questions: QuizQuestion[]
}

export function Quiz({ title, questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const question = questions[currentQuestion]

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    setShowResult(true)
    if (index === question.correctIndex) {
      setCorrectCount(c => c + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setCorrectCount(0)
    setQuizComplete(false)
  }

  if (quizComplete) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-center">{title} - Complete</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-4xl font-bold text-primary">
            {correctCount} / {questions.length}
          </div>
          <p className="text-muted-foreground">
            You answered {correctCount} out of {questions.length} questions correctly this session.
          </p>
          <Button onClick={handleRestart} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          <span className="text-sm text-muted-foreground">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-medium">{question.question}</p>

        <div className="space-y-2">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index
            const isCorrect = index === question.correctIndex
            const showCorrect = showResult && isCorrect
            const showIncorrect = showResult && isSelected && !isCorrect

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={cn(
                  'w-full text-left p-3 rounded-lg border transition-all',
                  'hover:border-primary/50 active:scale-[0.99]',
                  !showResult && 'hover:bg-accent',
                  showCorrect && 'bg-green-500/20 border-green-500',
                  showIncorrect && 'bg-red-500/20 border-red-500',
                  isSelected && !showResult && 'border-primary bg-primary/10'
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium border',
                    showCorrect && 'bg-green-500 text-white border-green-500',
                    showIncorrect && 'bg-red-500 text-white border-red-500'
                  )}>
                    {showCorrect ? <CheckCircle className="h-4 w-4" /> :
                     showIncorrect ? <XCircle className="h-4 w-4" /> :
                     String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            )
          })}
        </div>

        {showResult && (
          <div className={cn(
            'p-4 rounded-lg',
            selectedAnswer === question.correctIndex
              ? 'bg-green-500/10 border border-green-500/30'
              : 'bg-yellow-500/10 border border-yellow-500/30'
          )}>
            <p className="text-sm">
              <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}

        {showResult && (
          <Button onClick={handleNext} className="w-full">
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
