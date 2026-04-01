import { usePortfolio } from '../context/PortfolioContext'

const templates = [
  { id: 'minimal', name: 'Minimal', description: 'Clean & elegant', accent: '#6366f1', bg: 'bg-white', bar: 'bg-indigo-500' },
  { id: 'dark', name: 'Dark Pro', description: 'Sleek dark theme', accent: '#22d3ee', bg: 'bg-gray-900', bar: 'bg-cyan-400' },
  { id: 'modern', name: 'Modern', description: 'Card-based layout', accent: '#7c3aed', bg: 'bg-gradient-to-br from-purple-50 to-indigo-50', bar: 'bg-purple-500' },
]

export default function TemplateSelector() {
  const { template, setTemplate } = usePortfolio()

  return (
    <div className="section-card p-4">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm">
        <span className="w-6 h-6 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">
          <svg className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        </span>
        Template
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {templates.map(t => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`relative rounded-xl border-2 p-2 transition-all duration-200 text-left hover:scale-[1.02] ${
              template === t.id
                ? 'border-violet-500 shadow-md shadow-violet-200 dark:shadow-violet-900/30'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className={`${t.bg} rounded-lg h-12 mb-2 overflow-hidden border border-gray-200/50`}>
              <div className={`${t.bar} h-2 w-full`} />
              <div className="p-1.5 space-y-1">
                <div className="bg-gray-300/60 h-1 w-3/4 rounded-full" />
                <div className="bg-gray-200/60 h-1 w-1/2 rounded-full" />
                <div className="flex gap-1 mt-1">
                  <div className="bg-gray-200/60 h-1 w-4 rounded-full" />
                  <div className="bg-gray-200/60 h-1 w-4 rounded-full" />
                </div>
              </div>
            </div>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{t.name}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{t.description}</p>
            {template === t.id && (
              <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-violet-500 rounded-full flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
