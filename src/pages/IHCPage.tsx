import { Layout } from '@/components/Layout'
import { ContentSection, IHCTable } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Microscope } from 'lucide-react'

const lungCarcinomaMarkers = [
  { marker: 'TTF-1', positive: ['Adenocarcinoma', 'SCLC'], negative: ['Squamous', 'Mesothelioma'], notes: 'Also thyroid' },
  { marker: 'Napsin A', positive: ['Adenocarcinoma'], negative: ['Squamous', 'SCLC'], notes: 'Cytoplasmic, granular' },
  { marker: 'p40', positive: ['Squamous'], negative: ['Adenocarcinoma', 'SCLC'], notes: 'Most specific for SCC' },
  { marker: 'p63', positive: ['Squamous'], negative: ['Adenocarcinoma'], notes: 'Sensitive, less specific' },
  { marker: 'CK5/6', positive: ['Squamous', 'Mesothelioma'], negative: ['Adenocarcinoma'], notes: 'High MW keratin' },
  { marker: 'CK7', positive: ['Adenocarcinoma', 'SCLC'], negative: ['Squamous (variable)'], notes: 'Useful for mets' },
]

const neuroendocrineMarkers = [
  { marker: 'Synaptophysin', positive: ['All NE tumors'], negative: ['Non-NE carcinomas'], notes: 'Most sensitive' },
  { marker: 'Chromogranin A', positive: ['Carcinoids'], negative: ['Some SCLC'], notes: 'May be weak in high-grade' },
  { marker: 'INSM1', positive: ['All NE tumors'], negative: ['Non-NE'], notes: 'Nuclear, very specific' },
  { marker: 'CD56', positive: ['NE tumors'], negative: ['Variable'], notes: 'Less specific' },
  { marker: 'Ki-67', positive: ['High in SCLC/LCNEC'], negative: ['Low in carcinoids'], notes: 'Prognostic' },
]

const mesotheliomMarkers = [
  { marker: 'Calretinin', positive: ['Mesothelioma'], negative: ['Carcinoma'], notes: 'Nuclear + cytoplasmic' },
  { marker: 'WT1', positive: ['Mesothelioma'], negative: ['Lung carcinoma'], notes: 'Nuclear' },
  { marker: 'D2-40', positive: ['Mesothelioma'], negative: ['Adenocarcinoma'], notes: 'Podoplanin' },
  { marker: 'BAP1', positive: ['Reactive'], negative: ['60% Mesothelioma'], notes: 'Loss = mesothelioma' },
  { marker: 'MTAP', positive: ['Reactive'], negative: ['40% Mesothelioma'], notes: 'Loss supports mesothelioma' },
]

const carcinomaExclusionMarkers = [
  { marker: 'CEA', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Polyclonal preferred' },
  { marker: 'MOC31', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'EpCAM' },
  { marker: 'BerEP4', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Sensitive' },
  { marker: 'Claudin-4', positive: ['Carcinoma'], negative: ['Mesothelioma'], notes: 'Tight junction' },
]

const metastaticWorkupMarkers = [
  { marker: 'TTF-1', positive: ['Lung', 'Thyroid'], negative: ['Most others'], notes: 'Primary lung marker' },
  { marker: 'GATA3', positive: ['Breast', 'Urothelial'], negative: ['Lung'], notes: 'Also salivary' },
  { marker: 'PAX8', positive: ['Ovary', 'Kidney', 'Thyroid'], negative: ['Lung'], notes: 'Mullerian, renal' },
  { marker: 'CDX2', positive: ['GI tract'], negative: ['Lung'], notes: 'Intestinal marker' },
  { marker: 'NKX3.1', positive: ['Prostate'], negative: ['Lung'], notes: 'Prostate specific' },
  { marker: 'ER/PR', positive: ['Breast', 'Gyn'], negative: ['Lung'], notes: 'Hormonal' },
]

export function IHCPage() {
  return (
    <Layout title="IHC Quick Reference" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Microscope className="h-5 w-5 text-amber-500" />
              High-Yield IHC Panels
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Quick reference for commonly used IHC panels in thoracic pathology.
              Use appropriate panels based on the differential diagnosis.
            </p>
          </CardContent>
        </Card>

        <Tabs defaultValue="lung">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="lung">Lung Carcinoma</TabsTrigger>
            <TabsTrigger value="ne">Neuroendocrine</TabsTrigger>
            <TabsTrigger value="meso">Mesothelioma</TabsTrigger>
            <TabsTrigger value="mets">Metastatic Workup</TabsTrigger>
          </TabsList>

          <TabsContent value="lung" className="space-y-4 mt-4">
            <ContentSection title="Adenocarcinoma vs Squamous" icon={Microscope}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Primary Panel</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={lungCarcinomaMarkers} />
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Diagnostic Algorithm</h4>
                  <div className="space-y-2 text-sm">
                    <div className="p-2 rounded bg-blue-500/10">
                      <strong>TTF-1+ and/or Napsin A+, p40-</strong> → Adenocarcinoma
                    </div>
                    <div className="p-2 rounded bg-orange-500/10">
                      <strong>p40+, TTF-1-, Napsin A-</strong> → Squamous cell carcinoma
                    </div>
                    <div className="p-2 rounded bg-slate-500/10">
                      <strong>All negative</strong> → Large cell carcinoma or consider NE markers
                    </div>
                    <div className="p-2 rounded bg-purple-500/10">
                      <strong>Double positive (rare)</strong> → Adenosquamous carcinoma or artifact
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="ne" className="space-y-4 mt-4">
            <ContentSection title="Neuroendocrine Panel" icon={Microscope}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">NE Markers</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={neuroendocrineMarkers} />
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Ki-67 Reference</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 rounded bg-green-500/10">
                      <span>Typical carcinoid</span>
                      <span className="font-medium">&lt;5%</span>
                    </div>
                    <div className="flex justify-between p-2 rounded bg-yellow-500/10">
                      <span>Atypical carcinoid</span>
                      <span className="font-medium">5-20%</span>
                    </div>
                    <div className="flex justify-between p-2 rounded bg-red-500/10">
                      <span>SCLC/LCNEC</span>
                      <span className="font-medium">&gt;40% (often &gt;70%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="meso" className="space-y-4 mt-4">
            <ContentSection title="Mesothelioma Workup" icon={Microscope}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Mesothelial Markers (2+ should be positive)</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={mesotheliomMarkers} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Carcinoma Exclusion (should be negative)</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={carcinomaExclusionMarkers} />
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Panel Approach</h4>
                  <ol className="space-y-1 text-sm list-decimal list-inside">
                    <li>Use at least 2 mesothelial markers</li>
                    <li>Use at least 2 carcinoma exclusion markers</li>
                    <li>Add BAP1 and MTAP for reactive vs mesothelioma</li>
                    <li>Consider p16 FISH if IHC indeterminate</li>
                  </ol>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="mets" className="space-y-4 mt-4">
            <ContentSection title="Metastatic Carcinoma Workup" icon={Microscope}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Site-of-Origin Markers</CardTitle>
                </CardHeader>
                <CardContent>
                  <IHCTable markers={metastaticWorkupMarkers} />
                </CardContent>
              </Card>

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">CK7/CK20 Patterns</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="p-2 rounded bg-blue-500/10">
                      <strong>CK7+/CK20-</strong>
                      <div className="text-xs text-muted-foreground">Lung, breast, ovary, pancreas</div>
                    </div>
                    <div className="p-2 rounded bg-green-500/10">
                      <strong>CK7-/CK20+</strong>
                      <div className="text-xs text-muted-foreground">Colorectal, Merkel</div>
                    </div>
                    <div className="p-2 rounded bg-purple-500/10">
                      <strong>CK7+/CK20+</strong>
                      <div className="text-xs text-muted-foreground">Urothelial, pancreas, mucinous</div>
                    </div>
                    <div className="p-2 rounded bg-slate-500/10">
                      <strong>CK7-/CK20-</strong>
                      <div className="text-xs text-muted-foreground">RCC, HCC, prostate, squamous</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
