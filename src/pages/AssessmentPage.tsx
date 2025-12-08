import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { BookOpen, CheckCircle, XCircle, RotateCcw, Play, Trophy } from 'lucide-react'

interface Question {
  id: string
  category: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

const allQuestions: Question[] = [
  // ILD Questions
  {
    id: 'ild1',
    category: 'ILD',
    question: 'Which ILD pattern shows "patchwork" fibrosis with honeycombing and fibroblastic foci?',
    options: ['NSIP', 'UIP', 'Organizing Pneumonia', 'DAD'],
    correctIndex: 1,
    explanation: 'UIP (Usual Interstitial Pneumonia) is characterized by patchwork fibrosis alternating with normal lung, honeycombing, and fibroblastic foci at the leading edge of fibrosis.'
  },
  {
    id: 'ild2',
    category: 'ILD',
    question: 'What is the characteristic finding in Organizing Pneumonia (OP)?',
    options: ['Honeycombing', 'Hyaline membranes', 'Polypoid plugs (Masson bodies)', 'Stellate nodules'],
    correctIndex: 2,
    explanation: 'OP shows polypoid plugs of granulation tissue (Masson bodies) within alveolar ducts and alveoli.'
  },
  // Adenocarcinoma Questions
  {
    id: 'adeno1',
    category: 'Adenocarcinoma',
    question: 'Which adenocarcinoma pattern grows along pre-existing alveolar septa without invasion?',
    options: ['Acinar', 'Solid', 'Lepidic', 'Micropapillary'],
    correctIndex: 2,
    explanation: 'Lepidic pattern shows growth along alveolar walls without stromal, vascular, or pleural invasion.'
  },
  {
    id: 'adeno2',
    category: 'Adenocarcinoma',
    question: 'Which adenocarcinoma pattern is associated with the worst prognosis?',
    options: ['Lepidic', 'Acinar', 'Micropapillary', 'Papillary'],
    correctIndex: 2,
    explanation: 'Micropapillary pattern (and solid pattern) are associated with worse prognosis.'
  },
  // Squamous Questions
  {
    id: 'scc1',
    category: 'Squamous',
    question: 'Which IHC marker is most specific for squamous differentiation?',
    options: ['CK7', 'TTF-1', 'p40', 'Napsin A'],
    correctIndex: 2,
    explanation: 'p40 (ΔNp63) is highly specific for squamous differentiation.'
  },
  {
    id: 'scc2',
    category: 'Squamous',
    question: 'Keratin pearls are pathognomonic for which pattern?',
    options: ['Well-differentiated SCC', 'Adenocarcinoma', 'Small cell carcinoma', 'Mesothelioma'],
    correctIndex: 0,
    explanation: 'Keratin pearls (whorled keratinization) are classic for well-differentiated squamous cell carcinoma.'
  },
  // Neuroendocrine Questions
  {
    id: 'ne1',
    category: 'Neuroendocrine',
    question: 'Which feature distinguishes typical from atypical carcinoid?',
    options: ['Size', 'Mitotic rate and necrosis', 'IHC profile', 'Location'],
    correctIndex: 1,
    explanation: 'Typical carcinoid: <2 mitoses/2mm², no necrosis. Atypical carcinoid: 2-10 mitoses/2mm² OR necrosis.'
  },
  {
    id: 'ne2',
    category: 'Neuroendocrine',
    question: 'Nuclear molding and crush artifact are characteristic of:',
    options: ['Typical carcinoid', 'Atypical carcinoid', 'Small cell carcinoma', 'Large cell NE carcinoma'],
    correctIndex: 2,
    explanation: 'Small cell carcinoma shows nuclear molding and crush artifact.'
  },
  // Pleura Questions
  {
    id: 'pleura1',
    category: 'Pleura',
    question: 'BAP1 loss in pleural mesothelial proliferation indicates:',
    options: ['Reactive mesothelial hyperplasia', 'Mesothelioma', 'Metastatic carcinoma', 'Solitary fibrous tumor'],
    correctIndex: 1,
    explanation: 'BAP1 loss (by IHC) is highly specific for mesothelioma.'
  },
  {
    id: 'pleura2',
    category: 'Pleura',
    question: 'Which mesothelioma subtype has the worst prognosis?',
    options: ['Epithelioid', 'Biphasic', 'Sarcomatoid', 'Well-differentiated papillary'],
    correctIndex: 2,
    explanation: 'Sarcomatoid mesothelioma has the worst prognosis.'
  },
  // Mediastinum Questions
  {
    id: 'med1',
    category: 'Mediastinum',
    question: 'Which thymoma type has the best prognosis?',
    options: ['Type A', 'Type B1', 'Type B2', 'Type B3'],
    correctIndex: 0,
    explanation: 'Type A thymoma (spindle/medullary) has the best prognosis.'
  },
  {
    id: 'med2',
    category: 'Mediastinum',
    question: 'Schiller-Duval bodies are characteristic of:',
    options: ['Seminoma', 'Yolk sac tumor', 'Choriocarcinoma', 'Teratoma'],
    correctIndex: 1,
    explanation: 'Schiller-Duval bodies are pathognomonic for yolk sac tumor.'
  },
  // IHC Questions
  {
    id: 'ihc1',
    category: 'IHC',
    question: 'A lung tumor is TTF-1+, Napsin A+, p40-. The diagnosis is:',
    options: ['Squamous cell carcinoma', 'Adenocarcinoma', 'Large cell carcinoma', 'Small cell carcinoma'],
    correctIndex: 1,
    explanation: 'TTF-1+/Napsin A+ with p40- confirms adenocarcinoma.'
  },
  {
    id: 'ihc2',
    category: 'IHC',
    question: 'Which IHC marker is most sensitive for neuroendocrine differentiation?',
    options: ['Chromogranin A', 'Synaptophysin', 'CD56', 'INSM1'],
    correctIndex: 3,
    explanation: 'INSM1 is highly sensitive and specific for NE differentiation.'
  },
]

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function AssessmentPage() {
  const [mode, setMode] = useState<'select' | 'quiz' | 'results'>('select')
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set())

  const categories = [...new Set(allQuestions.map(q => q.category))]

  const startQuiz = (category?: string) => {
    const filtered = category
      ? allQuestions.filter(q => q.category === category)
      : allQuestions
    setQuestions(shuffleArray(filtered).slice(0, Math.min(10, filtered.length)))
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setCorrectCount(0)
    setAnsweredQuestions(new Set())
    setMode('quiz')
  }

  const handleAnswer = (index: number) => {
    if (showExplanation) return
    setSelectedAnswer(index)
    setShowExplanation(true)
    if (index === questions[currentIndex].correctIndex) {
      setCorrectCount(c => c + 1)
    }
    setAnsweredQuestions(prev => new Set(prev).add(questions[currentIndex].id))
  }

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setMode('results')
    }
  }

  const resetQuiz = () => {
    setMode('select')
    setQuestions([])
    setCurrentIndex(0)
    setCorrectCount(0)
  }

  if (mode === 'results') {
    const percentage = Math.round((correctCount / questions.length) * 100)
    return (
      <Layout title="Assessment Results" showBack>
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Trophy className="h-10 w-10 text-primary" />
          </div>

          <div>
            <h2 className="text-2xl font-bold">Session Complete</h2>
            <p className="text-muted-foreground mt-2">
              You answered {correctCount} out of {questions.length} questions correctly this session.
            </p>
          </div>

          <div className="text-5xl font-bold text-primary">
            {percentage}%
          </div>

          <div className={cn(
            'p-4 rounded-xl',
            percentage >= 80 ? 'bg-green-500/10' :
            percentage >= 60 ? 'bg-yellow-500/10' : 'bg-red-500/10'
          )}>
            <p className={cn(
              'font-medium',
              percentage >= 80 ? 'text-green-600 dark:text-green-400' :
              percentage >= 60 ? 'text-yellow-600 dark:text-yellow-400' :
              'text-red-600 dark:text-red-400'
            )}>
              {percentage >= 80 ? 'Excellent work!' :
               percentage >= 60 ? 'Good effort! Keep reviewing.' :
               'Consider reviewing the modules again.'}
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={resetQuiz} className="w-full gap-2">
              <RotateCcw className="h-4 w-4" />
              Start New Assessment
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Scores are not saved. This is a session-only assessment.
          </p>
        </div>
      </Layout>
    )
  }

  if (mode === 'quiz') {
    const question = questions[currentIndex]
    return (
      <Layout title={`Question ${currentIndex + 1}/${questions.length}`} showBack>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{question.category}</Badge>
            <span className="text-sm text-muted-foreground">
              Score: {correctCount}/{answeredQuestions.size}
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg leading-relaxed">
                {question.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correctIndex
                const showCorrect = showExplanation && isCorrect
                const showIncorrect = showExplanation && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showExplanation}
                    className={cn(
                      'w-full text-left p-4 rounded-lg border transition-all',
                      'active:scale-[0.99]',
                      !showExplanation && 'hover:border-primary/50 hover:bg-accent',
                      showCorrect && 'bg-green-500/20 border-green-500',
                      showIncorrect && 'bg-red-500/20 border-red-500',
                      isSelected && !showExplanation && 'border-primary bg-primary/10'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border flex-shrink-0',
                        showCorrect && 'bg-green-500 text-white border-green-500',
                        showIncorrect && 'bg-red-500 text-white border-red-500'
                      )}>
                        {showCorrect ? <CheckCircle className="h-5 w-5" /> :
                         showIncorrect ? <XCircle className="h-5 w-5" /> :
                         String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                )
              })}
            </CardContent>
          </Card>

          {showExplanation && (
            <Card className={cn(
              selectedAnswer === question.correctIndex
                ? 'bg-green-500/10 border-green-500/30'
                : 'bg-yellow-500/10 border-yellow-500/30'
            )}>
              <CardContent className="pt-4">
                <strong>Explanation:</strong>
                <p className="mt-1 text-sm">{question.explanation}</p>
              </CardContent>
            </Card>
          )}

          {showExplanation && (
            <Button onClick={nextQuestion} className="w-full" size="lg">
              {currentIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
            </Button>
          )}
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Assessment" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-500" />
              Session Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Test your knowledge with randomized questions from the thoracic pathology curriculum.
              Scores are session-only and not saved.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="font-semibold">Start Assessment</h3>

          <Button
            onClick={() => startQuiz()}
            className="w-full justify-between h-auto p-4"
            variant="outline"
          >
            <div className="text-left">
              <div className="font-semibold">All Topics</div>
              <div className="text-sm text-muted-foreground">
                {allQuestions.length} questions available
              </div>
            </div>
            <Play className="h-5 w-5" />
          </Button>

          <div className="grid gap-2">
            <h4 className="text-sm font-medium text-muted-foreground">By Category</h4>
            {categories.map(category => {
              const count = allQuestions.filter(q => q.category === category).length
              return (
                <Button
                  key={category}
                  onClick={() => startQuiz(category)}
                  variant="ghost"
                  className="w-full justify-between h-auto p-3"
                >
                  <span>{category}</span>
                  <Badge variant="secondary">{count}</Badge>
                </Button>
              )
            })}
          </div>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="pt-4">
            <h4 className="font-semibold mb-2">About Session Assessments</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Questions are randomized each session</li>
              <li>• Scores are displayed at the end of each session</li>
              <li>• No data is stored or tracked</li>
              <li>• For educational purposes only</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
