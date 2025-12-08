import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { FolderOpen, ChevronRight, CheckCircle, XCircle, RotateCcw } from 'lucide-react'

interface SyntheticCase {
  id: string
  title: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  clinicalHistory: string
  morphology: string[]
  ihcResults?: { marker: string; result: string }[]
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  keyPoints: string[]
}

const syntheticCases: SyntheticCase[] = [
  {
    id: 'case1',
    title: 'Peripheral Lung Nodule',
    category: 'Lung Neoplasm',
    difficulty: 'Beginner',
    clinicalHistory: '65-year-old male smoker with a 2cm peripheral lung nodule on CT.',
    morphology: [
      'Glandular architecture with central lumina',
      'Cells with moderate cytoplasm and round nuclei',
      'No keratinization or intercellular bridges',
      'Moderate mitotic activity'
    ],
    ihcResults: [
      { marker: 'TTF-1', result: 'Positive (nuclear)' },
      { marker: 'Napsin A', result: 'Positive (cytoplasmic)' },
      { marker: 'p40', result: 'Negative' },
    ],
    question: 'What is the most likely diagnosis?',
    options: [
      'Squamous cell carcinoma',
      'Adenocarcinoma',
      'Small cell carcinoma',
      'Large cell carcinoma'
    ],
    correctIndex: 1,
    explanation: 'The glandular architecture plus TTF-1/Napsin A positivity with p40 negativity is diagnostic of lung adenocarcinoma. The acinar pattern is the most common pattern.',
    keyPoints: [
      'Gland formation = adenocarcinoma pattern',
      'TTF-1+/Napsin A+ confirms adenocarcinoma',
      'p40- excludes squamous differentiation'
    ]
  },
  {
    id: 'case2',
    title: 'Central Lung Mass',
    category: 'Lung Neoplasm',
    difficulty: 'Beginner',
    clinicalHistory: '70-year-old male heavy smoker with central lung mass and post-obstructive pneumonia.',
    morphology: [
      'Nests and sheets of polygonal cells',
      'Bright eosinophilic cytoplasm',
      'Keratin pearl formation',
      'Intercellular bridges visible focally'
    ],
    ihcResults: [
      { marker: 'p40', result: 'Positive (nuclear)' },
      { marker: 'CK5/6', result: 'Positive' },
      { marker: 'TTF-1', result: 'Negative' },
    ],
    question: 'What is the diagnosis?',
    options: [
      'Adenocarcinoma, solid pattern',
      'Squamous cell carcinoma',
      'Large cell carcinoma',
      'Adenosquamous carcinoma'
    ],
    correctIndex: 1,
    explanation: 'Keratin pearls and intercellular bridges are morphologic hallmarks of squamous differentiation. The p40+/TTF-1- IHC profile confirms squamous cell carcinoma.',
    keyPoints: [
      'Keratin pearls = squamous differentiation',
      'Central location classic for SCC',
      'p40 is most specific squamous marker'
    ]
  },
  {
    id: 'case3',
    title: 'Bronchial Mass',
    category: 'Neuroendocrine',
    difficulty: 'Intermediate',
    clinicalHistory: '45-year-old non-smoker with recurrent pneumonia and endobronchial mass.',
    morphology: [
      'Organoid and trabecular architecture',
      'Uniform round cells with "salt and pepper" chromatin',
      'No necrosis identified',
      'Mitotic count: 1 per 2mm²'
    ],
    ihcResults: [
      { marker: 'Synaptophysin', result: 'Positive' },
      { marker: 'Chromogranin', result: 'Positive' },
      { marker: 'Ki-67', result: '3%' },
    ],
    question: 'What is the best diagnosis?',
    options: [
      'Small cell carcinoma',
      'Typical carcinoid',
      'Atypical carcinoid',
      'Large cell neuroendocrine carcinoma'
    ],
    correctIndex: 1,
    explanation: 'The organoid architecture with NE markers, <2 mitoses/2mm², and no necrosis defines typical carcinoid. The low Ki-67 supports low-grade behavior.',
    keyPoints: [
      'Typical carcinoid: <2 mitoses/2mm², no necrosis',
      'Atypical carcinoid: 2-10 mitoses OR necrosis',
      'Ki-67 <5% supports typical carcinoid'
    ]
  },
  {
    id: 'case4',
    title: 'Pleural Thickening',
    category: 'Pleura',
    difficulty: 'Intermediate',
    clinicalHistory: '68-year-old male with asbestos exposure and diffuse pleural thickening.',
    morphology: [
      'Proliferation of epithelioid cells in tubulopapillary pattern',
      'Cells with moderate eosinophilic cytoplasm',
      'Invasion into adipose tissue',
      'No obvious keratinization'
    ],
    ihcResults: [
      { marker: 'Calretinin', result: 'Positive (nuclear + cytoplasmic)' },
      { marker: 'WT1', result: 'Positive (nuclear)' },
      { marker: 'BAP1', result: 'Lost' },
      { marker: 'TTF-1', result: 'Negative' },
      { marker: 'CEA', result: 'Negative' },
    ],
    question: 'What is the diagnosis?',
    options: [
      'Reactive mesothelial hyperplasia',
      'Metastatic adenocarcinoma',
      'Epithelioid mesothelioma',
      'Desmoplastic mesothelioma'
    ],
    correctIndex: 2,
    explanation: 'The mesothelial marker positivity (calretinin, WT1) with BAP1 loss and carcinoma marker negativity (CEA, TTF-1), plus invasion, supports epithelioid mesothelioma.',
    keyPoints: [
      'BAP1 loss distinguishes neoplastic from reactive',
      '2+ mesothelial markers should be positive',
      '2+ carcinoma markers should be negative',
      'Invasion is required for diagnosis'
    ]
  },
  {
    id: 'case5',
    title: 'Anterior Mediastinal Mass',
    category: 'Mediastinum',
    difficulty: 'Advanced',
    clinicalHistory: '35-year-old female with anterior mediastinal mass and myasthenia gravis.',
    morphology: [
      'Lobulated architecture with fibrous septa',
      'Epithelial cells admixed with abundant lymphocytes',
      'Perivascular spaces present',
      'Lymphocytes appear immature'
    ],
    ihcResults: [
      { marker: 'Cytokeratin (epithelial)', result: 'Positive' },
      { marker: 'TdT (lymphocytes)', result: 'Positive' },
      { marker: 'CD3 (lymphocytes)', result: 'Positive' },
    ],
    question: 'What is the diagnosis?',
    options: [
      'T-lymphoblastic lymphoma',
      'Thymic carcinoma',
      'Thymoma (type B1 or B2)',
      'Hodgkin lymphoma'
    ],
    correctIndex: 2,
    explanation: 'The combination of cytokeratin+ epithelial cells with TdT+/CD3+ immature T-cells in a lobulated pattern is characteristic of thymoma. The lymphocyte-rich appearance with PVS suggests B1 or B2 type.',
    keyPoints: [
      'Thymoma = epithelial neoplasm + immature T-cells',
      'CK+ epithelial cells distinguishes from lymphoma',
      'TdT+ indicates immature T-cells (normal thymic)',
      'Myasthenia gravis associated with thymoma'
    ]
  },
  {
    id: 'case6',
    title: 'Interstitial Lung Disease',
    category: 'ILD',
    difficulty: 'Intermediate',
    clinicalHistory: '72-year-old male with progressive dyspnea. CT shows honeycombing and traction bronchiectasis, worse at bases.',
    morphology: [
      'Patchwork pattern of fibrosis',
      'Dense fibrosis alternating with near-normal lung',
      'Honeycombing with bronchiolar metaplasia',
      'Fibroblastic foci at interface of fibrosis'
    ],
    question: 'What ILD pattern is this?',
    options: [
      'NSIP pattern',
      'UIP pattern',
      'Organizing pneumonia',
      'Hypersensitivity pneumonitis'
    ],
    correctIndex: 1,
    explanation: 'The combination of patchwork fibrosis (spatial heterogeneity), honeycombing, and fibroblastic foci (temporal heterogeneity) defines UIP pattern, the histologic correlate of IPF.',
    keyPoints: [
      'UIP = spatial AND temporal heterogeneity',
      'Honeycombing is characteristic',
      'Fibroblastic foci = active fibrosis at leading edge',
      'NSIP would show uniform fibrosis'
    ]
  }
]

export function CasesPage() {
  const [selectedCase, setSelectedCase] = useState<SyntheticCase | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    setShowResult(true)
  }

  const resetCase = () => {
    setSelectedAnswer(null)
    setShowResult(false)
  }

  const goBack = () => {
    setSelectedCase(null)
    resetCase()
  }

  if (selectedCase) {
    return (
      <Layout title={selectedCase.title} showBack>
        <div className="space-y-6">
          <Button variant="ghost" onClick={goBack} className="mb-4">
            ← Back to Case List
          </Button>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{selectedCase.category}</Badge>
            <Badge variant={
              selectedCase.difficulty === 'Beginner' ? 'success' :
              selectedCase.difficulty === 'Intermediate' ? 'warning' : 'destructive'
            }>
              {selectedCase.difficulty}
            </Badge>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Clinical History</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{selectedCase.clinicalHistory}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Morphologic Findings (Synthetic)</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {selectedCase.morphology.map((finding, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-primary">•</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {selectedCase.ihcResults && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">IHC Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {selectedCase.ihcResults.map((ihc, i) => (
                    <div key={i} className="p-2 rounded bg-muted/50 text-sm">
                      <strong>{ihc.marker}:</strong> {ihc.result}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">{selectedCase.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {selectedCase.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === selectedCase.correctIndex
                const showCorrect = showResult && isCorrect
                const showIncorrect = showResult && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={cn(
                      'w-full text-left p-3 rounded-lg border transition-all',
                      !showResult && 'hover:border-primary/50 hover:bg-accent',
                      showCorrect && 'bg-green-500/20 border-green-500',
                      showIncorrect && 'bg-red-500/20 border-red-500'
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
                      <span>{option}</span>
                    </div>
                  </button>
                )
              })}

              {showResult && (
                <div className="mt-4 space-y-4">
                  <div className={cn(
                    'p-4 rounded-lg',
                    selectedAnswer === selectedCase.correctIndex
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-yellow-500/10 border border-yellow-500/30'
                  )}>
                    <strong>Explanation:</strong>
                    <p className="mt-1 text-sm">{selectedCase.explanation}</p>
                  </div>

                  <Card className="bg-muted/50">
                    <CardHeader>
                      <CardTitle className="text-sm">Key Points</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm">
                        {selectedCase.keyPoints.map((point, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Button onClick={resetCase} className="w-full gap-2">
                    <RotateCcw className="h-4 w-4" />
                    Try Again
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Case Bank" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5 text-rose-500" />
              Synthetic Case Bank
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Practice with synthetic cases covering thoracic pathology scenarios.
              All cases are educational and do not represent real patients.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-3">
          {syntheticCases.map((synthCase) => (
            <button
              key={synthCase.id}
              onClick={() => setSelectedCase(synthCase)}
              className="w-full text-left p-4 rounded-xl border bg-card hover:border-primary/50 transition-all card-hover"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{synthCase.title}</h3>
                    <Badge variant={
                      synthCase.difficulty === 'Beginner' ? 'success' :
                      synthCase.difficulty === 'Intermediate' ? 'warning' : 'destructive'
                    } className="text-xs">
                      {synthCase.difficulty}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{synthCase.category}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </Layout>
  )
}
