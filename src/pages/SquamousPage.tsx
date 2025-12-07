import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox, IHCTable } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Quiz } from '@/components/Quiz'
import { Boxes, AlertTriangle } from 'lucide-react'

const squamousQuizQuestions = [
  {
    id: 'sq1',
    question: 'Which IHC marker is most specific for squamous differentiation?',
    options: ['CK7', 'TTF-1', 'p40', 'Napsin A'],
    correctIndex: 2,
    explanation: 'p40 (ΔNp63) is highly specific for squamous differentiation. p63 is sensitive but less specific. CK5/6 is also used but p40 is preferred.'
  },
  {
    id: 'sq2',
    question: 'Keratin pearls are pathognomonic for which pattern?',
    options: ['Well-differentiated SCC', 'Adenocarcinoma', 'Small cell carcinoma', 'Mesothelioma'],
    correctIndex: 0,
    explanation: 'Keratin pearls (whorled keratinization) are classic for well-differentiated squamous cell carcinoma.'
  },
  {
    id: 'sq3',
    question: 'A poorly differentiated NSCLC is p40+, TTF-1-. The diagnosis is:',
    options: ['Adenocarcinoma', 'Squamous cell carcinoma', 'Large cell carcinoma', 'Small cell carcinoma'],
    correctIndex: 1,
    explanation: 'p40 positivity with TTF-1 negativity supports squamous differentiation. The reverse (TTF-1+, p40-) supports adenocarcinoma.'
  }
]

const ihcMarkers = [
  { marker: 'p40', positive: ['Squamous'], negative: ['Adenocarcinoma', 'SCLC'], notes: 'Most specific' },
  { marker: 'p63', positive: ['Squamous'], negative: ['Adenocarcinoma'], notes: 'Sensitive, less specific' },
  { marker: 'CK5/6', positive: ['Squamous', 'Mesothelioma'], negative: ['Adenocarcinoma'], notes: 'High MW keratin' },
  { marker: 'TTF-1', positive: ['Adenocarcinoma'], negative: ['Squamous'], notes: 'Negative in SCC' },
]

export function SquamousPage() {
  return (
    <Layout title="Squamous Cell Carcinoma" showBack>
      <div className="space-y-6">
        {/* Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Boxes className="h-5 w-5 text-orange-500" />
              Lung Squamous Cell Carcinoma
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Second most common lung carcinoma. Strongly associated with smoking.
              Central location common. Look for keratinization and intercellular bridges.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="features">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="features">Key Features</TabsTrigger>
            <TabsTrigger value="variants">Variants</TabsTrigger>
            <TabsTrigger value="ihc">IHC</TabsTrigger>
            <TabsTrigger value="ddx">Differential</TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="space-y-4 mt-4">
            <ContentSection title="Morphologic Features" icon={Boxes}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">Central Location</Badge>
                <Badge variant="secondary">Smoking-Associated</Badge>
              </div>

              <DiagramBox title="Keratin Pearl (Synthetic)" caption="Concentric whorls of keratinization">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 rounded-full border-4 border-orange-400/60" />
                    <div className="absolute inset-3 rounded-full border-4 border-orange-500/60" />
                    <div className="absolute inset-6 rounded-full border-4 border-orange-600/60" />
                    <div className="absolute inset-9 rounded-full bg-orange-600/40" />
                  </div>
                  <p className="text-xs text-muted-foreground">Concentric keratin layers</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Keratinization"
                description="Brightly eosinophilic cytoplasm, keratin pearls"
                icon={Boxes}
                color="bg-orange-500"
                features={[
                  'Keratin pearls (whorled structures)',
                  'Individual cell keratinization',
                  'Bright pink/orange cytoplasm on H&E',
                  'More prominent in well-differentiated tumors'
                ]}
              />

              <DiagramBox title="Intercellular Bridges (Synthetic)" caption="Visible connections between cells">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center">
                        <div className="w-10 h-10 rounded bg-orange-300/40 border-2 border-orange-500/60" />
                        {i < 3 && <div className="w-2 h-1 bg-orange-500/60" />}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Spiny connections = desmosomes</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Intercellular Bridges"
                description="Visible connections between adjacent cells"
                icon={Boxes}
                color="bg-amber-500"
                features={[
                  '"Spiny" or "prickle" cell appearance',
                  'Represent desmosomes',
                  'Best seen at high power',
                  'May need to look carefully in biopsies'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="variants" className="space-y-4 mt-4">
            <ContentSection title="SCC Variants" icon={Boxes}>
              <ConceptCard
                title="Keratinizing SCC"
                description="Prominent keratin pearl formation"
                color="bg-orange-500"
                features={[
                  'Obvious keratin pearls',
                  'Well-differentiated morphology',
                  'Easy to recognize on H&E',
                  'IHC usually not needed'
                ]}
              />

              <ConceptCard
                title="Non-keratinizing SCC"
                description="Squamous morphology without prominent keratinization"
                color="bg-amber-500"
                features={[
                  'Sheet-like growth of polygonal cells',
                  'Intercellular bridges present',
                  'Individual cell keratinization only',
                  'May need IHC to confirm'
                ]}
              />

              <ConceptCard
                title="Basaloid SCC"
                description="Small cells with peripheral palisading"
                color="bg-red-500"
                features={[
                  'Small cells, high N:C ratio',
                  'Peripheral palisading',
                  'Central necrosis/comedo pattern',
                  'Must exclude small cell carcinoma',
                  'More aggressive behavior'
                ]}
                pitfall="Basaloid SCC can mimic small cell - use NE markers to distinguish"
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Poorly Differentiated SCC</strong>
                      <p className="text-sm mt-1">
                        May lack obvious keratinization or bridges. Use IHC: p40+, p63+, CK5/6+, TTF-1-.
                        Always exclude adenocarcinoma and small cell.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="ihc" className="space-y-4 mt-4">
            <ContentSection title="IHC Panel for Squamous Differentiation" icon={Boxes}>
              <IHCTable markers={ihcMarkers} />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Diagnostic Approach</h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Step 1:</strong> Look for morphologic evidence (keratin, bridges)</p>
                    <p><strong>Step 2:</strong> If poorly differentiated, use p40 and TTF-1</p>
                    <p><strong>Step 3:</strong> p40+/TTF-1- = Squamous; p40-/TTF-1+ = Adeno</p>
                    <p><strong>Step 4:</strong> If both negative, consider large cell NOS or other</p>
                  </div>
                </CardContent>
              </Card>

              <ConceptCard
                title="p40 vs p63"
                description="Both mark squamous, but p40 is more specific"
                features={[
                  'p63: Sensitive but may be + in some adenocarcinomas',
                  'p40: More specific for squamous',
                  'Use p40 as first-line',
                  'Both are nuclear markers'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="ddx" className="space-y-4 mt-4">
            <ContentSection title="Differential Diagnosis" icon={AlertTriangle}>
              <div className="space-y-4">
                <Card className="border-l-4 border-l-blue-500">
                  <CardContent className="pt-4">
                    <strong>vs. Adenocarcinoma (solid pattern)</strong>
                    <p className="text-sm text-muted-foreground mt-1">
                      Use p40 vs TTF-1/Napsin A. Solid adenocarcinoma must have mucin or IHC proof.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-red-500">
                  <CardContent className="pt-4">
                    <strong>vs. Small Cell Carcinoma</strong>
                    <p className="text-sm text-muted-foreground mt-1">
                      SCLC: smaller cells, nuclear molding, crush artifact, NE markers+.
                      Basaloid SCC can mimic - use synaptophysin, chromogranin.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="pt-4">
                    <strong>vs. Metastatic SCC</strong>
                    <p className="text-sm text-muted-foreground mt-1">
                      H&N, esophageal, cervical SCC can metastasize to lung.
                      Clinical history essential. HPV status may help in some cases.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardContent className="pt-4">
                    <strong>vs. Large Cell Carcinoma</strong>
                    <p className="text-sm text-muted-foreground mt-1">
                      Large cell is a diagnosis of exclusion - no squamous or glandular features,
                      and null IHC phenotype.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </ContentSection>
          </TabsContent>
        </Tabs>

        {/* Quiz */}
        <Quiz title="Squamous Carcinoma Quiz" questions={squamousQuizQuestions} />
      </div>
    </Layout>
  )
}
