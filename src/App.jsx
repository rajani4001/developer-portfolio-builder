import { useRef, useState } from 'react'
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext'
import Navbar from './components/Navbar'
import FormPanel from './components/FormPanel'
import PortfolioPreview from './components/PortfolioPreview'

function AppContent() {
  const previewRef = useRef(null)
  const [showPreview, setShowPreview] = useState(false)
  const { darkMode } = usePortfolio()

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Background orbs */}
        <div className="orb w-96 h-96 bg-violet-500 top-0 left-0" />
        <div className="orb w-80 h-80 bg-indigo-500 bottom-0 right-0" style={{ animationDelay: '3s' }} />
        <div className="orb w-64 h-64 bg-cyan-500 top-1/2 left-1/2" style={{ animationDelay: '6s' }} />

        <div className="relative z-10">
          <Navbar />

          {/* Mobile toggle */}
          <div className="lg:hidden flex border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
            <button
              onClick={() => setShowPreview(false)}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                !showPreview
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 border-b-2 border-violet-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </button>
            <button
              onClick={() => setShowPreview(true)}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                showPreview
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 border-b-2 border-violet-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Preview
            </button>
          </div>

          <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-6">
            <div className="lg:grid lg:grid-cols-2 lg:gap-6 xl:grid-cols-5">
              {/* Form Panel */}
              <div className={`xl:col-span-2 ${showPreview ? 'hidden lg:block' : 'block'}`}>
                <FormPanel previewRef={previewRef} />
              </div>

              {/* Preview Panel */}
              <div className={`xl:col-span-3 ${!showPreview ? 'hidden lg:block' : 'block'}`}>
                <PortfolioPreview previewRef={previewRef} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  )
}
