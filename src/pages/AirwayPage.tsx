import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Wind, AlertTriangle } from 'lucide-react'

export function AirwayPage() {
  return (
    <Layout title="Airway Pathology" showBack>
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              This module covers non-neoplastic airway diseases and airway-centered lesions
              including chronic bronchitis, asthma, dysplasia, and carcinoids.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="chronic">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="chronic">Chronic Bronchitis</TabsTrigger>
            <TabsTrigger value="asthma">Asthma</TabsTrigger>
            <TabsTrigger value="dysplasia">Dysplasia</TabsTrigger>
            <TabsTrigger value="carcinoid">Carcinoids</TabsTrigger>
          </TabsList>

          <TabsContent value="chronic" className="space-y-4 mt-4">
            <ContentSection title="Chronic Bronchitis" icon={Wind}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">COPD Spectrum</Badge>
                <Badge variant="info">Clinical Definition</Badge>
              </div>

              <ConceptCard
                title="Key Features"
                description="Persistent productive cough ≥3 months/year for ≥2 years"
                icon={Wind}
                color="bg-cyan-500"
                features={[
                  'Goblet cell hyperplasia (metaplasia)',
                  'Submucosal gland hyperplasia',
                  'Reid index >0.5 (gland:wall ratio)',
                  'Basement membrane thickening',
                  'Chronic inflammation of mucosa',
                  'Squamous metaplasia may occur'
                ]}
              />

              <DiagramBox title="Reid Index (Synthetic)" caption="Ratio of gland thickness to wall thickness">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-48 h-16">
                    <div className="absolute inset-0 bg-slate-200/30 rounded" />
                    <div className="absolute top-0 left-0 right-0 h-2 bg-pink-400/60 rounded-t">
                      <span className="absolute -top-5 text-xs">Epithelium</span>
                    </div>
                    <div className="absolute top-4 left-0 right-0 h-6 bg-blue-400/40">
                      <span className="absolute top-1 left-2 text-xs">Glands</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-red-400/30 rounded-b">
                      <span className="absolute bottom-1 left-2 text-xs">Cartilage</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Normal Reid Index &lt;0.4; Chronic bronchitis &gt;0.5</p>
                </div>
              </DiagramBox>
            </ContentSection>
          </TabsContent>

          <TabsContent value="asthma" className="space-y-4 mt-4">
            <ContentSection title="Asthma" icon={Wind}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="warning">Eosinophilic Inflammation</Badge>
                <Badge variant="secondary">Reversible Obstruction</Badge>
              </div>

              <ConceptCard
                title="Airway Remodeling"
                description="Chronic structural changes in airways"
                icon={Wind}
                color="bg-amber-500"
                features={[
                  'Basement membrane thickening',
                  'Smooth muscle hypertrophy/hyperplasia',
                  'Goblet cell metaplasia',
                  'Mucus plugging',
                  'Subepithelial fibrosis',
                  'Eosinophilic infiltrate'
                ]}
              />

              <DiagramBox title="Asthmatic Airway (Synthetic)" caption="Thickened BM, smooth muscle hypertrophy, mucus">
                <div className="flex flex-col items-center gap-2">
                  <div className="relative w-40 h-40">
                    {/* Outer wall - smooth muscle */}
                    <div className="absolute inset-0 rounded-full border-8 border-pink-400/60" />
                    {/* Basement membrane */}
                    <div className="absolute inset-4 rounded-full border-4 border-amber-500/80" />
                    {/* Epithelium */}
                    <div className="absolute inset-8 rounded-full border-2 border-blue-400/60" />
                    {/* Mucus plug */}
                    <div className="absolute inset-12 rounded-full bg-green-400/40 flex items-center justify-center">
                      <span className="text-xs">Mucus</span>
                    </div>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 border-2 border-pink-400/60" />
                      Smooth muscle
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 border-2 border-amber-500/80" />
                      Thick BM
                    </span>
                  </div>
                </div>
              </DiagramBox>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Curschmann Spirals & Charcot-Leyden Crystals</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <strong>Curschmann spirals:</strong> Twisted mucus casts of small airways</li>
                    <li>• <strong>Charcot-Leyden crystals:</strong> Eosinophil breakdown products</li>
                    <li>• Both seen in sputum/BAL of asthmatics</li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="dysplasia" className="space-y-4 mt-4">
            <ContentSection title="Squamous Dysplasia" icon={AlertTriangle}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="warning">Precursor Lesion</Badge>
                <Badge variant="secondary">Smoking-Related</Badge>
              </div>

              <ConceptCard
                title="Squamous Metaplasia"
                description="Replacement of respiratory epithelium with squamous"
                features={[
                  'Response to chronic irritation/smoking',
                  'Not pre-malignant by itself',
                  'May have overlying dysplasia',
                  'Reversible if stimulus removed'
                ]}
              />

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Dysplasia Grading</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="p-2 rounded bg-green-500/10 border-l-4 border-l-green-500">
                      <strong>Mild Dysplasia</strong>
                      <p className="text-sm text-muted-foreground">Atypia limited to lower 1/3</p>
                    </div>
                    <div className="p-2 rounded bg-yellow-500/10 border-l-4 border-l-yellow-500">
                      <strong>Moderate Dysplasia</strong>
                      <p className="text-sm text-muted-foreground">Atypia in lower 2/3</p>
                    </div>
                    <div className="p-2 rounded bg-orange-500/10 border-l-4 border-l-orange-500">
                      <strong>Severe Dysplasia</strong>
                      <p className="text-sm text-muted-foreground">Atypia &gt;2/3, not full thickness</p>
                    </div>
                    <div className="p-2 rounded bg-red-500/10 border-l-4 border-l-red-500">
                      <strong>Carcinoma in Situ</strong>
                      <p className="text-sm text-muted-foreground">Full thickness atypia, BM intact</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <ConceptCard
                title="Atypical Adenomatous Hyperplasia (AAH)"
                description="Precursor for lung adenocarcinoma"
                icon={AlertTriangle}
                color="bg-amber-500"
                features={[
                  'Small (≤5mm) peripheral lesion',
                  'Type II cell proliferation',
                  'Mild-moderate atypia',
                  'Progression: AAH → AIS → MIA → Invasive',
                  'Ground glass on CT'
                ]}
                pitfall="AAH can be overdiagnosed - look for small size and mild atypia"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="carcinoid" className="space-y-4 mt-4">
            <ContentSection title="Bronchial Carcinoids" icon={Wind}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="success">Central Location</Badge>
                <Badge variant="info">NE Differentiation</Badge>
              </div>

              <ConceptCard
                title="Bronchial Carcinoid"
                description="Endobronchial presentation common"
                icon={Wind}
                color="bg-teal-500"
                features={[
                  'Often central/endobronchial',
                  '"Iceberg" lesion - larger extrabronchial component',
                  'May cause obstruction, pneumonia',
                  'Same morphology as peripheral carcinoids',
                  'Use same criteria for typical vs atypical'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Carcinoid Tumorlet</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Definition: NE proliferation &lt;5mm</li>
                    <li>• Often incidental finding</li>
                    <li>• Associated with chronic lung disease</li>
                    <li>• Multiple = diffuse idiopathic pulmonary NE cell hyperplasia (DIPNECH)</li>
                  </ul>
                </CardContent>
              </Card>

              <ConceptCard
                title="DIPNECH"
                description="Diffuse Idiopathic Pulmonary NE Cell Hyperplasia"
                features={[
                  'Multiple carcinoid tumorlets',
                  'NE cell hyperplasia in bronchioles',
                  'Constrictive bronchiolitis',
                  'Can cause obstructive symptoms',
                  'Associated with carcinoid development'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
