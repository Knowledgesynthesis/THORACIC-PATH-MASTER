import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/store/theme'
import { Settings, Moon, Sun, Info, AlertTriangle, Heart } from 'lucide-react'

export function SettingsPage() {
  const { theme, setTheme } = useThemeStore()

  return (
    <Layout title="Settings" showBack>
      <div className="space-y-6">
        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-3 block">Theme</label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={theme === 'light' ? 'default' : 'outline'}
                    onClick={() => setTheme('light')}
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <Sun className="h-5 w-5" />
                    <span>Light</span>
                  </Button>
                  <Button
                    variant={theme === 'dark' ? 'default' : 'outline'}
                    onClick={() => setTheme('dark')}
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <Moon className="h-5 w-5" />
                    <span>Dark</span>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              About Thoracic Path Master
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground font-bold text-xl">TP</span>
              </div>
              <div>
                <h3 className="font-semibold">Thoracic Path Master</h3>
                <p className="text-sm text-muted-foreground">Version 1.0.0</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              A pattern-driven thoracic pathology learning platform designed for
              pathology residents and fellows. This app covers lung parenchymal
              pathology, neoplasms, mediastinum, pleura, and high-yield IHC/molecular
              concepts.
            </p>

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mobile-first responsive design</li>
                <li>• Dark and light mode support</li>
                <li>• Offline-ready (PWA)</li>
                <li>• Session-only assessments</li>
                <li>• Synthetic case studies</li>
                <li>• No user tracking or data collection</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Educational Focus</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Interstitial lung disease patterns</li>
                <li>• Lung carcinoma classification</li>
                <li>• Neuroendocrine tumor spectrum</li>
                <li>• Mesothelioma vs reactive pleura</li>
                <li>• Mediastinal masses</li>
                <li>• IHC interpretation</li>
              </ul>
            </div>

            <div className="pt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-red-500" />
              <span>Built for pathology education</span>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimers */}
        <Card className="border-yellow-500/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
              <AlertTriangle className="h-5 w-5" />
              Important Disclaimers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <strong className="text-yellow-700 dark:text-yellow-300">Educational Use Only</strong>
                <p className="mt-1 text-muted-foreground">
                  This application is designed exclusively for educational purposes.
                  All content is intended to supplement formal pathology training and
                  should not replace standard textbooks, curricula, or supervised learning.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                <strong className="text-red-700 dark:text-red-300">Not for Clinical Use</strong>
                <p className="mt-1 text-muted-foreground">
                  This application must NOT be used for clinical diagnosis, patient care,
                  or treatment decisions. The content does not constitute medical advice
                  and should never be applied to real patient cases.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                <strong className="text-blue-700 dark:text-blue-300">Synthetic Content</strong>
                <p className="mt-1 text-muted-foreground">
                  All cases, images, and diagrams in this application are synthetic
                  and created for educational illustration. They do not represent
                  real patients or actual diagnostic material.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <strong className="text-purple-700 dark:text-purple-300">No Protected Health Information</strong>
                <p className="mt-1 text-muted-foreground">
                  This application contains no PHI (Protected Health Information)
                  and does not collect, store, or transmit any personal or
                  medical data.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-500/10 border border-slate-500/30">
                <strong className="text-slate-700 dark:text-slate-300">Evolving Standards</strong>
                <p className="mt-1 text-muted-foreground">
                  Pathology classification systems, IHC interpretations, and molecular
                  markers evolve over time. Always refer to current WHO classifications,
                  CAP guidelines, and peer-reviewed literature for the most up-to-date
                  information.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground text-center">
                By using this application, you acknowledge and accept these disclaimers.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Privacy & Data</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>No user accounts or registration required</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>No personal data collection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>No analytics or tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Assessment scores are session-only (not saved)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Theme preference stored locally only</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Works offline after initial load</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Accessibility */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Accessibility</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This application is designed with accessibility in mind, following
              WCAG 2.2 AA guidelines where applicable. Features include:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1 mt-2">
              <li>• Sufficient color contrast ratios</li>
              <li>• Keyboard navigation support</li>
              <li>• Screen reader compatible structure</li>
              <li>• Responsive design for all screen sizes</li>
              <li>• Dark mode for reduced eye strain</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
