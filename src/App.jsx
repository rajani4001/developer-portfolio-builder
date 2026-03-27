import { useRef, useState } from 'react'
import { PortfolioProvider } from './context/PortfolioContext'
import Navbar from './components/Navbar'
import FormPanel from './components/FormPanel'
import PortfolioPreview from './components/PortfolioPreview'

function AppContent() {
  const previewRef = useRef(null)
  const [showPreview, setShowPreview] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Navbar />

      {/* Mobile toggle */}
      <div className="lg:hidden flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <button
          onClick={() => setShowPreview(false)}
          className={`flex-1 py-2.5 text-sm font-medium transition ${
            !showPreview
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          Edit Form
        </button>
        <button
          onClick={() => setShowPreview(true)}
          className={`flex-1 py-2.5 text-sm font-medium transition ${
            showPreview
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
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
  )
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  )
}
