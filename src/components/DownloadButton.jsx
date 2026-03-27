import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'

function generateHTML(data, template) {
  const { name, title, email, phone, location, github, linkedin, website, about, profileImage, skills, projects, education } = data

  const skillsHTML = skills.map(s => `<span class="skill-tag">${s.name}</span>`).join('')
  const projectsHTML = projects.map(p => `
    <div class="project-card">
      <div class="project-header">
        <h3>${p.title}</h3>
        <div class="project-links">
          ${p.link ? `<a href="${p.link}" target="_blank">Live Demo</a>` : ''}
          ${p.github ? `<a href="${p.github}" target="_blank">GitHub</a>` : ''}
        </div>
      </div>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.tags?.length ? `<div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    </div>
  `).join('')

  const educationHTML = education.map(e => `
    <div class="edu-item">
      <div>
        <strong>${e.degree}</strong>
        ${e.institution ? `<p>${e.institution}</p>` : ''}
      </div>
      ${e.year ? `<span class="year">${e.year}</span>` : ''}
    </div>
  `).join('')

  const isDark = template === 'dark'
  const isModern = template === 'modern'

  const styles = isDark ? `
    body { background: #111827; color: #f3f4f6; font-family: Inter, sans-serif; margin: 0; }
    .header { background: linear-gradient(to right, #1f2937, #111827); border-bottom: 1px solid rgba(6,182,212,0.3); padding: 2rem; }
    h1 { color: #fff; font-size: 2rem; margin: 0; }
    .subtitle { color: #22d3ee; font-size: 1.1rem; margin: 0.25rem 0; }
    .contact { color: #9ca3af; font-size: 0.875rem; }
    .links a { color: #22d3ee; text-decoration: none; margin-right: 1rem; }
    .content { padding: 2rem; }
    section { margin-bottom: 2rem; }
    h2 { color: #22d3ee; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; border: none; margin-bottom: 0.75rem; }
    .skill-tag { background: #1f2937; color: #67e8f9; border: 1px solid rgba(6,182,212,0.3); padding: 0.25rem 0.75rem; border-radius: 4px; font-size: 0.75rem; margin: 0.25rem; display: inline-block; }
    .project-card { background: #1f2937; border: 1px solid #374151; border-radius: 8px; padding: 1rem; margin-bottom: 0.75rem; }
    .project-card h3 { color: #fff; margin: 0 0 0.5rem; font-size: 0.9rem; }
    .project-card p { color: #9ca3af; font-size: 0.8rem; margin: 0.25rem 0; }
    .project-links a { color: #22d3ee; font-size: 0.75rem; margin-right: 0.75rem; text-decoration: none; }
    .tags span { background: #374151; color: #d1d5db; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.7rem; margin: 0.15rem; display: inline-block; }
    .edu-item { display: flex; justify-content: space-between; margin-bottom: 0.75rem; }
    .edu-item strong { color: #fff; font-size: 0.875rem; }
    .edu-item p { color: #9ca3af; font-size: 0.75rem; margin: 0.15rem 0 0; }
    .year { color: #22d3ee; font-size: 0.75rem; }
    .profile-img { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid #22d3ee; }
    .header-inner { display: flex; gap: 1.5rem; align-items: flex-start; }
  ` : isModern ? `
    body { background: linear-gradient(135deg, #faf5ff, #eef2ff); font-family: Inter, sans-serif; margin: 0; }
    .header { background: linear-gradient(to right, #7c3aed, #4f46e5); color: white; padding: 2rem; }
    h1 { font-size: 2rem; margin: 0; }
    .subtitle { color: #c4b5fd; font-size: 1.1rem; margin: 0.25rem 0; }
    .contact { color: #ddd6fe; font-size: 0.875rem; }
    .links a { background: rgba(255,255,255,0.2); color: white; text-decoration: none; padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.8rem; margin-right: 0.5rem; }
    .content { padding: 2rem; }
    .card { background: white; border-radius: 16px; padding: 1.25rem; margin-bottom: 1.25rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border: 1px solid #ede9fe; }
    h2 { color: #7c3aed; font-size: 0.9rem; font-weight: 700; margin: 0 0 0.75rem; }
    p { color: #4b5563; font-size: 0.875rem; line-height: 1.6; }
    .skill-tag { background: #f5f3ff; color: #7c3aed; border: 1px solid #ede9fe; padding: 0.25rem 0.75rem; border-radius: 8px; font-size: 0.75rem; margin: 0.2rem; display: inline-block; }
    .project-card { background: white; border-radius: 16px; padding: 1rem; margin-bottom: 0.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.08); border: 1px solid #ede9fe; }
    .project-card h3 { color: #111827; margin: 0 0 0.5rem; font-size: 0.9rem; }
    .project-card p { color: #6b7280; font-size: 0.8rem; margin: 0.25rem 0; }
    .project-links a { color: #7c3aed; font-size: 0.75rem; margin-right: 0.75rem; text-decoration: none; font-weight: 600; }
    .tags span { background: #eef2ff; color: #4f46e5; padding: 0.15rem 0.5rem; border-radius: 999px; font-size: 0.7rem; margin: 0.15rem; display: inline-block; }
    .edu-item { display: flex; justify-content: space-between; margin-bottom: 0.75rem; }
    .edu-item strong { color: #111827; font-size: 0.875rem; }
    .edu-item p { color: #6b7280; font-size: 0.75rem; margin: 0.15rem 0 0; }
    .year { background: #f5f3ff; color: #7c3aed; font-size: 0.75rem; padding: 0.15rem 0.5rem; border-radius: 999px; font-weight: 500; }
    .profile-img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; border: 2px solid rgba(255,255,255,0.3); }
    .header-inner { display: flex; gap: 1.5rem; align-items: flex-start; }
  ` : `
    body { background: #fff; color: #111827; font-family: Inter, sans-serif; margin: 0; }
    .header { border-bottom: 4px solid #6366f1; padding: 2rem; }
    h1 { font-size: 2rem; margin: 0; color: #111827; }
    .subtitle { color: #6366f1; font-size: 1.1rem; margin: 0.25rem 0; font-weight: 500; }
    .contact { color: #6b7280; font-size: 0.875rem; }
    .links a { color: #6366f1; text-decoration: none; margin-right: 1rem; font-size: 0.875rem; }
    .content { padding: 2rem; }
    section { margin-bottom: 2rem; }
    h2 { font-size: 1.1rem; font-weight: 700; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.25rem; margin-bottom: 0.75rem; color: #111827; }
    .skill-tag { background: #eef2ff; color: #4338ca; border: 1px solid #e0e7ff; padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; margin: 0.25rem; display: inline-block; }
    .project-card { border-left: 2px solid #a5b4fc; padding-left: 0.75rem; margin-bottom: 0.75rem; }
    .project-card h3 { color: #111827; margin: 0 0 0.25rem; font-size: 0.9rem; }
    .project-card p { color: #4b5563; font-size: 0.8rem; margin: 0.25rem 0; }
    .project-links a { color: #6366f1; font-size: 0.75rem; margin-right: 0.75rem; text-decoration: none; }
    .tags span { background: #f3f4f6; color: #374151; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.7rem; margin: 0.15rem; display: inline-block; }
    .edu-item { display: flex; justify-content: space-between; margin-bottom: 0.75rem; }
    .edu-item strong { color: #111827; font-size: 0.875rem; }
    .edu-item p { color: #6b7280; font-size: 0.75rem; margin: 0.15rem 0 0; }
    .year { color: #6366f1; font-size: 0.75rem; }
    .profile-img { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid #e0e7ff; }
    .header-inner { display: flex; gap: 1.5rem; align-items: flex-start; }
  `

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name || 'My Portfolio'}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    ${styles}
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem; }
  </style>
</head>
<body>
  <div class="header">
    <div class="header-inner">
      ${profileImage ? `<img src="${profileImage}" alt="${name}" class="profile-img" />` : ''}
      <div>
        <h1>${name || 'Your Name'}</h1>
        <p class="subtitle">${title || ''}</p>
        <p class="contact">
          ${email ? `✉ ${email}` : ''} ${phone ? `&nbsp;|&nbsp; 📞 ${phone}` : ''} ${location ? `&nbsp;|&nbsp; 📍 ${location}` : ''}
        </p>
        <div class="links" style="margin-top:0.5rem">
          ${github ? `<a href="${github}" target="_blank">GitHub</a>` : ''}
          ${linkedin ? `<a href="${linkedin}" target="_blank">LinkedIn</a>` : ''}
          ${website ? `<a href="${website}" target="_blank">Website</a>` : ''}
        </div>
      </div>
    </div>
  </div>
  <div class="content ${isModern ? '' : ''}">
    ${about ? `<${isModern ? 'div class="card"' : 'section'}><h2>About Me</h2><p>${about}</p></${isModern ? 'div' : 'section'}>` : ''}
    ${skills.length ? `<${isModern ? 'div class="card"' : 'section'}><h2>Skills</h2><div>${skillsHTML}</div></${isModern ? 'div' : 'section'}>` : ''}
    ${projects.length ? `<section><h2>Projects</h2>${projectsHTML}</section>` : ''}
    ${education.length ? `<${isModern ? 'div class="card"' : 'section'}><h2>Education</h2>${educationHTML}</${isModern ? 'div' : 'section'}>` : ''}
  </div>
</body>
</html>`
}

export default function DownloadButton({ previewRef }) {
  const { portfolioData, template } = usePortfolio()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const downloadHTML = () => {
    const html = generateHTML(portfolioData, template)
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${portfolioData.name || 'portfolio'}-portfolio.html`
    a.click()
    URL.revokeObjectURL(url)
    setOpen(false)
  }

  const downloadPDF = async () => {
    setLoading(true)
    setOpen(false)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const { jsPDF } = await import('jspdf')
      const element = document.getElementById('portfolio-preview')
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      let heightLeft = pdfHeight
      let position = 0
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight)
      heightLeft -= pdf.internal.pageSize.getHeight()
      while (heightLeft > 0) {
        position = heightLeft - pdfHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight)
        heightLeft -= pdf.internal.pageSize.getHeight()
      }
      pdf.save(`${portfolioData.name || 'portfolio'}-portfolio.pdf`)
    } catch (err) {
      console.error('PDF generation failed:', err)
      alert('PDF generation failed. Try downloading as HTML instead.')
    }
    setLoading(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-medium text-sm transition shadow-md shadow-indigo-200 dark:shadow-indigo-900/30 disabled:opacity-60"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating PDF...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Portfolio
            <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </>
        )}
      </button>

      {open && (
        <div className="absolute bottom-full mb-2 left-0 right-0 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden z-10">
          <button
            onClick={downloadHTML}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-left"
          >
            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
              <span className="text-orange-600 dark:text-orange-400 text-xs font-bold">HTML</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Download as HTML</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Single file, ready to deploy</p>
            </div>
          </button>
          <div className="border-t border-gray-100 dark:border-gray-700" />
          <button
            onClick={downloadPDF}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-left"
          >
            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
              <span className="text-red-600 dark:text-red-400 text-xs font-bold">PDF</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Download as PDF</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Print-ready document</p>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}
