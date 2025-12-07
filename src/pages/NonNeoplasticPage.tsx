import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Cigarette, Bug, Droplets, Wind } from 'lucide-react'

export function NonNeoplasticPage() {
  return (
    <Layout title="Non-Neoplastic Lung Disease" showBack>
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              Beyond ILD patterns, this module covers smoking-related injuries, infections,
              vasculitides, and other non-neoplastic lung pathology.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="smoking">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="smoking">Smoking-Related</TabsTrigger>
            <TabsTrigger value="infection">Infections</TabsTrigger>
            <TabsTrigger value="vasculitis">Vasculitides</TabsTrigger>
            <TabsTrigger value="eosinophilic">Eosinophilic</TabsTrigger>
          </TabsList>

          <TabsContent value="smoking" className="space-y-4 mt-4">
            <ContentSection title="Smoking-Related Lung Injuries" icon={Cigarette}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="warning">Pigmented Macrophages</Badge>
                <Badge variant="secondary">Bronchiolocentric</Badge>
              </div>

              <ConceptCard
                title="Respiratory Bronchiolitis (RB)"
                description="Pigmented macrophages in respiratory bronchioles"
                icon={Cigarette}
                color="bg-amber-600"
                features={[
                  'Tan-brown "smoker\'s macrophages"',
                  'Centered on respiratory bronchioles',
                  'Usually asymptomatic',
                  'Very common in smokers'
                ]}
              />

              <ConceptCard
                title="RB-ILD"
                description="When RB causes symptomatic ILD"
                features={[
                  'Same histology as RB but symptomatic',
                  'Ground glass on imaging',
                  'Improves with smoking cessation',
                  'Better prognosis than IPF'
                ]}
              />

              <ConceptCard
                title="Desquamative Interstitial Pneumonia (DIP)"
                description="Diffuse alveolar filling by macrophages"
                icon={Wind}
                color="bg-orange-500"
                features={[
                  'Alveolar spaces filled with macrophages',
                  'More diffuse than RB',
                  'Uniform involvement',
                  'Associated with smoking (90%)',
                  'Better prognosis than UIP'
                ]}
              />

              <DiagramBox title="DIP Pattern (Synthetic)" caption="Uniform filling of alveoli with macrophages">
                <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
                  {Array(9).fill(0).map((_, i) => (
                    <div key={i} className="aspect-square rounded-full bg-amber-500/30 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-amber-600/60" />
                    </div>
                  ))}
                </div>
                <p className="text-xs mt-2 text-muted-foreground">Each circle = macrophage-filled alveolus</p>
              </DiagramBox>

              <ConceptCard
                title="Langerhans Cell Histiocytosis (PLCH)"
                description="Stellate nodules with Langerhans cells"
                icon={Wind}
                color="bg-yellow-500"
                features={[
                  'Stellate/irregular nodules',
                  'Langerhans cells (grooved nuclei, CD1a+, S100+)',
                  'Upper/mid zone predominance',
                  'Can cavitate',
                  'Almost exclusively in smokers'
                ]}
                pitfall="Stellate nodules + smoker = think PLCH"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="infection" className="space-y-4 mt-4">
            <ContentSection title="Infectious Patterns" icon={Bug}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Pattern-Based Approach</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3">
                    <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                      <strong className="text-blue-600 dark:text-blue-400">Viral Pattern</strong>
                      <p className="text-sm mt-1">Interstitial inflammation, viral cytopathic effect (inclusions)</p>
                      <p className="text-xs text-muted-foreground mt-1">Examples: CMV (owl's eye), HSV, Adenovirus (smudge cells)</p>
                    </div>

                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                      <strong className="text-green-600 dark:text-green-400">Bacterial Pattern</strong>
                      <p className="text-sm mt-1">Neutrophilic infiltrate, consolidation, necrosis</p>
                      <p className="text-xs text-muted-foreground mt-1">May see organisms on Gram stain</p>
                    </div>

                    <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                      <strong className="text-purple-600 dark:text-purple-400">Fungal Pattern</strong>
                      <p className="text-sm mt-1">Granulomatous inflammation or angioinvasive necrosis</p>
                      <p className="text-xs text-muted-foreground mt-1">GMS, PAS stains helpful; size/shape matters</p>
                    </div>

                    <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
                      <strong className="text-orange-600 dark:text-orange-400">Mycobacterial Pattern</strong>
                      <p className="text-sm mt-1">Necrotizing granulomas (caseating)</p>
                      <p className="text-xs text-muted-foreground mt-1">AFB stain; TB vs NTM clinically</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <ConceptCard
                title="Fungal Morphology Quick Reference"
                description="Size and features help identify organism"
                features={[
                  'Aspergillus: septate hyphae, 45° branching',
                  'Mucor/Rhizopus: broad, pauciseptate, 90° branching',
                  'Candida: pseudohyphae + yeast',
                  'Cryptococcus: narrow-based budding, mucicarmine+',
                  'Histoplasma: small (2-4μm) intracellular yeast',
                  'Blastomycosis: broad-based budding (8-15μm)',
                  'Coccidioidomycosis: spherules with endospores'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="vasculitis" className="space-y-4 mt-4">
            <ContentSection title="Pulmonary Vasculitides" icon={Droplets}>
              <ConceptCard
                title="Granulomatosis with Polyangiitis (GPA)"
                description="Formerly Wegener's - necrotizing granulomas + vasculitis"
                icon={Droplets}
                color="bg-red-500"
                features={[
                  'Geographic/serpiginous necrosis',
                  'Granulomatous inflammation',
                  'Vasculitis of small-medium vessels',
                  'Upper and lower respiratory involvement',
                  'c-ANCA/PR3 positive (usually)'
                ]}
                pitfall="Geographic necrosis pattern is key - looks like a map"
              />

              <ConceptCard
                title="Eosinophilic Granulomatosis with Polyangiitis (EGPA)"
                description="Formerly Churg-Strauss - asthma + eosinophilia + vasculitis"
                icon={Droplets}
                color="bg-pink-500"
                features={[
                  'Tissue eosinophilia prominent',
                  'Necrotizing vasculitis',
                  'Extravascular granulomas',
                  'History of asthma/allergic disease',
                  'p-ANCA/MPO may be positive'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="eosinophilic" className="space-y-4 mt-4">
            <ContentSection title="Eosinophilic Lung Disease" icon={Wind}>
              <ConceptCard
                title="Acute Eosinophilic Pneumonia"
                description="Rapid onset with eosinophilic DAD pattern"
                features={[
                  'Acute respiratory failure',
                  'Eosinophils in alveoli and interstitium',
                  'DAD pattern with eosinophils',
                  'Often idiopathic or drug-related',
                  'Responds to steroids'
                ]}
              />

              <ConceptCard
                title="Chronic Eosinophilic Pneumonia"
                description="Peripheral consolidation with eosinophils"
                features={[
                  '"Photographic negative of pulmonary edema"',
                  'Peripheral airspace filling',
                  'Eosinophils + macrophages',
                  'May have organizing pneumonia features',
                  'Excellent steroid response'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Causes of Pulmonary Eosinophilia</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Drugs (NSAIDs, antibiotics, many others)</li>
                    <li>• Parasites (Ascaris, Strongyloides, etc.)</li>
                    <li>• Fungi (ABPA - Aspergillus)</li>
                    <li>• Idiopathic</li>
                    <li>• EGPA</li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
