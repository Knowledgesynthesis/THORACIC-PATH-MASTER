import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard, DiagramBox } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { GitBranch, AlertTriangle } from 'lucide-react'

export function MesenchymalPage() {
  return (
    <Layout title="Mesenchymal Tumors" showBack>
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              Primary mesenchymal tumors of the lung are rare. This module covers the key entities
              you may encounter: solitary fibrous tumor, PEComa, and synovial sarcoma.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="sft">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="sft">Solitary Fibrous Tumor</TabsTrigger>
            <TabsTrigger value="pecoma">PEComa</TabsTrigger>
            <TabsTrigger value="synovial">Synovial Sarcoma</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>

          <TabsContent value="sft" className="space-y-4 mt-4">
            <ContentSection title="Solitary Fibrous Tumor (SFT)" icon={GitBranch}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">STAT6 Positive</Badge>
                <Badge variant="secondary">NAB2-STAT6 Fusion</Badge>
              </div>

              <DiagramBox title="SFT Pattern (Synthetic)" caption="Patternless pattern with staghorn vessels">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-48 h-32 bg-blue-200/20 rounded-lg overflow-hidden">
                    {/* Spindle cells */}
                    <div className="absolute inset-0 opacity-50">
                      {Array(10).fill(0).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-8 bg-blue-400/60 rounded"
                          style={{
                            left: `${10 + i * 10}%`,
                            top: `${20 + (i % 3) * 20}%`,
                            transform: `rotate(${45 + i * 15}deg)`
                          }}
                        />
                      ))}
                    </div>
                    {/* Staghorn vessel */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-8 border-4 border-red-400/60 rounded-full" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Bland spindle cells + branching vessels</p>
                </div>
              </DiagramBox>

              <ConceptCard
                title="Key Features"
                description="Fibroblastic tumor with characteristic vessels"
                icon={GitBranch}
                color="bg-blue-500"
                features={[
                  '"Patternless pattern" - alternating cellularity',
                  'Bland spindle cells',
                  'Staghorn (hemangiopericytoma-like) vessels',
                  'Collagenous stroma',
                  'STAT6 nuclear positive (diagnostic)',
                  'CD34 often positive'
                ]}
              />

              <ConceptCard
                title="Malignant SFT Features"
                description="Risk stratification matters"
                features={[
                  'High cellularity',
                  'Mitoses ≥4/10 HPF',
                  'Necrosis',
                  'Size >10cm (pleural) or >5cm (other)',
                  'Nuclear atypia',
                  'Use risk models for prognosis'
                ]}
                pitfall="Even 'benign' SFT can recur - complete resection is key"
              />
            </ContentSection>
          </TabsContent>

          <TabsContent value="pecoma" className="space-y-4 mt-4">
            <ContentSection title="PEComa (Perivascular Epithelioid Cell Tumor)" icon={GitBranch}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="info">HMB-45 Positive</Badge>
                <Badge variant="secondary">mTOR Pathway</Badge>
              </div>

              <ConceptCard
                title="Key Features"
                description="Perivascular epithelioid cells with melanocytic markers"
                icon={GitBranch}
                color="bg-purple-500"
                features={[
                  'Epithelioid to spindle cells',
                  'Clear to eosinophilic cytoplasm',
                  'Perivascular arrangement',
                  'HMB-45 and/or Melan-A positive',
                  'SMA often positive',
                  'Associated with TSC (tuberous sclerosis)'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">PEComa Family</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Angiomyolipoma (kidney)</li>
                    <li>• LAM (lymphangioleiomyomatosis)</li>
                    <li>• Clear cell sugar tumor (lung)</li>
                    <li>• PEComa NOS</li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="synovial" className="space-y-4 mt-4">
            <ContentSection title="Synovial Sarcoma" icon={GitBranch}>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="destructive">Malignant</Badge>
                <Badge variant="info">SS18 Rearrangement</Badge>
              </div>

              <ConceptCard
                title="Key Features"
                description="Biphasic or monophasic spindle cell sarcoma"
                icon={GitBranch}
                color="bg-red-500"
                features={[
                  'Biphasic: epithelial + spindle components',
                  'Monophasic: spindle cells only (more common in lung)',
                  'Uniform spindle cells in fascicles',
                  'Hemangiopericytoma-like vessels',
                  'SS18 (SYT) rearrangement diagnostic',
                  'TLE1 positive (sensitive but not specific)',
                  'Focal EMA/cytokeratin positivity'
                ]}
                pitfall="Monophasic SS can mimic other spindle cell tumors - use TLE1 and molecular"
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Primary vs Metastatic</strong>
                      <p className="text-sm mt-1">
                        Most pulmonary synovial sarcomas are primary. However, always consider
                        metastasis from extremity. Clinical correlation essential.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="other" className="space-y-4 mt-4">
            <ContentSection title="Other Mesenchymal Tumors" icon={GitBranch}>
              <ConceptCard
                title="Inflammatory Myofibroblastic Tumor (IMT)"
                description="Myofibroblastic proliferation with inflammation"
                features={[
                  'Spindle cells in myxoid/collagenous stroma',
                  'Plasma cells and lymphocytes prominent',
                  'ALK positive in ~50%',
                  'More common in children/young adults',
                  'Generally indolent but can recur'
                ]}
              />

              <ConceptCard
                title="Pulmonary Hamartoma"
                description="Most common benign lung tumor"
                features={[
                  'Cartilage (usually predominant)',
                  'Fat, smooth muscle, epithelial clefts',
                  'Well-circumscribed "coin lesion"',
                  'Clefts lined by respiratory epithelium',
                  'Popcorn calcification on imaging'
                ]}
              />

              <ConceptCard
                title="Sarcomatoid Carcinoma"
                description="Carcinoma with sarcomatoid differentiation"
                features={[
                  'Pleomorphic carcinoma: spindle/giant cells + carcinoma',
                  'Carcinosarcoma: carcinoma + heterologous sarcoma',
                  'Pulmonary blastoma: fetal adenocarcinoma + sarcoma',
                  'Epithelial markers positive (at least focally)',
                  'Poor prognosis'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
