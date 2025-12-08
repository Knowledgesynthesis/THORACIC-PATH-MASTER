import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Dna, AlertTriangle } from 'lucide-react'

export function MolecularPage() {
  return (
    <Layout title="Molecular Markers" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Dna className="h-5 w-5 text-violet-500" />
              Thoracic Molecular Pathology
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Conceptual overview of molecular alterations in thoracic tumors.
              These are for educational understanding only, not clinical use.
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-500/50 bg-yellow-500/5">
          <CardContent className="pt-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-yellow-600 dark:text-yellow-400">Educational Only</strong>
                <p className="text-sm mt-1">
                  Molecular markers and their clinical implications change rapidly.
                  This content is for conceptual learning only, not for treatment decisions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="adenocarcinoma">
          <TabsList className="w-full flex-wrap h-auto gap-1 p-1">
            <TabsTrigger value="adenocarcinoma">Adenocarcinoma</TabsTrigger>
            <TabsTrigger value="squamous">Squamous</TabsTrigger>
            <TabsTrigger value="sclc">SCLC</TabsTrigger>
            <TabsTrigger value="mesothelioma">Mesothelioma</TabsTrigger>
          </TabsList>

          <TabsContent value="adenocarcinoma" className="space-y-4 mt-4">
            <ContentSection title="Lung Adenocarcinoma Molecular Landscape" icon={Dna}>
              <ConceptCard
                title="EGFR Mutations"
                description="Common in non-smokers, Asian populations"
                icon={Dna}
                color="bg-blue-500"
                features={[
                  'Exon 19 deletions most common',
                  'L858R point mutation (exon 21)',
                  'Associated with lepidic pattern',
                  'Non-smokers, Asian descent, females',
                  'Conceptually important for targeted therapy'
                ]}
              />

              <ConceptCard
                title="ALK Rearrangements"
                description="~5% of lung adenocarcinomas"
                icon={Dna}
                color="bg-green-500"
                features={[
                  'EML4-ALK most common fusion',
                  'Young patients, light/never smokers',
                  'Signet ring or mucinous morphology',
                  'Detected by FISH or IHC (ALK D5F3)',
                  'Solid pattern with mucin common'
                ]}
              />

              <ConceptCard
                title="KRAS Mutations"
                description="Most common mutation in Western populations"
                icon={Dna}
                color="bg-amber-500"
                features={[
                  '~25-30% of adenocarcinomas',
                  'G12C most common mutation',
                  'Associated with smoking',
                  'Generally mutually exclusive with EGFR',
                  'Invasive mucinous adenocarcinoma common'
                ]}
              />

              <ConceptCard
                title="ROS1 Rearrangements"
                description="~1-2% of adenocarcinomas"
                features={[
                  'Similar demographics to ALK',
                  'Young, non-smokers',
                  'Detected by FISH, IHC, or NGS',
                  'Various fusion partners'
                ]}
              />

              <ConceptCard
                title="RET Fusions"
                description="~1-2% of adenocarcinomas"
                features={[
                  'Never/light smokers',
                  'Various fusion partners (KIF5B common)',
                  'No specific morphologic features',
                  'Detected by FISH or NGS'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Other Alterations (Brief Mention)</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <strong>BRAF:</strong> V600E and non-V600E (~2-4%)</li>
                    <li>• <strong>MET:</strong> Exon 14 skipping, amplification</li>
                    <li>• <strong>HER2:</strong> Mutations and amplification</li>
                    <li>• <strong>NTRK:</strong> Rare fusions, agnostic biomarker</li>
                  </ul>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="squamous" className="space-y-4 mt-4">
            <ContentSection title="Squamous Cell Carcinoma Molecular" icon={Dna}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Key Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Fewer targetable alterations than adenocarcinoma</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>High mutation burden (smoking-associated)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>EGFR/ALK mutations rare (consider adenosquamous if present)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <ConceptCard
                title="Common Alterations"
                description="Different molecular landscape than adenocarcinoma"
                features={[
                  'TP53 mutations very common (~80%)',
                  'PIK3CA mutations (~10%)',
                  'FGFR1 amplification (~20%)',
                  'SOX2 amplification',
                  'CDKN2A loss',
                  'EGFR/ALK alterations rare (<5%)'
                ]}
              />

              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-yellow-600 dark:text-yellow-400">Important Concept</strong>
                      <p className="text-sm mt-1">
                        If EGFR or ALK is positive in a "squamous" tumor, reconsider diagnosis.
                        May be adenosquamous or poorly differentiated adenocarcinoma.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="sclc" className="space-y-4 mt-4">
            <ContentSection title="Small Cell Lung Carcinoma" icon={Dna}>
              <ConceptCard
                title="Molecular Features"
                description="Distinct from NSCLC molecular landscape"
                icon={Dna}
                color="bg-red-500"
                features={[
                  'Nearly universal TP53 inactivation',
                  'RB1 loss (hallmark)',
                  'NOTCH pathway alterations',
                  'MYC family amplification (~20%)',
                  'High tumor mutation burden',
                  'DLL3 expression (therapeutic target concept)'
                ]}
              />

              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-2">Key Concept</h4>
                  <p className="text-sm">
                    SCLC is characterized by bi-allelic inactivation of TP53 and RB1.
                    This is unlike NSCLC which typically has one or the other.
                    Targetable mutations like EGFR/ALK are very rare.
                  </p>
                </CardContent>
              </Card>
            </ContentSection>
          </TabsContent>

          <TabsContent value="mesothelioma" className="space-y-4 mt-4">
            <ContentSection title="Mesothelioma Molecular" icon={Dna}>
              <ConceptCard
                title="BAP1"
                description="Most commonly altered gene in mesothelioma"
                icon={Dna}
                color="bg-indigo-500"
                features={[
                  'Tumor suppressor on chromosome 3p21',
                  'Loss in ~60% of mesotheliomas',
                  'IHC loss correlates with mutation',
                  'Used to distinguish reactive from neoplastic',
                  'Germline mutations → familial cancer syndrome'
                ]}
              />

              <ConceptCard
                title="CDKN2A/p16"
                description="Commonly deleted in mesothelioma"
                features={[
                  'Homozygous deletion in ~45% of mesotheliomas',
                  'Detected by FISH (p16)',
                  'MTAP IHC as surrogate marker',
                  'Helps distinguish reactive from neoplastic',
                  'More common in sarcomatoid type'
                ]}
              />

              <ConceptCard
                title="Other Alterations"
                description="Additional molecular features"
                features={[
                  'NF2 mutations (~40%)',
                  'TP53 mutations (~20%)',
                  'SETD2 mutations',
                  'Low tumor mutation burden (unlike NSCLC)'
                ]}
              />
            </ContentSection>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
