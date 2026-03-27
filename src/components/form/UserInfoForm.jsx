import { usePortfolio } from '../../context/PortfolioContext'

export default function UserInfoForm() {
  const { portfolioData, updateField } = usePortfolio()

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateField('profileImage', reader.result)
    reader.readAsDataURL(file)
  }

  const inputClass = "w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"

  return (
    <div className="space-y-4">
      {/* Profile Image */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-500 flex items-center justify-center">
            {portfolioData.profileImage ? (
              <img src={portfolioData.profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
        </div>
        <div>
          <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Upload Photo
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
          {portfolioData.profileImage && (
            <button
              onClick={() => updateField('profileImage', null)}
              className="ml-2 text-xs text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Full Name *</label>
          <input className={inputClass} placeholder="John Doe" value={portfolioData.name}
            onChange={e => updateField('name', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Job Title *</label>
          <input className={inputClass} placeholder="Full Stack Developer" value={portfolioData.title}
            onChange={e => updateField('title', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Email</label>
          <input className={inputClass} type="email" placeholder="john@example.com" value={portfolioData.email}
            onChange={e => updateField('email', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Phone</label>
          <input className={inputClass} placeholder="+1 234 567 8900" value={portfolioData.phone}
            onChange={e => updateField('phone', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Location</label>
          <input className={inputClass} placeholder="New York, USA" value={portfolioData.location}
            onChange={e => updateField('location', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">GitHub URL</label>
          <input className={inputClass} placeholder="https://github.com/username" value={portfolioData.github}
            onChange={e => updateField('github', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">LinkedIn URL</label>
          <input className={inputClass} placeholder="https://linkedin.com/in/username" value={portfolioData.linkedin}
            onChange={e => updateField('linkedin', e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Website</label>
          <input className={inputClass} placeholder="https://yourwebsite.com" value={portfolioData.website}
            onChange={e => updateField('website', e.target.value)} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">About Me</label>
        <textarea
          className={`${inputClass} resize-none`}
          rows={4}
          placeholder="Write a short bio about yourself..."
          value={portfolioData.about}
          onChange={e => updateField('about', e.target.value)}
        />
      </div>
    </div>
  )
}
