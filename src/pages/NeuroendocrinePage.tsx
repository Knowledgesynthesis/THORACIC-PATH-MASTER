import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox, IHCTable } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { Activity, AlertTriangle, Zap } from 'lucide-react'

const neQuizQuestions = [
  {
    id: 'ne1',
    question: 'Which feature distinguishes typical from atypical carcinoid?',
    options: ['Size', 'Mitotic rate and necrosis', 'IHC profile', 'Location'],
    correctIndex: 1,
    explanation: 'Typical carcinoid: <2 mitoses/2mm², no necrosis. Atypical carcinoid: 2-10 mitoses/2mm² OR necrosis. Size and IHC are not distinguishing.'
  },
  {
    id: 'ne2',
    question: 'Nuclear molding and crush artifact are characteristic of:',
    options: ['Typical carcinoid', 'Atypical carcinoid', 'Small cell carcinoma', 'Large cell NE carcinoma'],
    correctIndex: 2,
    explanation: 'Small cell carcinoma shows nuclear molding (nuclei shaped by adjacent nuclei) and crush artifact (dark smeared chromatin). Carcinoids have more preserved nuclei.'
  },
  {
    id: 'ne3',
    question: 'Which IHC marker is most sensitive for neuroendocrine differentiation?',
    options: ['Chromogranin A', 'Synaptophysin', 'CD56', 'INSM1'],
    correctIndex: 3,
    explanation: 'INSM1 is highly sensitive and specific for NE differentiation. Synaptophysin is sensitive but less specific. Chromogranin is specific but less sensitive, especially in SCLC.'
  }
]

const ihcMarkers = [
  { marker: 'Synaptophysin', positive: ['All NE tumors'], negative: ['Non-NE carcinomas'], notes: 'Most sensitive' },
  { marker: 'Chromogranin A', positive: ['Carcinoids > SCLC'], negative: ['Non-NE'], notes: 'May be weak/neg in SCLC' },
  { marker: 'INSM1', positive: ['All NE tumors'], negative: ['Non-NE'], notes: 'Sensitive & specific, nuclear' },
  { marker: 'CD56', positive: ['NE tumors'], negative: ['Variable'], notes: 'Less specific' },
  { marker: 'TTF-1', positive: ['SCLC, some carcinoids'], negative: ['Variable'], notes: 'Common in SCLC' },
  { marker: 'Ki-67', positive: ['High in SCLC/LCNEC'], negative: ['Low in carcinoids'], notes: 'Prognostic marker' },
]

export function NeuroendocrinePage() {
  return (
    <Layout title="Neuroendocrine Tumors" showBack>
      <div className="space-y-6">
        {/* Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-red-500" />
              Pulmonary Neuroendocrine Tumor Spectrum
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <div className="p-3 rounded bg-green-500/10 text-center">
                <strong>Typical Carcinoid</strong>
                <div className="text-muted-foreground">Low-grade</div>
                <div className="text-muted-foreground">&lt;2 mitoses/2mm²</div>
              </div>
              <div className="p-3 rounded bg-yellow-500/10 text-center">
                <strong>Atypical Carcinoid</strong>
                <div className="text-muted-foreground">Intermediate</div>
                <div className="text-muted-foreground">2-10 mitoses/2mm²</div>
              </div>
              <div className="p-3 rounded bg-orange-500/10 text-center">
                <strong>LCNEC</strong>
                <div className="text-muted-foreground">High-grade</div>
                <div className="text-muted-foreground">&gt;10 mitoses/2mm²</div>
              </div>
              <div className="p-3 rounded bg-red-500/10 text-center">
                <strong>SCLC</strong>
                <div className="text-muted-foreground">High-grade</div>
                <div className="text-muted-foreground">&gt;10 mitoses/2mm²</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="sclc">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="sclc">Small Cell</TabsTrigger>
            <TabsTrigger value="carcinoid">Carcinoids</TabsTrigger>
            <TabsTrigger value="lcnec">LCNEC</TabsTrigger>
            <TabsTrigger value="ddx">DDx Approach</TabsTrigger>
          </TabsList>

          <TabsContent value="sclc" className="space-y-4 mt-4">
            <ContentSection title="Small Cell Lung Carcinoma (SCLC)" icon={Zap}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">High-Grade</Badge>
                <Badge variant="warning">Smoking-Associated</Badge>
                <Badge variant="info">Chemosensitive</Badge>
              </div>

              <DiagramBox title="SCLC Features (Synthetic)" caption="Nuclear molding and crush artifact">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-1">
                    {/* Nuclear molding */}
                    <div className="w-8 h-10 bg-blue-600/60 rounded-l-full" />
                    <div className="w-8 h-10 bg-blue-600/60" style={{clipPath: 'ellipse(50% 50% at 50% 50%)'}} />
                    <div className="w-8 h-10 bg-blue-600/60 rounded-r-full" />
                  </div>
                  <p className="text-xs">Nuclei molded against each other</p>

                  <div className="w-32 h-6 bg-gradient-to-r from-blue-800/80 via-blue-600/60 to-blue-800/80 rounded" />
                  <p className="text-xs">Crush artifact - smeared chromatin</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Small cells with scant cytoplasm, high mitotic rate"
                icon={Zap}
                color="bg-red-500"
                features={[
                  'Small cells (< 3 lymphocyte diameters)',
                  'Scant cytoplasm (high N:C ratio)',
                  'Finely granular "salt and pepper" chromatin',
                  'Nuclear molding',
                  'Crush artifact',
                  'Abundant mitoses and apoptosis',
                  'Geographic necrosis'
                ]}
              />

              <Card className="border-red-500/50 bg-red-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-red-600 dark:text-red-400">Critical Diagnosis</strong>
                      <p className="text-sm mt-1">
                        SCLC has distinct treatment (chemotherapy first). Do not confuse with poorly
                        differentiated NSCLC. If unsure, use NE markers + Ki-67.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <ConceptCard
                title="Combined SCLC"
                description="SCLC + NSCLC component"
                features={[
                  'Any amount of NSCLC component = combined',
                  'Most common: + squamous or adenocarcinoma',
                  'Report both components',
                  'Treatment usually follows SCLC protocol'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="carcinoid" className="space-y-4 mt-4">
            <ContentSection title="Pulmonary Carcinoids" icon={Activity}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="success">Better Prognosis</Badge>
                <Badge variant="secondary">Organoid Pattern</Badge>
              </div>

              <DiagramBox title="Organoid/Nested Pattern (Synthetic)" caption="Classic carcinoid architecture">
                <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
                  {Array(6).fill(0).map((_, i) => (
                    <div key={i} className="aspect-square rounded-lg bg-green-400/30 border-2 border-green-500/50 flex items-center justify-center">
                      <div className="grid grid-cols-2 gap-0.5">
                        {Array(4).fill(0).map((_, j) => (
                          <div key={j} className="w-2 h-2 rounded-full bg-green-600/60" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-2">Tumor nests separated by fibrovascular stroma</p>
              </DiagramBox>

              <ConceptCard
                title="Typical Carcinoid"
                description="Low-grade NE tumor"
                icon={Activity}
                color="bg-green-500"
                features={[
                  'Organoid, trabecular, or insular pattern',
                  'Uniform cells, round nuclei',
                  '"Salt and pepper" chromatin',
                  '< 2 mitoses per 2 mm²',
                  'NO necrosis',
                  '~90% 5-year survival'
                ]}
              />

              <ConceptCard
                title="Atypical Carcinoid"
                description="Intermediate-grade NE tumor"
                icon={Activity}
                color="bg-yellow-500"
                features={[
                  'Same architecture as typical',
                  '2-10 mitoses per 2 mm² OR',
                  'Necrosis (often punctate)',
                  'May have slightly more atypia',
                  '~60% 5-year survival'
                ]}
                pitfall="Even focal necrosis upgrades typical to atypical carcinoid"
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Typical vs Atypical: Quick Reference</h4>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Feature</th>
                        <th className="text-left p-2">Typical</th>
                        <th className="text-left p-2">Atypical</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-2">Mitoses/2mm²</td>
                        <td className="p-2 text-green-500">&lt;2</td>
                        <td className="p-2 text-yellow-500">2-10</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">Necrosis</td>
                        <td className="p-2 text-green-500">Absent</td>
                        <td className="p-2 text-yellow-500">Present (any)</td>
                      </tr>
                      <tr>
                        <td className="p-2">5-yr Survival</td>
                        <td className="p-2">~90%</td>
                        <td className="p-2">~60%</td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="lcnec" className="space-y-4 mt-4">
            <ContentSection title="Large Cell Neuroendocrine Carcinoma" icon={Activity}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">High-Grade</Badge>
                <Badge variant="warning">Large Cells + NE Features</Badge>
              </div>

              <ConceptCard
                title="LCNEC Features"
                description="High-grade carcinoma with NE morphology and IHC"
                icon={Activity}
                color="bg-orange-500"
                features={[
                  'Large cells (> SCLC, lower N:C ratio)',
                  'NE architecture (nests, rosettes, palisading)',
                  '> 10 mitoses per 2 mm²',
                  'Necrosis (often extensive)',
                  'NE IHC positive',
                  'Requires resection for definitive diagnosis'
                ]}
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Small Biopsy Limitation</strong>
                      <p className="text-sm mt-1">
                        Cannot definitively diagnose LCNEC on small biopsy. Use "NSCLC with NE
                        morphology" or "NSCLC, possible LCNEC" if suspicious.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="ddx" className="space-y-4 mt-4">
            <ContentSection title="NE Tumor Differential Approach" icon={AlertTriangle}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Step-by-Step Approach</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                      <strong className="text-blue-600 dark:text-blue-400">Step 1: Cell Size</strong>
                      <p className="text-sm mt-1">Small cells (SCLC) vs Large cells (carcinoid, LCNEC)</p>
                    </div>

                    <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                      <strong className="text-purple-600 dark:text-purple-400">Step 2: If Small - Look for</strong>
                      <ul className="text-sm mt-1 space-y-1">
                        <li>• Nuclear molding</li>
                        <li>• Crush artifact</li>
                        <li>• Very high mitotic rate</li>
                        <li>• Geographic necrosis</li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                      <strong className="text-green-600 dark:text-green-400">Step 3: If Large/Well-formed</strong>
                      <ul className="text-sm mt-1 space-y-1">
                        <li>• Count mitoses per 2mm²</li>
                        <li>• Look for necrosis</li>
                        <li>• &lt;2 mitoses, no necrosis = Typical carcinoid</li>
                        <li>• 2-10 mitoses OR necrosis = Atypical carcinoid</li>
                        <li>• &gt;10 mitoses + large cell = LCNEC</li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
                      <strong className="text-orange-600 dark:text-orange-400">Step 4: Confirm with IHC</strong>
                      <p className="text-sm mt-1">Synaptophysin, chromogranin, INSM1, Ki-67</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <ConceptCard
                title="Carcinoid vs SCLC - Key Distinctions"
                description="Critical to differentiate for treatment"
                features={[
                  'Carcinoid: Organized nests, uniform cells, low mitoses',
                  'SCLC: Sheets, nuclear molding, crush, high mitoses',
                  'Chromogranin often negative in SCLC',
                  'Ki-67: Carcinoid <20%, SCLC >50-80%',
                  'TTF-1 often positive in SCLC, variable in carcinoid'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* IHC Table */}
        <Card>
          <CardHeader>
            <CardTitle>Neuroendocrine IHC Panel</CardTitle>
          </CardHeader>
          <CardContent>
            <IHCTable markers={ihcMarkers} />
          </CardContent>
        </Card>

        {/* Quiz */}
        <Quiz title="Neuroendocrine Quiz" questions={neQuizQuestions} />
      </div>
    </Layout>
  )
}
