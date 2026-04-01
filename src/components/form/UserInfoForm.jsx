import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

export default function UserInfoForm() {
  const { portfolioData, updateField, fetchGithubRepos, githubLoading, githubError } = usePortfolio()
  const [githubInput, setGithubInput] = useState(portfolioData.githubUsername || '')

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateField('profileImage', reader.result)
    reader.readAsDataURL(file)
  }

  const handleResumeUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateField('resumeFile', { name: file.name, data: reader.result })
    reader.readAsDataURL(file)
  }

  const handleGithubFetch = () => {
    fetchGithubRepos(githubInput)
  }

  return (
    <div className="space-y-5">
      {/* Profile Image */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20 rounded-2xl border border-violet-100 dark:border-violet-800/30">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shadow-lg">
            {portfolioData.profileImage ? (
              <img src={portfolioData.profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-8 h-8 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
          <label className="absolute -bottom-1 -right-1 w-7 h-7 bg-violet-600 hover:bg-violet-700 rounded-lg flex items-center justify-center cursor-pointer shadow-md transition-colors">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 dark:text-white text-sm">Profile Photo</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Upload a professional photo</p>
          {portfolioData.profileImage && (
            <button onClick={() => updateField('profileImage', null)}
              className="mt-1.5 text-xs text-red-500 hover:text-red-600 font-medium">
              Remove photo
            </button>
          )}
        </div>
      </div>

      {/* Basic Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: 'Full Name *', field: 'name', placeholder: 'John Doe', type: 'text' },
          { label: 'Job Title *', field: 'title', placeholder: 'Full Stack Developer', type: 'text' },
          { label: 'Email', field: 'email', placeholder: 'john@example.com', type: 'email' },
          { label: 'Phone', field: 'phone', placeholder: '+1 234 567 8900', type: 'text' },
          { label: 'Location', field: 'location', placeholder: 'New York, USA', type: 'text' },
          { label: 'Contact Email (for form)', field: 'contactEmail', placeholder: 'contact@example.com', type: 'email' },
        ].map(({ label, field, placeholder, type }) => (
          <div key={field}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">{label}</label>
            <input className="input-field" type={type} placeholder={placeholder}
              value={portfolioData[field] || ''}
              onChange={e => updateField(field, e.target.value)} />
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Social Links</p>
        {[
          { label: 'GitHub URL', field: 'github', placeholder: 'https://github.com/username' },
          { label: 'LinkedIn URL', field: 'linkedin', placeholder: 'https://linkedin.com/in/username' },
          { label: 'Website', field: 'website', placeholder: 'https://yourwebsite.com' },
        ].map(({ label, field, placeholder }) => (
          <div key={field}>
            <input className="input-field" placeholder={placeholder}
              value={portfolioData[field] || ''}
              onChange={e => updateField(field, e.target.value)} />
          </div>
        ))}
      </div>

      {/* About */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">About Me</label>
        <textarea className="input-field resize-none" rows={4}
          placeholder="Write a compelling bio about yourself, your experience, and what you're passionate about..."
          value={portfolioData.about || ''}
          onChange={e => updateField('about', e.target.value)} />
        <p className="text-xs text-gray-400 mt-1">{(portfolioData.about || '').length} characters</p>
      </div>

      {/* GitHub Integration */}
      <div className="p-4 bg-gray-900 dark:bg-black rounded-2xl border border-gray-700">
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <span className="text-white font-semibold text-sm">GitHub Integration</span>
          <span className="ml-auto text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Auto-import</span>
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            placeholder="Enter GitHub username..."
            value={githubInput}
            onChange={e => setGithubInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleGithubFetch()}
          />
          <button onClick={handleGithubFetch} disabled={githubLoading}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
            {githubLoading ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            ) : 'Fetch'}
          </button>
        </div>
        {githubError && <p className="text-red-400 text-xs mt-2">{githubError}</p>}
        {portfolioData.githubRepos?.length > 0 && (
          <p className="text-emerald-400 text-xs mt-2">✓ {portfolioData.githubRepos.length} repositories imported from @{portfolioData.githubUsername}</p>
        )}
      </div>

      {/* Resume Upload */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Resume / CV</label>
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-4 text-center hover:border-violet-400 dark:hover:border-violet-600 transition-colors">
          {portfolioData.resumeFile ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 text-xs font-bold">PDF</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[150px]">{portfolioData.resumeFile.name}</p>
                  <p className="text-xs text-gray-500">Resume uploaded</p>
                </div>
              </div>
              <button onClick={() => updateField('resumeFile', null)}
                className="text-xs text-red-500 hover:text-red-600 font-medium">Remove</button>
            </div>
          ) : (
            <label className="cursor-pointer block">
              <svg className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm text-gray-500 dark:text-gray-400">Click to upload resume</p>
              <p className="text-xs text-gray-400 mt-1">PDF, DOC up to 10MB</p>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeUpload} />
            </label>
          )}
        </div>
      </div>
    </div>
  )
}
