import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import SortingVisualizer from './pages/SortingVisualizer'
import SearchingVisualizer from './pages/SearchingVisualizer'
import PathfindingVisualizer from './pages/PathfindingVisualizer'
import Learn from './pages/Learn'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Navbar />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/sorting" element={<SortingVisualizer />} />
            <Route path="/searching" element={<SearchingVisualizer />} />
            <Route path="/pathfinding" element={<PathfindingVisualizer />} />
            <Route path="/learn" element={<Learn />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

export default App
