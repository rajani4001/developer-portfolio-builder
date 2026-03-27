import { usePortfolio } from '../context/PortfolioContext'
import MinimalTemplate from './preview/MinimalTemplate'
import DarkTemplate from './preview/DarkTemplate'
import ModernTemplate from './preview/ModernTemplate'

const templateMap = {
  minimal: MinimalTemplate,
  dark: DarkTemplate,
  modern: ModernTemplate,
}

export default function PortfolioPreview({ previewRef }) {
  const { portfolioData, template } = usePortfolio()
  const Template = templateMap[template] || MinimalTemplate

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Live Preview
        </h2>
        <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full capitalize">
          {template} template
        </span>
      </div>

      <div className="flex-1 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
        {/* Browser chrome */}
        <div className="bg-gray-100 dark:bg-gray-700 px-3 py-2 flex items-center gap-2 border-b border-gray-200 dark:border-gray-600">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white dark:bg-gray-600 rounded px-2 py-0.5 text-xs text-gray-400 dark:text-gray-300 ml-2">
            {portfolioData.name ? `${portfolioData.name.toLowerCase().replace(/\s+/g, '-')}.dev` : 'your-portfolio.dev'}
          </div>
        </div>

        {/* Preview content */}
        <div
          ref={previewRef}
          id="portfolio-preview"
          className="overflow-y-auto scrollbar-thin"
          style={{ maxHeight: 'calc(100vh - 220px)' }}
        >
          <Template data={portfolioData} />
        </div>
      </div>
    </div>
  )
}
