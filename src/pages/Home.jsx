import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { BarChart3, Search, Route, Code2 } from 'lucide-react'

export default function Home() {
  const { isDark } = useTheme()

  const fade = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
    })
  }

  return (
    <div className="pt-[120px] pb-10">
      {/* Hero Section */}
      <section className="container-main section-spacing">
        <div className="flex flex-col lg:flex-row items-center gap-[64px]">
          {/* Left Column */}
          <motion.div initial="hidden" animate="visible" className="w-full lg:w-1/2 flex flex-col gap-6">
            <motion.h1 custom={0} variants={fade} className="text-5xl font-bold text-white mb-4 leading-tight max-w-[550px]">
              Understand algorithms visually
            </motion.h1>

            <motion.p custom={1} variants={fade} className="text-secondary max-w-[520px] text-lg">
              Step through sorting, searching, and pathfinding algorithms with real-time animations. Built for students, developers, and curious minds.
            </motion.p>

            <motion.div custom={2} variants={fade} className="flex items-center gap-4 pt-4">
              <Link to="/sorting" className="btn-primary">
                Get Started
              </Link>
              <Link to="/learn" className="btn-secondary">
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="card w-full max-w-[600px] h-[360px] rounded-[24px] overflow-hidden flex flex-col shadow-xl">
              {/* Fake browser top bar */}
              <div className="h-12 bg-[#1e293b] border-b border-white/10 flex items-center px-4 gap-2 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#f43f5e]" />
                <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
                <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                <div className="ml-4 h-6 bg-black/20 rounded-md px-3 flex items-center flex-1 max-w-[200px]">
                  <span className="text-xs text-secondary font-mono">sorting_visualizer.js</span>
                </div>
              </div>

              {/* Animated bars content */}
              <div className="flex-1 p-6 flex flex-col justify-end">
                <div className="flex items-end justify-between gap-1.5 h-full w-full">
                  {[35, 65, 25, 80, 50, 70, 40, 90, 55, 45, 60, 30, 75, 48, 85].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.5 + i * 0.04, duration: 0.6, ease: 'easeOut' }}
                      className={`flex-1 rounded-t-sm ${
                        i === 7 ? 'bar-sorted' :
                        i === 3 ? 'bar-comparing' :
                        'bar-default opacity-90'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Section */}
      <section className="container-main section-spacing">
        <div className="text-center mb-16">
          <h2 className="mb-4">Explore Visualizers</h2>
          <p className="text-secondary max-w-[600px] mx-auto text-lg">
            Choose a category to start visualizing algorithms interactively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CategoryCard
            to="/sorting"
            icon={<BarChart3 className="w-6 h-6 text-primary-500" />}
            title="Sorting"
            description="Bubble, Selection, Insertion, Merge, and Quick Sort with animated bar comparisons."
          />
          <CategoryCard
            to="/searching"
            icon={<Search className="w-6 h-6 text-secondary-500" />}
            title="Searching"
            description="Linear and Binary Search with target highlighting and step-by-step traversal."
          />
          <CategoryCard
            to="/pathfinding"
            icon={<Route className="w-6 h-6 text-[#10b981]" />}
            title="Pathfinding"
            description="BFS, DFS, Dijkstra, and A* with interactive grid, wall placement, and maze generation."
          />
        </div>
      </section>
    </div>
  )
}

function CategoryCard({ to, icon, title, description }) {
  return (
    <Link to={to} className="block group">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="card h-[240px] p-6 flex flex-col transition-colors group-hover:bg-[#1e293b]"
      >
        <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center mb-4 flex-shrink-0">
          {icon}
        </div>
        <h3 className="mb-2 text-xl">{title}</h3>
        <p className="text-secondary text-sm flex-1 overflow-hidden">
          {description}
        </p>
        <div className="mt-4 text-sm font-medium text-primary-500 flex items-center gap-2 group-hover:text-primary-400 transition-colors">
          Launch Visualizer
        </div>
      </motion.div>
    </Link>
  )
}
