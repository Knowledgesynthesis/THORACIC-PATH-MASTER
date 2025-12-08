import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox, IHCTable } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { Layers, AlertTriangle } from 'lucide-react'

const pleuraQuizQuestions = [
  {
    id: 'pleura1',
    question: 'Which IHC panel supports mesothelioma over carcinoma?',
    options: [
      'TTF-1+, Napsin A+, calretinin-',
      'Calretinin+, WT1+, D2-40+, TTF-1-',
      'p40+, CK5/6+, calretinin-',
      'CEA+, MOC31+, BerEP4+'
    ],
    correctIndex: 1,
    explanation: 'Mesothelioma: calretinin+, WT1+ (nuclear), D2-40+, CK5/6+. Carcinoma excluded by negative TTF-1, CEA, MOC31, BerEP4.'
  },
  {
    id: 'pleura2',
    question: 'BAP1 loss in pleural mesothelial proliferation indicates:',
    options: ['Reactive mesothelial hyperplasia', 'Mesothelioma', 'Metastatic carcinoma', 'Solitary fibrous tumor'],
    correctIndex: 1,
    explanation: 'BAP1 loss (by IHC) is highly specific for mesothelioma. Reactive mesothelial cells retain BAP1 expression.'
  },
  {
    id: 'pleura3',
    question: 'Which mesothelioma subtype has the worst prognosis?',
    options: ['Epithelioid', 'Biphasic', 'Sarcomatoid', 'Well-differentiated papillary'],
    correctIndex: 2,
    explanation: 'Sarcomatoid mesothelioma has the worst prognosis. Epithelioid has the best prognosis among the main types.'
  }
]

const mesotheliomaIHC = [
  { marker: 'Calretinin', positive: ['Mesothelioma'], negative: ['Most carcinomas'], notes: 'Nuclear + cytoplasmic' },
  { marker: 'WT1', positive: ['Mesothelioma'], negative: ['Lung carcinoma'], notes: 'Nuclear in mesothelioma' },
  { marker: 'D2-40', positive: ['Mesothelioma'], negative: ['Adenocarcinoma'], notes: 'Podoplanin' },
  { marker: 'CK5/6', positive: ['Mesothelioma', 'Squamous'], negative: ['Adenocarcinoma'], notes: 'Less specific' },
  { marker: 'BAP1', positive: ['Reactive'], negative: ['~60% Mesothelioma'], notes: 'Loss = mesothelioma' },
  { marker: 'MTAP', positive: ['Reactive'], negative: ['~40% Mesothelioma'], notes: 'Loss supports mesothelioma' },
]

const carcinomaExclusionIHC = [
  { marker: 'TTF-1', positive: ['Lung adeno'], negative: ['Mesothelioma'], notes: 'Excludes mesothelioma' },
  { marker: 'CEA', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Polyclonal preferred' },
  { marker: 'MOC31', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'EpCAM' },
  { marker: 'BerEP4', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Sensitive for carcinoma' },
  { marker: 'Claudin-4', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Tight junction protein' },
]

export function PleuraPage() {
  return (
    <Layout title="Pleural Pathology" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-500" />
              Pleural Pathology
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The key challenge in pleural pathology is distinguishing mesothelioma from reactive
              mesothelial proliferation and metastatic carcinoma.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="mesothelioma">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="mesothelioma">Mesothelioma</TabsTrigger>
            <TabsTrigger value="reactive">Reactive vs Neoplastic</TabsTrigger>
            <TabsTrigger value="ihc">IHC Panels</TabsTrigger>
            <TabsTrigger value="metastatic">Metastatic</TabsTrigger>
          </TabsList>

          <TabsContent value="mesothelioma" className="space-y-4 mt-4">
            <ContentSection title="Malignant Mesothelioma" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">Asbestos-Associated</Badge>
                <Badge variant="warning">BAP1/CDKN2A Testing</Badge>
              </div>

              <ConceptCard
                title="Epithelioid Mesothelioma"
                description="Most common subtype (~60%)"
                icon={Layers}
                color="bg-blue-500"
                features={[
                  'Tubulopapillary, solid, or trabecular patterns',
                  'Cuboidal to polygonal cells',
                  'Relatively bland cytology (can mimic reactive)',
                  'Best prognosis of mesothelioma types',
                  'Must distinguish from adenocarcinoma'
                ]}
              />

              <DiagramBox title="Epithelioid Mesothelioma Patterns (Synthetic)" caption="Tubulopapillary architecture">
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="w-24 h-24 flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-1">
                        {Array(4).fill(0).map((_, i) => (
                          <div key={i} className="w-8 h-8 rounded border-2 border-blue-500/60 bg-blue-400/20" />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs">Tubular</span>
                  </div>
                  <div className="text-center">
                    <div className="w-24 h-24 flex items-center justify-center">
                      <div className="flex flex-col items-center">
                        <div className="w-1 h-8 bg-red-400/60" />
                        <div className="w-16 h-8 rounded-t-full bg-blue-400/30 border-2 border-blue-500/60" />
                      </div>
                    </div>
                    <span className="text-xs">Papillary</span>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Sarcomatoid Mesothelioma"
                description="Spindle cell pattern (~20%)"
                icon={Layers}
                color="bg-red-500"
                features={[
                  'Spindle cells in fascicles',
                  'Can resemble fibrosarcoma',
                  'Cytokeratin positivity (may be focal)',
                  'Worst prognosis',
                  'Desmoplastic variant very bland'
                ]}
                pitfall="Desmoplastic mesothelioma can mimic organizing pleuritis"
              />

              <ConceptCard
                title="Biphasic Mesothelioma"
                description="Mixed epithelioid and sarcomatoid (~20%)"
                features={[
                  'Both components must be >10%',
                  'Intermediate prognosis',
                  'Both components positive for mesothelial markers'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="reactive" className="space-y-4 mt-4">
            <ContentSection title="Reactive vs Neoplastic Mesothelium" icon={AlertTriangle}>
              <Card className="border-yellow-500/50 bg-yellow-500/5 mb-4">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Critical Distinction</strong>
                      <p className="text-sm mt-1">
                        Reactive mesothelial hyperplasia can show significant atypia and mimic
                        mesothelioma. Use clinical context, invasion assessment, and ancillary tests.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Features Favoring Mesothelioma</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Invasion</strong> into adipose tissue or lung parenchyma</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Nodular growth</strong> pattern</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>Expansile growth</strong> without entrapment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>BAP1 loss</strong> (specific but not 100% sensitive)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>CDKN2A (p16) homozygous deletion</strong> by FISH</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span><strong>MTAP loss</strong> (surrogate for CDKN2A)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Features of Reactive Mesothelium</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <span>Entrapped in organizing fibrin/granulation tissue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <span>Linear arrangement along pleural surface</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <span>BAP1 retained</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <span>MTAP retained</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">•</span>
                      <span>Clinical history of pleuritis, effusion, surgery</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="ihc" className="space-y-4 mt-4">
            <ContentSection title="IHC Panels" icon={Layers}>
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle className="text-base">Mesothelial Markers (At least 2 positive)</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={mesotheliomaIHC} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Carcinoma Exclusion Markers (Should be negative)</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={carcinomaExclusionIHC} />
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Diagnostic Approach</h4>
                  <ol className="space-y-2 text-sm list-decimal list-inside">
                    <li>Use at least 2 mesothelial markers (calretinin + WT1 or D2-40)</li>
                    <li>Use at least 2 carcinoma exclusion markers (CEA, MOC31, BerEP4)</li>
                    <li>If epithelioid, add BAP1 and MTAP (loss supports mesothelioma)</li>
                    <li>Consider p16 FISH if IHC inconclusive</li>
                  </ol>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="metastatic" className="space-y-4 mt-4">
            <ContentSection title="Metastatic Carcinoma to Pleura" icon={Layers}>
              <ConceptCard
                title="Common Primaries"
                description="Metastases are more common than mesothelioma"
                features={[
                  'Lung adenocarcinoma (most common)',
                  'Breast carcinoma',
                  'Ovarian carcinoma (WT1+ but calretinin-)',
                  'GI carcinomas',
                  'Renal cell carcinoma',
                  'Thyroid carcinoma'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">IHC Tips for Origin</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <strong>TTF-1+:</strong> Lung or thyroid</li>
                    <li>• <strong>GATA3+:</strong> Breast or urothelial</li>
                    <li>• <strong>PAX8+:</strong> Ovary, kidney, thyroid</li>
                    <li>• <strong>CDX2+:</strong> GI tract</li>
                    <li>• <strong>ER/PR+:</strong> Breast or gynecologic</li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* Quiz */}
        <Quiz title="Pleural Pathology Quiz" questions={pleuraQuizQuestions} />
      </div>
    </Layout>
  )
}
