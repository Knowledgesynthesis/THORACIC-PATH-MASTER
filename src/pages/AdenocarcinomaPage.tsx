import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox, IHCTable } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { CircleDot, Layers, AlertTriangle, Grid3X3 } from 'lucide-react'

const adenoQuizQuestions = [
  {
    id: 'adeno1',
    question: 'Which adenocarcinoma pattern grows along pre-existing alveolar septa without invasion?',
    options: ['Acinar', 'Solid', 'Lepidic', 'Micropapillary'],
    correctIndex: 2,
    explanation: 'Lepidic pattern shows growth along alveolar walls without stromal, vascular, or pleural invasion. Pure lepidic = AIS or MIA if <3cm and ≤5mm invasion.'
  },
  {
    id: 'adeno2',
    question: 'Which pattern is associated with the worst prognosis?',
    options: ['Lepidic', 'Acinar', 'Micropapillary', 'Papillary'],
    correctIndex: 2,
    explanation: 'Micropapillary pattern (and solid pattern) are associated with worse prognosis. Micropapillary shows small papillary tufts without fibrovascular cores.'
  },
  {
    id: 'adeno3',
    question: 'TTF-1 and Napsin A positivity supports:',
    options: ['Squamous carcinoma', 'Primary lung adenocarcinoma', 'Small cell carcinoma', 'Mesothelioma'],
    correctIndex: 1,
    explanation: 'TTF-1 and Napsin A are markers of lung adenocarcinoma (TTF-1 also positive in thyroid). Squamous is p40+, small cell is NE markers+, mesothelioma is calretinin+.'
  }
]

const ihcMarkers = [
  { marker: 'TTF-1', positive: ['Lung adeno', 'Thyroid'], negative: ['Squamous', 'Mesothelioma'], notes: 'Nuclear' },
  { marker: 'Napsin A', positive: ['Lung adeno', 'Renal'], negative: ['Squamous', 'SCLC'], notes: 'Cytoplasmic, granular' },
  { marker: 'CK7', positive: ['Lung adeno'], negative: ['Colorectal'], notes: 'Most lung adeno CK7+/CK20-' },
]

export function AdenocarcinomaPage() {
  return (
    <Layout title="Lung Adenocarcinoma" showBack>
      <div className="space-y-6">
        {/* Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CircleDot className="h-5 w-5 text-purple-500" />
              Pattern-Based Classification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Lung adenocarcinoma is classified by predominant growth pattern.
              Report all patterns present and their percentages.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              <div className="p-2 rounded bg-green-500/10 text-center">
                <strong>Lepidic</strong>
                <div className="text-muted-foreground">Best</div>
              </div>
              <div className="p-2 rounded bg-blue-500/10 text-center">
                <strong>Acinar</strong>
                <div className="text-muted-foreground">Common</div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 text-center">
                <strong>Papillary</strong>
                <div className="text-muted-foreground">Intermediate</div>
              </div>
              <div className="p-2 rounded bg-orange-500/10 text-center">
                <strong>Solid</strong>
                <div className="text-muted-foreground">Poor</div>
              </div>
              <div className="p-2 rounded bg-red-500/10 text-center">
                <strong>Micropap</strong>
                <div className="text-muted-foreground">Worst</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="lepidic">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="lepidic">Lepidic</TabsTrigger>
            <TabsTrigger value="acinar">Acinar</TabsTrigger>
            <TabsTrigger value="papillary">Papillary</TabsTrigger>
            <TabsTrigger value="micropap">Micropapillary</TabsTrigger>
            <TabsTrigger value="solid">Solid</TabsTrigger>
            <TabsTrigger value="variants">Variants</TabsTrigger>
          </TabsList>

          <TabsContent value="lepidic" className="space-y-4 mt-4">
            <ContentSection title="Lepidic Pattern" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="success">Best Prognosis</Badge>
                <Badge variant="info">Non-invasive if Pure</Badge>
              </div>

              <DiagramBox title="Lepidic Growth (Synthetic)" caption="Tumor cells lining alveolar walls">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-full max-w-xs h-40">
                    {/* Alveolar walls */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-green-500/60 rounded" />
                    <div className="absolute top-12 left-0 right-0 h-2 bg-green-500/60 rounded" />
                    <div className="absolute top-24 left-0 right-0 h-2 bg-green-500/60 rounded" />
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-green-500/60 rounded" />
                    {/* Air spaces preserved */}
                    <div className="absolute top-3 left-1/4 text-xs text-muted-foreground">air</div>
                    <div className="absolute top-16 left-1/2 text-xs text-muted-foreground">air</div>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 bg-green-500/60 rounded" />
                      <span>Tumor on walls</span>
                    </div>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Growth along pre-existing alveolar structures"
                icon={Layers}
                color="bg-green-500"
                features={[
                  'Tumor cells line alveolar walls',
                  'Alveolar architecture preserved',
                  'No stromal, vascular, or pleural invasion (if pure)',
                  'AIS: ≤3cm, pure lepidic',
                  'MIA: ≤3cm, ≤5mm invasion'
                ]}
                pitfall="Reactive Type II pneumocytes can mimic lepidic growth - look for atypia!"
              />

              <Card className="border-green-500/50 bg-green-500/5">
                <CardContent className="pt-4">
                  <strong className="text-green-600 dark:text-green-400">AIS vs MIA vs Invasive</strong>
                  <div className="mt-2 space-y-2 text-sm">
                    <p><strong>AIS:</strong> ≤3cm, pure lepidic, no invasion → 100% survival</p>
                    <p><strong>MIA:</strong> ≤3cm, ≤5mm invasion → ~100% survival</p>
                    <p><strong>Invasive (lepidic-predominant):</strong> &gt;5mm invasion → graded</p>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="acinar" className="space-y-4 mt-4">
            <ContentSection title="Acinar Pattern" icon={Grid3X3}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Most Common</Badge>
              </div>

              <DiagramBox title="Acinar Pattern (Synthetic)" caption="Gland formation with central lumina">
                <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
                  {Array(6).fill(0).map((_, i) => (
                    <div key={i} className="aspect-square rounded-lg border-4 border-blue-500/60 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-blue-200/40" />
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-2">Glands with central lumina</p>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Round to oval glands with central lumina"
                icon={Grid3X3}
                color="bg-blue-500"
                features={[
                  'Gland-forming pattern',
                  'Central luminal space',
                  'May contain mucin',
                  'Variable cytologic atypia',
                  'Most common invasive pattern'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="papillary" className="space-y-4 mt-4">
            <ContentSection title="Papillary Pattern" icon={Layers}>
              <DiagramBox title="Papillary Pattern (Synthetic)" caption="Tumor cells on fibrovascular cores">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-1 h-16 bg-red-400/60 rounded" />
                        <div className="w-8 h-8 -mt-2 rounded-full bg-purple-400/40 border-2 border-purple-500/60" />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-4 bg-red-400/60 rounded" />
                      <span>Fibrovascular core</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-4 rounded-full bg-purple-400/40 border-2 border-purple-500/60" />
                      <span>Tumor cells</span>
                    </div>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="True papillae with fibrovascular cores"
                icon={Layers}
                color="bg-purple-500"
                features={[
                  'Papillary structures project into airspaces',
                  'Central fibrovascular cores present',
                  'Distinguished from micropapillary by cores',
                  'Intermediate prognosis'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="micropap" className="space-y-4 mt-4">
            <ContentSection title="Micropapillary Pattern" icon={AlertTriangle}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">Poor Prognosis</Badge>
                <Badge variant="warning">High-grade Feature</Badge>
              </div>

              <DiagramBox title="Micropapillary Pattern (Synthetic)" caption="Small tufts WITHOUT fibrovascular cores">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-6">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-red-400/60 border-2 border-red-500" />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Floating tumor clusters - NO cores</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Small papillary tufts WITHOUT fibrovascular cores"
                icon={AlertTriangle}
                color="bg-red-500"
                features={[
                  'Small cellular tufts floating in spaces',
                  'NO fibrovascular cores (key distinction)',
                  'Ring-like/rosette appearance',
                  'Associated with lymph node metastases',
                  'High-grade architectural pattern',
                  'Report even if <5% of tumor'
                ]}
                pitfall="Even small amounts of micropapillary pattern worsen prognosis - always report!"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="solid" className="space-y-4 mt-4">
            <ContentSection title="Solid Pattern" icon={Grid3X3}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">Poor Prognosis</Badge>
                <Badge variant="warning">Must confirm with mucin/IHC</Badge>
              </div>

              <DiagramBox title="Solid Pattern (Synthetic)" caption="Sheets of tumor cells without glands">
                <div className="w-full max-w-xs h-32 bg-orange-400/30 rounded-lg flex items-center justify-center border-4 border-orange-500/50">
                  <span className="text-sm">Solid sheets of cells</span>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Sheets of tumor without acinar/lepidic/papillary architecture"
                icon={Grid3X3}
                color="bg-orange-500"
                features={[
                  'No gland formation',
                  'Requires mucin (≥5 cells with mucin/2HPF) OR',
                  'IHC proof of adenocarcinoma (TTF-1/Napsin A)',
                  'Poor prognosis',
                  'Must exclude squamous, large cell'
                ]}
                pitfall="Without mucin or IHC, cannot distinguish from large cell carcinoma"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="variants" className="space-y-4 mt-4">
            <ContentSection title="Special Variants" icon={CircleDot}>
              <ConceptCard
                title="Invasive Mucinous Adenocarcinoma"
                description="Formerly mucinous BAC - mucin-filled cells"
                icon={CircleDot}
                color="bg-cyan-500"
                features={[
                  'Goblet/columnar cells with abundant mucin',
                  'Often lepidic growth',
                  'TTF-1 often NEGATIVE',
                  'CK7+, CK20 variable',
                  'Must exclude metastatic GI/pancreatic'
                ]}
                pitfall="TTF-1 negative mucinous adenocarcinoma - rule out metastasis!"
              />

              <ConceptCard
                title="Colloid Adenocarcinoma"
                description="Pools of extracellular mucin with floating tumor cells"
                features={[
                  'Large mucin pools',
                  'Tumor cells floating within mucin',
                  'Good prognosis',
                  'Must be >50% of tumor'
                ]}
              />

              <ConceptCard
                title="Fetal Adenocarcinoma"
                description="Resembles fetal lung (endometrioid-like)"
                features={[
                  'Complex glandular pattern',
                  'Glycogen-rich clear cells',
                  'Morules/squamoid features',
                  'Low-grade: good prognosis',
                  'High-grade: poor prognosis'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* IHC Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Adenocarcinoma IHC Panel</CardTitle>
          </CardHeader>
          <CardContent>
            <IHCTable markers={ihcMarkers} />
          </CardContent>
        </Card>

        {/* Quiz */}
        <Quiz title="Adenocarcinoma Quiz" questions={adenoQuizQuestions} />
      </div>
    </Layout>
  )
}
