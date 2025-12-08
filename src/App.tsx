import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useThemeStore } from './store/theme'

// Pages
import { HomePage } from './pages/HomePage'
import { NormalAnatomyPage } from './pages/NormalAnatomyPage'
import { ILDPage } from './pages/ILDPage'
import { NonNeoplasticPage } from './pages/NonNeoplasticPage'
import { AdenocarcinomaPage } from './pages/AdenocarcinomaPage'
import { SquamousPage } from './pages/SquamousPage'
import { NeuroendocrinePage } from './pages/NeuroendocrinePage'
import { MesenchymalPage } from './pages/MesenchymalPage'
import { PleuraPage } from './pages/PleuraPage'
import { MediastinumPage } from './pages/MediastinumPage'
import { AirwayPage } from './pages/AirwayPage'
import { IHCPage } from './pages/IHCPage'
import { MolecularPage } from './pages/MolecularPage'
import { PitfallsPage } from './pages/PitfallsPage'
import { CasesPage } from './pages/CasesPage'
import { AssessmentPage } from './pages/AssessmentPage'
import { SettingsPage } from './pages/SettingsPage'

function App() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/normal" element={<NormalAnatomyPage />} />
      <Route path="/ild" element={<ILDPage />} />
      <Route path="/non-neoplastic" element={<NonNeoplasticPage />} />
      <Route path="/adenocarcinoma" element={<AdenocarcinomaPage />} />
      <Route path="/squamous" element={<SquamousPage />} />
      <Route path="/neuroendocrine" element={<NeuroendocrinePage />} />
      <Route path="/mesenchymal" element={<MesenchymalPage />} />
      <Route path="/pleura" element={<PleuraPage />} />
      <Route path="/mediastinum" element={<MediastinumPage />} />
      <Route path="/airway" element={<AirwayPage />} />
      <Route path="/ihc" element={<IHCPage />} />
      <Route path="/molecular" element={<MolecularPage />} />
      <Route path="/pitfalls" element={<PitfallsPage />} />
      <Route path="/cases" element={<CasesPage />} />
      <Route path="/assessment" element={<AssessmentPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  )
}

export default App
