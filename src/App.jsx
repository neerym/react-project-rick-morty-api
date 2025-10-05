import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AlertProvider } from './contexts/AlertContext'
import Layout from './components/Layout'
import GlobalAlert from './components/GlobalAlert'
import Home from './pages/Home'
import CharacterDetail from './pages/CharacterDetail'
import CreateEditCharacter from './pages/CreateEditCharacter'

function App() {
  return (
    <AlertProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personaje/:id" element={<CharacterDetail />} />
            <Route path="/crear" element={<CreateEditCharacter />} />
            <Route path="/editar/:id" element={<CreateEditCharacter />} />
          </Routes>
        </Layout>
        <GlobalAlert />
      </Router>
    </AlertProvider>
  )
}

export default App