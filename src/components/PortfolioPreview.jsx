import { usePortfolio } from '../context/PortfolioContext'
import MinimalTemplate from './preview/MinimalTemplate'
import DarkTemplate from './preview/DarkTemplate'
import ModernTemplate from './preview/ModernTemplate'

const templateMap = {
  minimal: MinimalTemplate,
  dark: DarkTemplate,
  modern: ModernTemplate,
}

const templateLabels = {
  minimal: { name: 'Minimal', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
  dark: { name: 'Dark Pro', color: 'bg-gray-800 text-cyan-400' },
  modern: { name: 'Modern', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400' },
}

export default function PortfolioPreview({ previewRef }) {
  const { portfolioData, template } = usePortfolio()
  const Template = templateMap[template] || MinimalTemplate
  const label = templateLabels[template] || templateLabels.minimal

  return (
    <div className="flex flex-col h-full">
      {/* Preview header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 text-sm">
          <span className="w-6 h-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </span>
          Live Preview
        </h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${label.color}`}>
            {label.name}
          </span>
          {portfolioData.themeColor && (
            <div className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-700 shadow-sm"
              style={{ backgroundColor: portfolioData.themeColor }} />
          )}
        </div>
      </div>

      {/* Browser mockup */}
      <div className="flex-1 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-xl">
        {/* Browser chrome */}
        <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2.5 flex items-center gap-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white dark:bg-gray-700 rounded-lg px-3 py-1 text-xs text-gray-400 dark:text-gray-400 flex items-center gap-2">
            <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            {portfolioData.name
              ? `${portfolioData.name.toLowerCase().replace(/\s+/g, '-')}.dev`
              : 'your-portfolio.dev'}
          </div>
        </div>

        {/* Preview content */}
        <div
          ref={previewRef}
          id="portfolio-preview"
          className="overflow-y-auto scrollbar-thin"
          style={{ maxHeight: 'calc(100vh - 200px)' }}
        >
          <Template data={portfolioData} />
        </div>
      </div>

      {/* Stats bar */}
      <div className="mt-3 flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500">
        <span>📝 {portfolioData.skills?.length || 0} skills</span>
        <span>🚀 {(portfolioData.projects?.length || 0) + (portfolioData.githubRepos?.length || 0)} projects</span>
        <span>🎓 {portfolioData.education?.length || 0} education</span>
        {portfolioData.githubUsername && <span className="text-emerald-500">✓ GitHub connected</span>}
      </div>
    </div>
  )
}
