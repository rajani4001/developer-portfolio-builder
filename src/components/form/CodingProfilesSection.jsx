import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

const POPULAR_PLATFORMS = [
  { name: 'LeetCode', placeholder: 'https://leetcode.com/username' },
  { name: 'CodeChef', placeholder: 'https://codechef.com/users/username' },
  { name: 'HackerRank', placeholder: 'https://hackerrank.com/username' },
  { name: 'GeeksforGeeks', placeholder: 'https://geeksforgeeks.org/user/username' },
  { name: 'Codeforces', placeholder: 'https://codeforces.com/profile/username' },
  { name: 'HackerEarth', placeholder: 'https://hackerearth.com/@username' },
]

export default function CodingProfilesSection() {
  const { portfolioData, updateField } = usePortfolio()
  const links = portfolioData.codingProfiles || []

  const [platform, setPlatform] = useState('')
  const [url, setUrl] = useState('')
  const [customPlatform, setCustomPlatform] = useState(false)

  const addLink = () => {
    if (!platform.trim() || !url.trim()) return
    const newLink = { id: Date.now(), platform: platform.trim(), url: url.trim() }
    updateField('codingProfiles', [...links, newLink])
    setPlatform('')
    setUrl('')
    setCustomPlatform(false)
  }

  const removeLink = (id) => {
    updateField('codingProfiles', links.filter(l => l.id !== id))
  }

  const handlePlatformSelect = (name) => {
    setPlatform(name)
    setCustomPlatform(false)
  }

  return (
    <div className="space-y-4">
      {/* Quick select popular platforms */}
      <div>
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-2">
          Popular Platforms
        </p>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_PLATFORMS.map(p => (
            <button
              key={p.name}
              onClick={() => handlePlatformSelect(p.name)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                platform === p.name
                  ? 'bg-violet-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-600'
              }`}
            >
              {p.name}
            </button>
          ))}
          <button
            onClick={() => { setCustomPlatform(true); setPlatform('') }}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              customPlatform
                ? 'bg-violet-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/20'
            }`}
          >
            + Custom
          </button>
        </div>
      </div>

      {/* Input fields */}
      <div className="space-y-2">
        {customPlatform && (
          <input
            className="input-field"
            placeholder="Platform name (e.g. Portfolio, Blog)"
            value={platform}
            onChange={e => setPlatform(e.target.value)}
          />
        )}
        {(platform || customPlatform) && (
          <>
            <input
              className="input-field"
              placeholder={POPULAR_PLATFORMS.find(p => p.name === platform)?.placeholder || 'https://...'}
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addLink()}
            />
            <button
              onClick={addLink}
              disabled={!platform || !url}
              className="w-full py-2 bg-violet-500 hover:bg-violet-600 disabled:opacity-40 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add {platform || 'Link'}
            </button>
          </>
        )}
      </div>

      {/* Added links list */}
      {links.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            Added Links ({links.length})
          </p>
          {links.map(link => (
            <div key={link.id}
              className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
                    {link.platform[0].toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{link.platform}</p>
                  <p className="text-xs text-gray-400 truncate max-w-[180px]">{link.url}</p>
                </div>
              </div>
              <button
                onClick={() => removeLink(link.id)}
                className="p-1.5 text-gray-400 hover:text-red-500 transition-colors shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {links.length === 0 && !platform && !customPlatform && (
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-2">
          Select a platform above to add your coding profiles
        </p>
      )}
    </div>
  )
}
