import { useState } from 'react'
import UserInfoForm from './form/UserInfoForm'
import SkillsSection from './form/SkillsSection'
import ProjectsSection from './form/ProjectsSection'
import EducationSection from './form/EducationSection'
import TemplateSelector from './TemplateSelector'
import DownloadButton from './DownloadButton'
import { usePortfolio } from '../context/PortfolioContext'

const sections = [
  { id: 'info', label: 'Personal Info', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { id: 'skills', label: 'Skills', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
  { id: 'projects', label: 'Projects', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z' },
  { id: 'education', label: 'Education', icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z' },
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
      default: return null
    }
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      <TemplateSelector />

      {/* Section tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="grid grid-cols-4 border-b border-gray-200 dark:border-gray-700">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`flex flex-col items-center gap-1 py-2.5 px-1 text-xs font-medium transition ${
                activeSection === s.id
                  ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
              </svg>
              <span className="hidden sm:block">{s.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 overflow-y-auto scrollbar-thin" style={{ maxHeight: 'calc(100vh - 380px)' }}>
          {renderSection()}
        </div>
      </div>

      <div className="flex gap-2">
        <DownloadButton previewRef={previewRef} />
        <button
          onClick={() => { if (confirm('Reset all data? This cannot be undone.')) resetData() }}
          className="px-3 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          title="Reset all data"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  )
}
