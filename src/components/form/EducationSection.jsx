import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

const emptyEdu = { degree: '', institution: '', year: '', cgpa: '', description: '' }

export default function EducationSection() {
  const { portfolioData, updateField } = usePortfolio()
  const [form, setForm] = useState(emptyEdu)
  const [editId, setEditId] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const inputClass = "w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"

  const openAdd = () => { setForm(emptyEdu); setEditId(null); setIsOpen(true) }
  const openEdit = (e) => { setForm(e); setEditId(e.id); setIsOpen(true) }

  const save = () => {
    if (!form.degree.trim()) return
    const edu = { ...form, id: editId || Date.now() }
    if (editId) {
      updateField('education', portfolioData.education.map(e => e.id === editId ? edu : e))
    } else {
      updateField('education', [...portfolioData.education, edu])
    }
    setIsOpen(false)
  }

  const remove = (id) => updateField('education', portfolioData.education.filter(e => e.id !== id))

  return (
    <div className="space-y-3">
      <button
        onClick={openAdd}
        className="w-full py-2 border-2 border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-500 dark:text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Education
      </button>

      {isOpen && (
        <div className="border border-gray-200 dark:border-gray-600 rounded-xl p-4 space-y-3 bg-gray-50 dark:bg-gray-700/50">
          <h4 className="font-medium text-gray-800 dark:text-gray-200 text-sm">{editId ? 'Edit Education' : 'Education'}</h4>
          <input className={inputClass} placeholder="Degree / Certificate *" value={form.degree}
            onChange={e => setForm(p => ({ ...p, degree: e.target.value }))} />
          <input className={inputClass} placeholder="Institution" value={form.institution}
            onChange={e => setForm(p => ({ ...p, institution: e.target.value }))} />
          <input className={inputClass} placeholder="Year (e.g. 2020 - 2024)" value={form.year}
            onChange={e => setForm(p => ({ ...p, year: e.target.value }))} />
          <input className={inputClass} placeholder="CGPA (e.g. 8.5 / 10)" value={form.cgpa || ''}
            onChange={e => setForm(p => ({ ...p, cgpa: e.target.value }))} />
          <textarea className={`${inputClass} resize-none`} rows={2} placeholder="Additional details"
            value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          <div className="flex gap-2">
            <button onClick={save} className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition">
              {editId ? 'Update' : 'Add'}
            </button>
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-500 transition">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {portfolioData.education.map(edu => (
          <div key={edu.id} className="flex items-start justify-between p-3 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm">{edu.degree}</p>
              {edu.institution && <p className="text-xs text-gray-500 dark:text-gray-400">{edu.institution}</p>}
              {edu.year && <p className="text-xs text-indigo-500 dark:text-indigo-400 mt-0.5">{edu.year}</p>}
              {edu.cgpa && <p className="text-xs text-emerald-500 dark:text-emerald-400 mt-0.5">CGPA: {edu.cgpa}</p>}
            </div>
            <div className="flex gap-1 ml-2">
              <button onClick={() => openEdit(edu)} className="p-1.5 text-gray-400 hover:text-indigo-500 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button onClick={() => remove(edu.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {portfolioData.education.length === 0 && !isOpen && (
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-2">No education added yet.</p>
      )}
    </div>
  )
}
