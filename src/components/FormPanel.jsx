import { useState } from 'react'
import UserInfoForm from './form/UserInfoForm'
import SkillsSection from './form/SkillsSection'
import ProjectsSection from './form/ProjectsSection'
import EducationSection from './form/EducationSection'
import TemplateSelector from './TemplateSelector'
import ThemeCustomizer from './ThemeCustomizer'
import SectionReorder from './SectionReorder'
import DownloadButton from './DownloadButton'
import { usePortfolio } from '../context/PortfolioContext'

import CodingProfilesSection from './form/CodingProfilesSection'

const sections = [
  { id: 'info', label: 'Info', icon: '👤' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'coding', label: 'Profiles', icon: '💻' },
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'layout', label: 'Layout', icon: '⚙️' },
]

export default function FormPanel({ previewRef }) {
  const [activeSection, setActiveSection] = useState('info')
  const { resetData } = usePortfolio()

  const renderSection = () => {
    switch (activeSection) {
      case 'info': return <UserInfoForm />
      case 'skills': return <SkillsSection />
      case 'projects': return <ProjectsSection />
      case 'education': return <EducationSection />
      case 'coding': return <CodingProfilesSection />
      case 'design': return (
        <div className="space-y-5">
          <ThemeCustomizer />
        </div>
      )
      case 'layout': return (
        <div className="space-y-5">
          <TemplateSelector />
          <div className="section-card p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm">
              <span className="w-6 h-6 bg-violet-100 dark:bg-violet-900/30 rounded-lg flex items-center justify-center">⚙️</span>
              Section Order
            </h3>
            <SectionReorder />
          </div>
        </div>
      )
      default: return null
    }
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Section tabs */}
      <div className="section-card overflow-hidden">
        {/* Tab bar */}
        <div className="grid grid-cols-7 border-b border-gray-100 dark:border-gray-700">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`flex flex-col items-center gap-1 py-3 px-1 text-xs font-medium transition-all duration-200 relative ${
                activeSection === s.id
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <span className="text-base leading-none">{s.icon}</span>
              <span className="hidden sm:block leading-none">{s.label}</span>
              {activeSection === s.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Section content */}
        <div className="p-4 overflow-y-auto scrollbar-thin" style={{ maxHeight: 'calc(100vh - 340px)' }}>
          <div className="slide-in">
            {renderSection()}
          </div>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex gap-2">
        <DownloadButton previewRef={previewRef} />
        <button
          onClick={() => { if (confirm('Reset all data? This cannot be undone.')) resetData() }}
          className="p-2.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-all duration-200"
          title="Reset all data"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
