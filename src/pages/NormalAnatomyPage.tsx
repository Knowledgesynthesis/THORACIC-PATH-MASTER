import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Circle, Layers, GitBranch, Wind } from 'lucide-react'

export function NormalAnatomyPage() {
  return (
    <Layout title="Normal Thoracic Anatomy" showBack>
      <div className="space-y-6">
        {/* Introduction */}
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              Understanding normal thoracic anatomy is foundational for recognizing pathologic patterns.
              This module covers the key structures you'll encounter during thoracic signout.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="lung">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="lung">Lung Parenchyma</TabsTrigger>
            <TabsTrigger value="airway">Airways</TabsTrigger>
            <TabsTrigger value="pleura">Pleura</TabsTrigger>
            <TabsTrigger value="mediastinum">Mediastinum</TabsTrigger>
          </TabsList>

          <TabsContent value="lung" className="space-y-4 mt-4">
            <ContentSection title="Alveolar Architecture" icon={Circle}>
              <DiagramBox title="Alveolar Unit (Synthetic Diagram)" caption="Type I and II pneumocytes line alveolar walls">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-48 h-48">
                    {/* Alveolar diagram */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full border-4 border-dashed border-primary/50 flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">Air Space</span>
                      </div>
                    </div>
                    {/* Type I cells */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-2 bg-blue-400 rounded" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-2 bg-blue-400 rounded" />
                    {/* Type II cells */}
                    <div className="absolute top-1/2 left-2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full" />
                    <div className="absolute top-1/2 right-2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full" />
                    {/* Capillary */}
                    <div className="absolute bottom-8 right-8 w-8 h-2 bg-red-400 rounded-full" />
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-2 bg-blue-400 rounded" />
                      <span>Type I</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-green-400 rounded-full" />
                      <span>Type II</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-2 bg-red-400 rounded-full" />
                      <span>Capillary</span>
                    </div>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Type I Pneumocytes"
                description="Thin, flat epithelial cells covering ~95% of alveolar surface"
                icon={Layers}
                color="bg-blue-500"
                features={[
                  'Gas exchange surface',
                  'Cannot regenerate - replaced by Type II',
                  'Vulnerable to injury'
                ]}
              />

              <ConceptCard
                title="Type II Pneumocytes"
                description="Cuboidal cells at alveolar corners, ~5% of surface area"
                icon={Circle}
                color="bg-green-500"
                features={[
                  'Produce surfactant',
                  'Progenitor cells for Type I',
                  'May show reactive atypia in injury'
                ]}
                pitfall="Reactive Type II cells can mimic adenocarcinoma - look for context!"
              />
            </ContentSection>

            <ContentSection title="Interstitium" icon={Layers}>
              <ConceptCard
                title="Normal Interstitium"
                description="Thin supporting tissue between alveoli and capillaries"
                features={[
                  'Contains fibroblasts, sparse collagen',
                  'Normally inconspicuous on H&E',
                  'Thickening = interstitial lung disease'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="airway" className="space-y-4 mt-4">
            <ContentSection title="Bronchial Tree" icon={GitBranch}>
              <DiagramBox title="Airway Hierarchy (Synthetic)" caption="Progressive decrease in cartilage, increase in smooth muscle">
                <div className="flex flex-col items-center gap-2 w-full max-w-xs">
                  <div className="w-full p-2 bg-primary/20 rounded text-center text-sm">
                    <strong>Trachea/Main Bronchi</strong>
                    <div className="text-xs text-muted-foreground">C-shaped cartilage</div>
                  </div>
                  <div className="w-1 h-4 bg-muted" />
                  <div className="w-4/5 p-2 bg-primary/15 rounded text-center text-sm">
                    <strong>Lobar/Segmental Bronchi</strong>
                    <div className="text-xs text-muted-foreground">Cartilage plates</div>
                  </div>
                  <div className="w-1 h-4 bg-muted" />
                  <div className="w-3/5 p-2 bg-primary/10 rounded text-center text-sm">
                    <strong>Bronchioles</strong>
                    <div className="text-xs text-muted-foreground">No cartilage, Clara cells</div>
                  </div>
                  <div className="w-1 h-4 bg-muted" />
                  <div className="w-2/5 p-2 bg-primary/5 rounded text-center text-sm">
                    <strong>Respiratory Bronchioles</strong>
                    <div className="text-xs text-muted-foreground">Alveolar outpouchings</div>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Bronchial Epithelium"
                description="Pseudostratified ciliated columnar with goblet cells"
                icon={Wind}
                color="bg-cyan-500"
                features={[
                  'Mucociliary escalator function',
                  'Basal cells are reserve/stem cells',
                  'Neuroendocrine cells scattered throughout'
                ]}
              />

              <ConceptCard
                title="Bronchioles"
                description="Airways <2mm without cartilage"
                features={[
                  'Clara (club) cells present',
                  'No goblet cells in terminal bronchioles',
                  'Site of small airway disease'
                ]}
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="pleura" className="space-y-4 mt-4">
            <ContentSection title="Pleural Surfaces" icon={Layers}>
              <ConceptCard
                title="Mesothelial Lining"
                description="Single layer of flat mesothelial cells"
                features={[
                  'Visceral pleura covers lung',
                  'Parietal pleura lines chest wall',
                  'Mesothelial cells have microvilli',
                  'Can show reactive hyperplasia'
                ]}
                pitfall="Reactive mesothelial hyperplasia can mimic mesothelioma"
              />

              <DiagramBox title="Pleural Layers (Synthetic)" caption="Visceral and parietal layers with pleural space">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="w-16 h-32 bg-blue-400/30 rounded-l-full border-r-4 border-primary flex items-center justify-center">
                      <span className="text-xs rotate-90">Lung</span>
                    </div>
                    <span className="text-xs mt-1 block">Visceral</span>
                  </div>
                  <div className="w-4 h-32 bg-muted/50 flex items-center justify-center">
                    <span className="text-xs rotate-90 whitespace-nowrap">Space</span>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-32 bg-slate-400/30 border-l-4 border-primary flex items-center justify-center">
                      <span className="text-xs rotate-90">Wall</span>
                    </div>
                    <span className="text-xs mt-1 block">Parietal</span>
                  </div>
                </div>
              </DiagramBox>
            </ContentSection>
          </TabsContent>

          <TabsContent value="mediastinum" className="space-y-4 mt-4">
            <ContentSection title="Mediastinal Compartments" icon={Layers}>
              <DiagramBox title="Mediastinal Zones (Synthetic)" caption="Anterior, middle, and posterior compartments">
                <div className="flex flex-col gap-2 w-full max-w-sm">
                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-pink-400/20 rounded text-center">
                      <strong className="text-sm">Anterior</strong>
                      <div className="text-xs text-muted-foreground mt-1">
                        Thymus, thyroid, germ cells
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-purple-400/20 rounded text-center">
                      <strong className="text-sm">Middle</strong>
                      <div className="text-xs text-muted-foreground mt-1">
                        Heart, great vessels, lymph nodes
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 p-3 bg-indigo-400/20 rounded text-center">
                      <strong className="text-sm">Posterior</strong>
                      <div className="text-xs text-muted-foreground mt-1">
                        Esophagus, nerves, spine
                      </div>
                    </div>
                  </div>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Thymus"
                description="Anterior mediastinum, involutes with age"
                features={[
                  'Cortex: immature T cells',
                  'Medulla: mature T cells + Hassall corpuscles',
                  'Hassall corpuscles = keratinized whorls',
                  'Site of thymomas and thymic carcinomas'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
