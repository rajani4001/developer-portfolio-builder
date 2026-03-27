import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Other']

export default function SkillsSection() {
  const { portfolioData, updateField } = usePortfolio()
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('Frontend')

  const addSkill = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    const newSkill = { id: Date.now(), name: trimmed, category }
    updateField('skills', [...portfolioData.skills, newSkill])
    setInput('')
  }

  const removeSkill = (id) => {
    updateField('skills', portfolioData.skills.filter(s => s.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addSkill() }
  }

  const grouped = SKILL_CATEGORIES.reduce((acc, cat) => {
    const items = portfolioData.skills.filter(s => s.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {SKILL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input
          className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="e.g. React, Node.js..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addSkill}
          className="px-3 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition"
        >
          Add
        </button>
      </div>

      {Object.entries(grouped).map(([cat, skills]) => (
        <div key={cat}>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">{cat}</p>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <span key={skill.id} className="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium">
                {skill.name}
                <button onClick={() => removeSkill(skill.id)} className="hover:text-red-500 transition ml-0.5">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        </div>
      ))}

      {portfolioData.skills.length === 0 && (
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">No skills added yet. Type a skill and press Add or Enter.</p>
      )}
    </div>
  )
}
