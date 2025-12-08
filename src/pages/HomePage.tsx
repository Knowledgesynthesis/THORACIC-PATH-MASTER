import { Layout } from '@/components/Layout'
import { ModuleCard } from '@/components/ModuleCard'
import {
  Stethoscope,
  Wind,
  Microscope,
  Activity,
  Target,
  Layers,
  GitBranch,
  Dna,
  AlertTriangle,
  FolderOpen,
  BookOpen,
  CircleDot,
  Boxes,
  FlaskConical
} from 'lucide-react'

const modules = [
  {
    title: 'Normal Anatomy',
    description: 'Thoracic structures: alveoli, bronchi, vessels, pleura, thymus, mediastinum',
    icon: Stethoscope,
    href: '/normal',
    color: 'bg-slate-500',
    badge: 'Foundation'
  },
  {
    title: 'Interstitial Lung Disease',
    description: 'ILD patterns: UIP, NSIP, OP, DAD, HP, sarcoidosis',
    icon: Layers,
    href: '/ild',
    color: 'bg-blue-500'
  },
  {
    title: 'Non-Neoplastic',
    description: 'Smoking-related, infections, vasculitides, acute lung injury',
    icon: Wind,
    href: '/non-neoplastic',
    color: 'bg-cyan-500'
  },
  {
    title: 'Adenocarcinoma',
    description: 'Lepidic, acinar, papillary, micropapillary, solid patterns',
    icon: CircleDot,
    href: '/adenocarcinoma',
    color: 'bg-purple-500',
    badge: 'Core'
  },
  {
    title: 'Squamous Carcinoma',
    description: 'Keratin pearls, intercellular bridges, p40/p63',
    icon: Boxes,
    href: '/squamous',
    color: 'bg-orange-500',
    badge: 'Core'
  },
  {
    title: 'Neuroendocrine',
    description: 'Small cell, carcinoids, LCNEC, nuclear molding patterns',
    icon: Activity,
    href: '/neuroendocrine',
    color: 'bg-red-500',
    badge: 'Core'
  },
  {
    title: 'Mesenchymal Tumors',
    description: 'SFT, PEComa, synovial sarcoma patterns',
    icon: GitBranch,
    href: '/mesenchymal',
    color: 'bg-emerald-500'
  },
  {
    title: 'Pleura',
    description: 'Mesothelioma types, reactive vs neoplastic pleura',
    icon: Layers,
    href: '/pleura',
    color: 'bg-indigo-500'
  },
  {
    title: 'Mediastinum',
    description: 'Thymus, germ cell tumors, cysts, lymphomas',
    icon: Target,
    href: '/mediastinum',
    color: 'bg-pink-500'
  },
  {
    title: 'Airway Pathology',
    description: 'Bronchitis, asthma, dysplasia, carcinoids',
    icon: Wind,
    href: '/airway',
    color: 'bg-teal-500'
  },
  {
    title: 'IHC Markers',
    description: 'TTF-1, p40, synaptophysin, calretinin panels',
    icon: Microscope,
    href: '/ihc',
    color: 'bg-amber-500',
    badge: 'High-Yield'
  },
  {
    title: 'Molecular Markers',
    description: 'EGFR, ALK, KRAS, ROS1, RET concepts',
    icon: Dna,
    href: '/molecular',
    color: 'bg-violet-500',
    badge: 'High-Yield'
  },
  {
    title: 'Pitfalls & Mimics',
    description: 'Dangerous mimics and common diagnostic traps',
    icon: AlertTriangle,
    href: '/pitfalls',
    color: 'bg-yellow-500',
    badge: 'Critical'
  },
  {
    title: 'Case Bank',
    description: 'Synthetic integrated cases with reasoning',
    icon: FolderOpen,
    href: '/cases',
    color: 'bg-rose-500'
  },
  {
    title: 'Assessment',
    description: 'Test your knowledge with session quizzes',
    icon: BookOpen,
    href: '/assessment',
    color: 'bg-green-500'
  },
  {
    title: 'Quick Reference',
    description: 'IHC panels and molecular testing guide',
    icon: FlaskConical,
    href: '/ihc',
    color: 'bg-sky-500'
  }
]

export function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="mb-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary mx-auto mb-4 flex items-center justify-center">
          <Stethoscope className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Thoracic Path Master</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Pattern-driven thoracic pathology learning for residents and fellows
        </p>
      </div>

      {/* Learning Objectives */}
      <div className="mb-8 p-4 rounded-xl bg-primary/5 border border-primary/20">
        <h2 className="font-semibold mb-2">Learning Objectives</h2>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Differentiate interstitial lung diseases via pattern recognition</li>
          <li>• Classify lung carcinomas using morphology + IHC + molecular clues</li>
          <li>• Identify carcinoids vs small cell carcinoma patterns</li>
          <li>• Distinguish mesothelioma vs reactive pleura</li>
        </ul>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((module) => (
          <ModuleCard key={module.href} {...module} />
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-8 p-4 rounded-xl bg-muted/50 text-center">
        <p className="text-xs text-muted-foreground">
          All content is synthetic and for educational purposes only. Not for clinical diagnosis or patient care.
        </p>
      </div>
    </Layout>
  )
}
