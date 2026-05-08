import { BarChart3, Heart, Github } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { Link } from 'react-router-dom'

export default function Footer() {
  const { isDark } = useTheme()

  return (
    <footer className={`mt-auto border-t py-10 transition-colors duration-300 ${
      isDark 
        ? 'bg-surface-950 border-white/[0.06] text-surface-500' 
        : 'bg-white border-surface-200 text-surface-500'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-sm">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Algo<span className="text-primary-500">Viz</span>
          </span>
        </Link>

        <p className="text-sm flex items-center gap-1.5 font-medium">
          Built with <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" /> for learning algorithms
        </p>

        <div className="flex items-center gap-6">
          <p className="text-sm">
            © {new Date().getFullYear()} AlgoViz
          </p>
          <a 
            href="#" 
            className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-surface-900'}`}
            aria-label="GitHub Repository"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
