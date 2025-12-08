import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { Layers, AlertTriangle, Grid3X3 } from 'lucide-react'

const ildQuizQuestions = [
  {
    id: 'ild1',
    question: 'Which ILD pattern shows "patchwork" fibrosis with honeycombing and fibroblastic foci?',
    options: ['NSIP', 'UIP', 'Organizing Pneumonia', 'DAD'],
    correctIndex: 1,
    explanation: 'UIP (Usual Interstitial Pneumonia) is characterized by patchwork fibrosis alternating with normal lung, honeycombing, and fibroblastic foci at the leading edge of fibrosis.'
  },
  {
    id: 'ild2',
    question: 'What is the characteristic finding in Organizing Pneumonia (OP)?',
    options: ['Honeycombing', 'Hyaline membranes', 'Polypoid plugs (Masson bodies)', 'Stellate nodules'],
    correctIndex: 2,
    explanation: 'OP shows polypoid plugs of granulation tissue (Masson bodies) within alveolar ducts and alveoli. This is a reparative pattern.'
  },
  {
    id: 'ild3',
    question: 'Non-necrotizing granulomas with lymphangitic distribution suggests:',
    options: ['Hypersensitivity Pneumonitis', 'Sarcoidosis', 'Tuberculosis', 'Wegener granulomatosis'],
    correctIndex: 1,
    explanation: 'Sarcoidosis shows tight, non-necrotizing granulomas with a lymphangitic distribution (along bronchovascular bundles, septa, and pleura).'
  }
]

export function ILDPage() {
  return (
    <Layout title="Interstitial Lung Disease" showBack>
      <div className="space-y-6">
        {/* Pattern Recognition Framework */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="h-5 w-5 text-primary" />
              ILD Pattern Recognition Framework
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div className="p-2 rounded bg-blue-500/10 text-center">
                <strong>Distribution</strong>
                <div className="text-xs text-muted-foreground">Upper vs Lower</div>
              </div>
              <div className="p-2 rounded bg-purple-500/10 text-center">
                <strong>Heterogeneity</strong>
                <div className="text-xs text-muted-foreground">Patchy vs Uniform</div>
              </div>
              <div className="p-2 rounded bg-green-500/10 text-center">
                <strong>Fibrosis Type</strong>
                <div className="text-xs text-muted-foreground">Dense vs Loose</div>
              </div>
              <div className="p-2 rounded bg-orange-500/10 text-center">
                <strong>Inflammation</strong>
                <div className="text-xs text-muted-foreground">Type & Location</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="uip">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="uip">UIP</TabsTrigger>
            <TabsTrigger value="nsip">NSIP</TabsTrigger>
            <TabsTrigger value="op">OP</TabsTrigger>
            <TabsTrigger value="dad">DAD</TabsTrigger>
            <TabsTrigger value="hp">HP</TabsTrigger>
            <TabsTrigger value="sarcoid">Sarcoidosis</TabsTrigger>
          </TabsList>

          <TabsContent value="uip" className="space-y-4 mt-4">
            <ContentSection title="Usual Interstitial Pneumonia (UIP)" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">IPF Pattern</Badge>
                <Badge variant="warning">Poor Prognosis</Badge>
              </div>

              <DiagramBox title="UIP Pattern (Synthetic)" caption="Patchwork fibrosis with temporal heterogeneity">
                <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
                  <div className="aspect-square bg-amber-600/40 rounded flex items-center justify-center text-xs">Dense</div>
                  <div className="aspect-square bg-green-400/20 rounded flex items-center justify-center text-xs">Normal</div>
                  <div className="aspect-square bg-amber-600/40 rounded flex items-center justify-center text-xs">Dense</div>
                  <div className="aspect-square bg-green-400/20 rounded flex items-center justify-center text-xs">Normal</div>
                  <div className="aspect-square bg-amber-400/40 rounded flex items-center justify-center text-xs border-2 border-dashed border-amber-500">HC</div>
                  <div className="aspect-square bg-amber-600/40 rounded flex items-center justify-center text-xs">Dense</div>
                  <div className="aspect-square bg-amber-400/40 rounded flex items-center justify-center text-xs border-2 border-dashed border-amber-500">HC</div>
                  <div className="aspect-square bg-green-400/20 rounded flex items-center justify-center text-xs">Normal</div>
                  <div className="aspect-square bg-amber-400/40 rounded flex items-center justify-center text-xs border-2 border-dashed border-amber-500">HC</div>
                </div>
                <div className="flex gap-4 mt-2 text-xs">
                  <span>HC = Honeycombing</span>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Spatial and temporal heterogeneity"
                icon={Layers}
                color="bg-amber-500"
                features={[
                  'Patchwork fibrosis (fibrotic areas next to normal)',
                  'Honeycombing (dilated spaces lined by bronchiolar epithelium)',
                  'Fibroblastic foci at leading edge',
                  'Subpleural/paraseptal predominance',
                  'Minimal inflammation'
                ]}
                pitfall="NSIP can have fibrosis but is temporally UNIFORM - no fibroblastic foci"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="nsip" className="space-y-4 mt-4">
            <ContentSection title="Non-Specific Interstitial Pneumonia (NSIP)" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="success">Better Prognosis</Badge>
                <Badge variant="secondary">Cellular or Fibrotic</Badge>
              </div>

              <DiagramBox title="NSIP Pattern (Synthetic)" caption="Uniform fibrosis without honeycombing">
                <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
                  {Array(9).fill(0).map((_, i) => (
                    <div key={i} className="aspect-square bg-blue-400/30 rounded flex items-center justify-center text-xs">
                      Uniform
                    </div>
                  ))}
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Temporal uniformity"
                icon={Layers}
                color="bg-blue-500"
                features={[
                  'Uniform interstitial thickening',
                  'No honeycombing (or minimal)',
                  'No fibroblastic foci',
                  'Cellular type: lymphoplasmacytic infiltrate',
                  'Fibrotic type: uniform dense fibrosis'
                ]}
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">UIP vs NSIP</strong>
                      <p className="text-sm mt-1">
                        Both can have fibrosis. The key is <strong>heterogeneity</strong> (UIP) vs <strong>uniformity</strong> (NSIP).
                        UIP has honeycombing and fibroblastic foci; NSIP does not.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="op" className="space-y-4 mt-4">
            <ContentSection title="Organizing Pneumonia (OP)" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="success">Good Response to Steroids</Badge>
                <Badge variant="secondary">Reparative Pattern</Badge>
              </div>

              <DiagramBox title="OP - Masson Bodies (Synthetic)" caption="Polypoid plugs within airspaces">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-40 h-40">
                    <div className="absolute inset-0 rounded-full border-4 border-dashed border-blue-400/50" />
                    <div className="absolute inset-4 flex items-center justify-center">
                      <div className="w-16 h-12 bg-pink-400/60 rounded-lg flex items-center justify-center text-xs">
                        Masson Body
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Granulation tissue plug within alveolar space
                  </p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Intraluminal polypoid plugs"
                icon={Layers}
                color="bg-pink-500"
                features={[
                  'Masson bodies = granulation tissue plugs',
                  'Within alveolar ducts and alveoli',
                  'Patchy distribution',
                  'Preserved lung architecture',
                  'May follow infection, drugs, or autoimmune'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="dad" className="space-y-4 mt-4">
            <ContentSection title="Diffuse Alveolar Damage (DAD)" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">ARDS Pattern</Badge>
                <Badge variant="warning">Acute Lung Injury</Badge>
              </div>

              <DiagramBox title="DAD - Hyaline Membranes (Synthetic)" caption="Eosinophilic membranes lining alveoli">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-48 h-32">
                    <div className="absolute inset-0 rounded-lg border-4 border-red-400/50" />
                    <div className="absolute top-0 left-0 right-0 h-3 bg-red-400/60 rounded-t" />
                    <div className="absolute bottom-0 left-0 right-0 h-3 bg-red-400/60 rounded-b" />
                    <div className="absolute inset-4 flex items-center justify-center text-xs text-muted-foreground">
                      Alveolar space
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Hyaline membrane = pink material</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Hyaline membranes (exudative phase)"
                icon={Layers}
                color="bg-red-500"
                features={[
                  'Exudative phase: hyaline membranes, edema',
                  'Proliferative phase: Type II hyperplasia, organizing',
                  'Fibrotic phase: if prolonged',
                  'Causes: sepsis, aspiration, drugs, infections',
                  'Clinical correlate: ARDS'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="hp" className="space-y-4 mt-4">
            <ContentSection title="Hypersensitivity Pneumonitis (HP)" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">Airway-Centered</Badge>
                <Badge variant="secondary">Antigen Exposure</Badge>
              </div>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Airway-centered chronic inflammation + granulomas"
                icon={Layers}
                color="bg-teal-500"
                features={[
                  'Peribronchiolar chronic inflammation',
                  'Poorly-formed, non-necrotizing granulomas',
                  'Giant cells may be present',
                  'Upper lobe predominance classically',
                  'Exposure history key (birds, mold, etc.)'
                ]}
                pitfall="HP granulomas are POORLY formed vs Sarcoid (tight, well-formed)"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="sarcoid" className="space-y-4 mt-4">
            <ContentSection title="Sarcoidosis" icon={Layers}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">Lymphangitic Distribution</Badge>
                <Badge variant="secondary">Non-Necrotizing</Badge>
              </div>

              <DiagramBox title="Sarcoid Granuloma (Synthetic)" caption="Tight, well-formed non-necrotizing granuloma">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-32 h-32 rounded-full bg-purple-400/30 border-4 border-purple-500/50 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-purple-400/50 flex items-center justify-center text-xs text-center">
                      Epithelioid histiocytes
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Tight cluster with lymphocyte rim</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Hallmark: Tight, non-necrotizing granulomas"
                icon={Layers}
                color="bg-purple-500"
                features={[
                  'Well-formed ("naked") granulomas',
                  'Lymphangitic distribution (bronchovascular, septal, pleural)',
                  'Schaumann bodies, asteroid bodies (non-specific)',
                  'Bilateral hilar lymphadenopathy',
                  'Diagnosis of exclusion (rule out infection)'
                ]}
                pitfall="Always exclude infection (TB, fungi) before diagnosing sarcoidosis"
              />
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* Quick Quiz */}
        <Quiz title="ILD Pattern Quiz" questions={ildQuizQuestions} />
      </div>
    </Layout>
  )
}
