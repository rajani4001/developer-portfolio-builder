import { usePortfolio } from '../context/PortfolioContext'

const COLORS = [
  { name: 'Violet', value: '#7c3aed' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Orange', value: '#ea580c' },
  { name: 'Cyan', value: '#0891b2' },
  { name: 'Pink', value: '#db2777' },
  { name: 'Amber', value: '#d97706' },
  { name: 'White', value: '#ffffff' },
]

const FONTS = [
  { name: 'Inter', value: 'Inter' },
  { name: 'Poppins', value: 'Poppins' },
  { name: 'Roboto', value: 'Roboto' },
  { name: 'Playfair', value: 'Playfair Display' },
]

const BG_STYLES = [
  { name: 'Gradient', value: 'gradient', preview: 'bg-gradient-to-br from-violet-50 to-indigo-100' },
  { name: 'Minimal', value: 'minimal', preview: 'bg-white' },
  { name: 'Dark', value: 'dark', preview: 'bg-gray-900' },
  { name: 'Mesh', value: 'mesh', preview: 'bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100' },
]

export default function ThemeCustomizer() {
  const { portfolioData, updateField } = usePortfolio()

  return (
    <div className="space-y-5">
      {/* Accent Color */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Accent Color</label>
        <div className="grid grid-cols-3 gap-2">
          {COLORS.map(color => (
            <button
              key={color.value}
              onClick={() => updateField('themeColor', color.value)}
              className={`relative h-10 rounded-xl transition-all duration-200 hover:scale-105 border ${
                color.value === '#ffffff' ? 'border-gray-300 dark:border-gray-500' : 'border-transparent'
              } ${
                portfolioData.themeColor === color.value ? 'ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-gray-800 scale-105' : ''
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            >
              {portfolioData.themeColor === color.value && (
                <svg className={`w-4 h-4 absolute inset-0 m-auto ${color.value === '#ffffff' ? 'text-gray-800' : 'text-white'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
        {/* Custom color */}
        <div className="flex items-center gap-2 mt-2">
          <input
            type="color"
            value={portfolioData.themeColor || '#7c3aed'}
            onChange={e => updateField('themeColor', e.target.value)}
            className="w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-600 cursor-pointer p-0.5 bg-white dark:bg-gray-800"
          />
          <span className="text-xs text-gray-500 dark:text-gray-400">Custom color</span>
          <span className="text-xs font-mono text-gray-600 dark:text-gray-300 ml-auto">{portfolioData.themeColor}</span>
        </div>
      </div>

      {/* Font Family */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Font Family</label>
        <div className="grid grid-cols-2 gap-2">
          {FONTS.map(font => (
            <button
              key={font.value}
              onClick={() => updateField('fontFamily', font.value)}
              className={`px-3 py-2.5 rounded-xl border text-sm transition-all duration-200 text-left ${
                portfolioData.fontFamily === font.value
                  ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                  : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
              style={{ fontFamily: font.value }}
            >
              <span className="font-medium">{font.name}</span>
              <span className="block text-xs opacity-60 mt-0.5">Aa Bb Cc</span>
            </button>
          ))}
        </div>
      </div>

      {/* Background Style */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Background Style</label>
        <div className="grid grid-cols-2 gap-2">
          {BG_STYLES.map(bg => (
            <button
              key={bg.value}
              onClick={() => updateField('bgStyle', bg.value)}
              className={`relative h-16 rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                portfolioData.bgStyle === bg.value
                  ? 'border-violet-500 shadow-md shadow-violet-200 dark:shadow-violet-900/30'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
              }`}
            >
              <div className={`absolute inset-0 ${bg.preview}`} />
              <div className="absolute inset-0 flex items-end p-1.5">
                <span className="text-xs font-medium bg-white/80 dark:bg-black/50 px-1.5 py-0.5 rounded text-gray-700 dark:text-gray-200">
                  {bg.name}
                </span>
              </div>
              {portfolioData.bgStyle === bg.value && (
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
    </div>
  )
}
