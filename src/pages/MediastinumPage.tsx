import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { Target, AlertTriangle, Layers } from 'lucide-react'

const mediastinumQuizQuestions = [
  {
    id: 'med1',
    question: 'Which thymoma type has the best prognosis?',
    options: ['Type A', 'Type B1', 'Type B2', 'Type B3'],
    correctIndex: 0,
    explanation: 'Type A thymoma (spindle/medullary) has the best prognosis with very low recurrence rate. Prognosis worsens from A → AB → B1 → B2 → B3 → thymic carcinoma.'
  },
  {
    id: 'med2',
    question: 'Schiller-Duval bodies are characteristic of:',
    options: ['Seminoma', 'Yolk sac tumor', 'Choriocarcinoma', 'Teratoma'],
    correctIndex: 1,
    explanation: 'Schiller-Duval bodies (perivascular rosettes resembling glomeruli) are pathognomonic for yolk sac tumor. AFP elevation is also characteristic.'
  },
  {
    id: 'med3',
    question: 'Which IHC pattern supports thymoma over lymphoma in an anterior mediastinal mass?',
    options: [
      'CD20+, CD3-, cytokeratin-',
      'CD3+, TdT+, cytokeratin-',
      'Cytokeratin+ epithelial cells with CD3+ T-cells',
      'CD30+, CD15+, cytokeratin-'
    ],
    correctIndex: 2,
    explanation: 'Thymoma shows cytokeratin+ epithelial cells admixed with immature T-cells (CD3+, TdT+). Lymphomas lack the epithelial component.'
  }
]

export function MediastinumPage() {
  return (
    <Layout title="Mediastinal Pathology" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-pink-500" />
              Mediastinal Masses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-3 rounded bg-pink-400/20 text-center">
                <strong>Anterior</strong>
                <div className="text-muted-foreground mt-1">Thymus, Thyroid, Teratoma, (Terrible) Lymphoma</div>
              </div>
              <div className="p-3 rounded bg-purple-400/20 text-center">
                <strong>Middle</strong>
                <div className="text-muted-foreground mt-1">Lymph nodes, Cysts, Vascular</div>
              </div>
              <div className="p-3 rounded bg-indigo-400/20 text-center">
                <strong>Posterior</strong>
                <div className="text-muted-foreground mt-1">Neurogenic tumors, Esophageal</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="thymic">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="thymic">Thymic Tumors</TabsTrigger>
            <TabsTrigger value="gct">Germ Cell</TabsTrigger>
            <TabsTrigger value="lymphoma">Lymphoma</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>

          <TabsContent value="thymic" className="space-y-4 mt-4">
            <ContentSection title="Thymoma Classification" icon={Target}>
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle className="text-base">WHO Classification Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 rounded bg-green-500/10">
                      <span className="font-bold w-16">Type A</span>
                      <span>Spindle/medullary - bland spindle cells, few lymphocytes</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-green-500/10">
                      <span className="font-bold w-16">Type AB</span>
                      <span>Mixed - A areas + lymphocyte-rich B areas</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-yellow-500/10">
                      <span className="font-bold w-16">Type B1</span>
                      <span>Lymphocyte-rich - resembles normal thymus</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-orange-500/10">
                      <span className="font-bold w-16">Type B2</span>
                      <span>Cortical - more epithelium, less lymphocytes</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-red-500/10">
                      <span className="font-bold w-16">Type B3</span>
                      <span>Epithelial - sheets of epithelium, sparse lymphocytes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <DiagramBox title="Thymoma Architecture (Synthetic)" caption="Epithelial islands in lymphocyte background">
                <div className="flex gap-4 items-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-blue-200/20 rounded-lg flex items-center justify-center relative">
                      <div className="w-16 h-16 bg-pink-400/40 rounded" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        {Array(20).fill(0).map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 rounded-full bg-blue-600/60"
                            style={{
                              left: `${Math.random() * 100}%`,
                              top: `${Math.random() * 100}%`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs">Epithelial + lymphocytes</span>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Diagnostic Features"
                description="Epithelial cells + immature T-cells"
                icon={Target}
                color="bg-pink-500"
                features={[
                  'Lobulated architecture with fibrous septa',
                  'Epithelial cells: cytokeratin+, p63+',
                  'Lymphocytes: immature T-cells (TdT+)',
                  'Perivascular spaces (PVS) in B types',
                  'Associated with myasthenia gravis (~30%)'
                ]}
              />

              <ConceptCard
                title="Thymic Carcinoma"
                description="Malignant epithelial tumor without immature T-cells"
                icon={AlertTriangle}
                color="bg-red-500"
                features={[
                  'Overt cytologic atypia',
                  'Squamous cell carcinoma most common',
                  'Lacks immature T-cell component (TdT-)',
                  'CD5+ (helpful for thymic origin)',
                  'Aggressive behavior, metastases common'
                ]}
                pitfall="Thymic carcinoma can mimic metastatic carcinoma - CD5 supports thymic origin"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="gct" className="space-y-4 mt-4">
            <ContentSection title="Mediastinal Germ Cell Tumors" icon={Target}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">Anterior Mediastinum</Badge>
                <Badge variant="secondary">Young Males</Badge>
              </div>

              <ConceptCard
                title="Seminoma"
                description="Most common malignant mediastinal GCT"
                icon={Target}
                color="bg-blue-500"
                features={[
                  'Sheets of uniform cells with clear cytoplasm',
                  'Lymphocytic infiltrate',
                  'Fibrous septa',
                  'PLAP, OCT4, SALL4 positive',
                  'Good prognosis with treatment'
                ]}
              />

              <ConceptCard
                title="Yolk Sac Tumor"
                description="AFP-producing GCT"
                icon={Target}
                color="bg-amber-500"
                features={[
                  'Reticular/microcystic pattern most common',
                  'Schiller-Duval bodies (pathognomonic)',
                  'AFP positive (serum and IHC)',
                  'Glypican-3, SALL4 positive',
                  'Often mixed with other GCT components'
                ]}
              />

              <DiagramBox title="Schiller-Duval Body (Synthetic)" caption="Central vessel with surrounding tumor cells">
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 rounded-full border-4 border-amber-400/60 bg-amber-200/20" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-red-400/60" />
                  </div>
                  <p className="text-xs mt-2">Resembles glomerulus</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Teratoma"
                description="Contains derivatives of all three germ layers"
                features={[
                  'Mature: well-differentiated tissues',
                  'Immature: embryonal elements (grade by neural)',
                  'Can undergo malignant transformation',
                  'May have elevated AFP or β-hCG'
                ]}
              />

              <ConceptCard
                title="Choriocarcinoma"
                description="β-hCG producing, highly aggressive"
                features={[
                  'Syncytiotrophoblast + cytotrophoblast',
                  'Hemorrhagic',
                  'β-hCG markedly elevated',
                  'Very aggressive',
                  'Often mixed with other GCT'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="lymphoma" className="space-y-4 mt-4">
            <ContentSection title="Mediastinal Lymphomas" icon={Layers}>
              <ConceptCard
                title="Primary Mediastinal Large B-Cell Lymphoma"
                description="Young women, anterior mediastinum"
                icon={Layers}
                color="bg-purple-500"
                features={[
                  'Large B-cells with clear cytoplasm',
                  'Compartmentalizing fibrosis',
                  'CD20+, CD23+, CD30+ (variable)',
                  'Often MUM1+, CD10-, BCL6 variable',
                  'MAL gene expression',
                  'Good prognosis with R-CHOP'
                ]}
              />

              <ConceptCard
                title="Nodular Sclerosis Hodgkin Lymphoma"
                description="Most common Hodgkin subtype"
                features={[
                  'Nodular pattern with collagen bands',
                  'Reed-Sternberg cells (lacunar type)',
                  'CD15+, CD30+, PAX5 weak+',
                  'CD45-, CD20 weak/negative',
                  'Young adults, mediastinal mass common'
                ]}
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Thymoma vs Lymphoma</strong>
                      <p className="text-sm mt-1">
                        Use cytokeratin to identify epithelial cells. Thymoma: CK+ epithelium with TdT+ T-cells.
                        Lymphoma: no epithelial component, appropriate lymphoid markers.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="other" className="space-y-4 mt-4">
            <ContentSection title="Other Mediastinal Lesions" icon={Target}>
              <ConceptCard
                title="Mediastinal Cysts"
                description="Common benign findings"
                features={[
                  'Bronchogenic cyst: respiratory epithelium + cartilage',
                  'Thymic cyst: may be multiloculated, Hassall bodies',
                  'Pericardial cyst: mesothelial lined',
                  'Enteric cyst: GI epithelium'
                ]}
              />

              <ConceptCard
                title="Castleman Disease"
                description="Lymphoproliferative disorder"
                features={[
                  'Hyaline vascular: "lollipop" follicles, vascular penetration',
                  'Plasma cell type: interfollicular plasma cells',
                  'Unicentric: surgical cure',
                  'Multicentric: systemic, HHV8-associated'
                ]}
              />

              <ConceptCard
                title="Neurogenic Tumors"
                description="Posterior mediastinum"
                features={[
                  'Schwannoma: S100+, Antoni A and B',
                  'Neurofibroma: S100+, wavy nuclei',
                  'Ganglioneuroma: mature ganglion cells',
                  'Paraganglioma: synaptophysin+, chromogranin+'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* Quiz */}
        <Quiz title="Mediastinum Quiz" questions={mediastinumQuizQuestions} />
      </div>
    </Layout>
  )
}
