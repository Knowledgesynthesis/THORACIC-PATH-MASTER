import { Layout } from '@/components/Layout'
import { ContentSection, ConceptCard } from '@/components/ContentSection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertTriangle, AlertCircle } from 'lucide-react'

export function PitfallsPage() {
  return (
    <Layout title="Pitfalls & Mimics" showBack>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Dangerous Mimics & Common Pitfalls
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This module covers common diagnostic pitfalls in thoracic pathology.
              Recognizing these mimics can prevent critical errors.
            </p>
          </CardContent>
        </Card>

        <ContentSection title="Reactive vs Neoplastic" icon={AlertTriangle}>
          <Alert variant="warning">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Reactive Type II Pneumocytes vs Adenocarcinoma</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Reactive Type II cells can show marked atypia in DAD, infection, drug reaction</li>
                <li>• <strong>Clues for reactive:</strong> Clinical context, mixed cell population, preserved architecture</li>
                <li>• <strong>Clues for neoplastic:</strong> Mass lesion, crowded uniform cells, complex architecture</li>
                <li>• When in doubt, correlate clinically and consider repeat biopsy</li>
              </ul>
            </AlertDescription>
          </Alert>

          <Alert variant="warning">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Reactive Mesothelium vs Mesothelioma</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Reactive mesothelial cells can show significant atypia</li>
                <li>• Look for <strong>invasion</strong> into fat or lung parenchyma</li>
                <li>• Use <strong>BAP1 and MTAP IHC</strong> - loss supports mesothelioma</li>
                <li>• Consider <strong>p16 FISH</strong> if IHC inconclusive</li>
                <li>• Entrapment in fibrin/granulation tissue favors reactive</li>
              </ul>
            </AlertDescription>
          </Alert>

          <Alert variant="warning">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>AAH vs Lepidic Adenocarcinoma</AlertTitle>
            <AlertDescription>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• AAH: ≤5mm, mild-moderate atypia, no significant architectural complexity</li>
                <li>• AIS: &gt;5mm OR significant atypia, but still pure lepidic</li>
                <li>• Size matters: larger lesions more likely neoplastic</li>
                <li>• Atypia degree matters: high-grade = more likely AIS or invasive</li>
              </ul>
            </AlertDescription>
          </Alert>
        </ContentSection>

        <ContentSection title="Tumor Classification Pitfalls" icon={AlertTriangle}>
          <ConceptCard
            title="Carcinoid vs Small Cell Carcinoma"
            description="Critical distinction for treatment"
            icon={AlertTriangle}
            color="bg-red-500"
            features={[
              'SCLC: Nuclear molding, crush artifact, high mitoses',
              'Carcinoid: Organized nests, uniform nuclei, low mitoses',
              'Ki-67: Carcinoid <20%, SCLC typically >50%',
              'Chromogranin may be negative in SCLC',
              'When in doubt: additional tissue, NE panel + Ki-67'
            ]}
            pitfall="Missing SCLC delays appropriate chemotherapy"
          />

          <ConceptCard
            title="LCNEC vs Poorly Differentiated NSCLC"
            description="Cannot diagnose LCNEC on small biopsy"
            icon={AlertTriangle}
            color="bg-orange-500"
            features={[
              'LCNEC requires NE morphology + NE IHC + resection specimen',
              'On biopsy: "NSCLC with NE morphology, possible LCNEC"',
              'NE morphology: rosettes, nesting, palisading',
              'High mitotic rate required (>10/2mm²)'
            ]}
          />

          <ConceptCard
            title="Poorly Differentiated SCC vs Adenocarcinoma vs Large Cell"
            description="IHC is essential"
            icon={AlertTriangle}
            color="bg-amber-500"
            features={[
              'Cannot distinguish on morphology alone if poorly differentiated',
              'Use p40 vs TTF-1/Napsin A',
              'p40+/TTF-1- = Squamous',
              'p40-/TTF-1+ = Adenocarcinoma',
              'Both negative = Large cell carcinoma NOS',
              'Both positive = Consider adenosquamous or artifact'
            ]}
          />

          <ConceptCard
            title="Solid Adenocarcinoma vs Squamous vs Large Cell"
            description="Solid pattern requires proof of adenocarcinoma"
            features={[
              'Solid adenocarcinoma: needs mucin OR IHC proof',
              'Mucin: ≥5 cells with intracytoplasmic mucin in ≥2 HPF',
              'IHC: TTF-1+ or Napsin A+ confirms adenocarcinoma',
              'Without proof: cannot distinguish from large cell or poorly diff SCC'
            ]}
          />
        </ContentSection>

        <ContentSection title="Metastases & Mimics" icon={AlertTriangle}>
          <ConceptCard
            title="Primary Lung vs Metastatic Carcinoma"
            description="Always consider metastasis"
            icon={AlertTriangle}
            color="bg-purple-500"
            features={[
              'Clinical history is essential',
              'TTF-1 negative adenocarcinoma: consider metastasis',
              'Mucinous adenocarcinoma: rule out GI/pancreatic primary',
              'Clear cell morphology: consider RCC, other',
              'Multiple nodules: metastasis more likely than multiple primaries'
            ]}
          />

          <ConceptCard
            title="Thymoma vs Lymphoma"
            description="Both present in anterior mediastinum"
            features={[
              'Use cytokeratin to identify epithelial cells',
              'Thymoma: CK+ epithelial cells + TdT+ T-lymphocytes',
              'Lymphoma: No epithelial component, appropriate B or T markers',
              'If CK negative throughout: favor lymphoma',
              'Clinical: myasthenia gravis suggests thymoma'
            ]}
          />

          <ConceptCard
            title="Mesothelioma vs Metastatic Adenocarcinoma"
            description="Use appropriate IHC panel"
            features={[
              'Mesothelial markers: Calretinin, WT1, D2-40',
              'Carcinoma exclusion: CEA, MOC31, BerEP4',
              'Must be positive for 2+ mesothelial AND negative for 2+ carcinoma markers',
              'WT1 trap: also positive in ovarian serous carcinoma',
              'Clinical: asbestos exposure history helpful'
            ]}
          />
        </ContentSection>

        <ContentSection title="Small Biopsy Limitations" icon={AlertTriangle}>
          <Card className="bg-red-500/5 border-red-500/50">
            <CardHeader>
              <CardTitle className="text-base text-red-600 dark:text-red-400">
                What You Cannot Diagnose on Small Biopsy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>LCNEC:</strong> Use "NSCLC with NE features, possible LCNEC"</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>AIS/MIA:</strong> Cannot assess invasion or size on biopsy</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Adenocarcinoma pattern %:</strong> Report patterns seen, not percentages</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Typical vs Atypical carcinoid:</strong> Need full mitotic count, may miss focal necrosis</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span><strong>Biphasic mesothelioma:</strong> May only sample one component</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </ContentSection>

        <ContentSection title="Artifact Pitfalls" icon={AlertTriangle}>
          <ConceptCard
            title="Crush Artifact"
            description="Can mimic SCLC"
            features={[
              'Crushed NSCLC or lymphoid tissue can look like SCLC',
              'Look for preserved areas to assess true cytology',
              'IHC may be unreliable in crushed tissue',
              'Request additional tissue if all is crushed'
            ]}
          />

          <ConceptCard
            title="Cautery Artifact"
            description="Obscures morphology"
            features={[
              'Elongated, streaming nuclei',
              'Obscures cytologic detail',
              'May artificially increase N:C ratio',
              'Look for better preserved areas at margin'
            ]}
          />
        </ContentSection>
      </div>
    </Layout>
  )
}
