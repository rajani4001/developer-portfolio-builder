import { usePortfolio } from '../context/PortfolioContext'

const templates = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean & simple',
    preview: 'bg-white',
    accent: 'bg-indigo-500',
  },
  {
    id: 'dark',
    name: 'Dark Pro',
    description: 'Sleek dark theme',
    preview: 'bg-gray-900',
    accent: 'bg-cyan-400',
  },
  {
    id: 'modern',
    name: 'Modern Cards',
    description: 'Card-based layout',
    preview: 'bg-gradient-to-br from-purple-50 to-indigo-50',
    accent: 'bg-purple-500',
  },
]

export default function TemplateSelector() {
  const { template, setTemplate } = usePortfolio()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
        Choose Template
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {templates.map(t => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`relative rounded-lg border-2 p-2 transition-all text-left ${
              template === t.id
                ? 'border-indigo-500 shadow-md shadow-indigo-100 dark:shadow-indigo-900/30'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
            }`}
          >
            {/* Mini preview */}
            <div className={`${t.preview} rounded h-10 mb-2 overflow-hidden border border-gray-200 dark:border-gray-600`}>
              <div className={`${t.accent} h-2 w-full`} />
              <div className="p-1 space-y-1">
                <div className="bg-gray-300 dark:bg-gray-600 h-1 w-3/4 rounded" />
                <div className="bg-gray-200 dark:bg-gray-700 h-1 w-1/2 rounded" />
              </div>
            </div>
            <p className="text-xs font-medium text-gray-800 dark:text-gray-200">{t.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t.description}</p>
            {template === t.id && (
              <div className="absolute top-1 right-1 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center">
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
