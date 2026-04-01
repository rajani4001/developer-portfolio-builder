import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'

function generateHTML(data, template) {
  const { name, title, email, phone, location, github, linkedin, website, about,
    profileImage, skills, projects, education, githubRepos, themeColor, fontFamily, resumeFile } = data

  const color = themeColor || '#7c3aed'
  const font = fontFamily || 'Inter'
  const allProjects = [...(projects || []), ...(githubRepos || [])]

  const skillsHTML = (skills || []).map(s =>
    `<span class="skill-tag">${s.name}</span>`).join('')

  const projectsHTML = allProjects.map(p => `
    <div class="project-card hover-card">
      <div class="project-header">
        <h3>${p.title}</h3>
        <div class="project-links">
          ${p.link ? `<a href="${p.link}" target="_blank">Live Demo ↗</a>` : ''}
          ${p.github ? `<a href="${p.github}" target="_blank">GitHub ↗</a>` : ''}
          ${p.stars !== undefined ? `<span class="stars">⭐ ${p.stars}</span>` : ''}
        </div>
      </div>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.language ? `<span class="lang-tag">${p.language}</span>` : ''}
      ${p.tags?.length ? `<div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    </div>`).join('')

  const educationHTML = (education || []).map(e => `
    <div class="edu-item">
      <div>
        <strong>${e.degree}</strong>
        ${e.institution ? `<p>${e.institution}</p>` : ''}
        ${e.description ? `<p class="edu-desc">${e.description}</p>` : ''}
      </div>
      ${e.year ? `<span class="year">${e.year}</span>` : ''}
    </div>`).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name || 'My Portfolio'} - Developer Portfolio</title>
  <meta name="description" content="${about ? about.substring(0, 160) : `${name}'s developer portfolio`}" />
  <meta property="og:title" content="${name || 'Developer'} - Portfolio" />
  <meta property="og:description" content="${about ? about.substring(0, 160) : 'Check out my developer portfolio'}" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${name || 'Developer'} - Portfolio" />
  <link href="https://fonts.googleapis.com/css2?family=${font.replace(' ', '+')}:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root { --accent: ${color}; --accent-light: ${color}22; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: '${font}', sans-serif; background: #f8f7ff; color: #1a1a2e; line-height: 1.6; }
    .hero { background: linear-gradient(135deg, var(--accent), #4f46e5); color: white; padding: 4rem 2rem; }
    .hero-inner { max-width: 900px; margin: 0 auto; display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; }
    .avatar { width: 100px; height: 100px; border-radius: 20px; object-fit: cover; border: 3px solid rgba(255,255,255,0.3); flex-shrink: 0; }
    .avatar-placeholder { width: 100px; height: 100px; border-radius: 20px; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; flex-shrink: 0; }
    h1 { font-size: 2.5rem; font-weight: 800; margin-bottom: 0.25rem; }
    .subtitle { font-size: 1.2rem; opacity: 0.85; margin-bottom: 0.75rem; }
    .contact-row { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.875rem; opacity: 0.8; margin-bottom: 0.75rem; }
    .links-row { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .links-row a { background: rgba(255,255,255,0.2); color: white; text-decoration: none; padding: 0.35rem 0.9rem; border-radius: 999px; font-size: 0.8rem; font-weight: 500; transition: background 0.2s; }
    .links-row a:hover { background: rgba(255,255,255,0.35); }
    .content { max-width: 900px; margin: 0 auto; padding: 2rem; }
    .section { margin-bottom: 2.5rem; }
    h2 { font-size: 1.3rem; font-weight: 700; color: var(--accent); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
    h2::after { content: ''; flex: 1; height: 2px; background: var(--accent-light); border-radius: 999px; }
    .about-text { color: #4a4a6a; line-height: 1.8; font-size: 0.95rem; }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-tag { background: var(--accent-light); color: var(--accent); padding: 0.35rem 0.9rem; border-radius: 999px; font-size: 0.8rem; font-weight: 500; border: 1px solid var(--accent)33; }
    .project-card { background: white; border-radius: 16px; padding: 1.25rem; margin-bottom: 1rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06); border: 1px solid #e8e4f8; transition: transform 0.2s, box-shadow 0.2s; }
    .project-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(124,58,237,0.12); }
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem; }
    .project-header h3 { font-size: 1rem; font-weight: 700; color: #1a1a2e; }
    .project-links { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .project-links a { color: var(--accent); font-size: 0.8rem; text-decoration: none; font-weight: 600; }
    .project-links a:hover { text-decoration: underline; }
    .stars { font-size: 0.75rem; color: #f59e0b; }
    .lang-tag { display: inline-block; background: #f3f4f6; color: #6b7280; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.75rem; margin-top: 0.5rem; }
    .tags { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.5rem; }
    .tags span { background: #f3f4f6; color: #6b7280; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.75rem; }
    p { color: #6b7280; font-size: 0.875rem; margin-top: 0.35rem; }
    .edu-item { display: flex; justify-content: space-between; align-items: flex-start; padding: 1rem; background: white; border-radius: 12px; margin-bottom: 0.75rem; border: 1px solid #e8e4f8; }
    .edu-item strong { font-size: 0.95rem; color: #1a1a2e; }
    .edu-desc { color: #9ca3af; font-size: 0.8rem; }
    .year { background: var(--accent-light); color: var(--accent); padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; white-space: nowrap; }
    .contact-section { background: linear-gradient(135deg, var(--accent)11, #4f46e511); border-radius: 20px; padding: 2rem; text-align: center; border: 1px solid var(--accent)22; }
    .contact-section h2 { justify-content: center; }
    .contact-section p { font-size: 1rem; color: #4a4a6a; margin-bottom: 1.5rem; }
    .contact-form { max-width: 500px; margin: 0 auto; }
    .form-group { margin-bottom: 1rem; text-align: left; }
    .form-group label { display: block; font-size: 0.8rem; font-weight: 600; color: #4a4a6a; margin-bottom: 0.35rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 0.75rem 1rem; border: 1px solid #e8e4f8; border-radius: 12px; font-family: inherit; font-size: 0.875rem; outline: none; transition: border-color 0.2s; }
    .form-group input:focus, .form-group textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent)22; }
    .form-group textarea { resize: vertical; min-height: 100px; }
    .submit-btn { background: linear-gradient(135deg, var(--accent), #4f46e5); color: white; border: none; padding: 0.75rem 2rem; border-radius: 12px; font-size: 0.9rem; font-weight: 600; cursor: pointer; width: 100%; transition: opacity 0.2s; }
    .submit-btn:hover { opacity: 0.9; }
    .resume-btn { display: inline-flex; align-items: center; gap: 0.5rem; background: var(--accent); color: white; text-decoration: none; padding: 0.6rem 1.5rem; border-radius: 12px; font-size: 0.875rem; font-weight: 600; margin-top: 1rem; }
    footer { text-align: center; padding: 2rem; color: #9ca3af; font-size: 0.8rem; border-top: 1px solid #e8e4f8; }
    @media (max-width: 600px) { h1 { font-size: 1.8rem; } .hero { padding: 2rem 1rem; } .content { padding: 1rem; } }
  </style>
</head>
<body>
  <div class="hero">
    <div class="hero-inner">
      ${profileImage ? `<img src="${profileImage}" alt="${name}" class="avatar" />` : `<div class="avatar-placeholder">👤</div>`}
      <div>
        <h1>${name || 'Your Name'}</h1>
        <p class="subtitle">${title || 'Developer'}</p>
        <div class="contact-row">
          ${email ? `<span>✉ ${email}</span>` : ''}
          ${phone ? `<span>📞 ${phone}</span>` : ''}
          ${location ? `<span>📍 ${location}</span>` : ''}
        </div>
        <div class="links-row">
          ${github ? `<a href="${github}" target="_blank">GitHub</a>` : ''}
          ${linkedin ? `<a href="${linkedin}" target="_blank">LinkedIn</a>` : ''}
          ${website ? `<a href="${website}" target="_blank">Website</a>` : ''}
        </div>
        ${resumeFile ? `<a href="${resumeFile.data}" download="${resumeFile.name}" class="resume-btn">📄 Download Resume</a>` : ''}
      </div>
    </div>
  </div>

  <div class="content">
    ${about ? `<div class="section"><h2>About Me</h2><p class="about-text">${about}</p></div>` : ''}
    ${skills?.length ? `<div class="section"><h2>Skills</h2><div class="skills-grid">${skillsHTML}</div></div>` : ''}
    ${allProjects.length ? `<div class="section"><h2>Projects</h2>${projectsHTML}</div>` : ''}
    ${education?.length ? `<div class="section"><h2>Education</h2>${educationHTML}</div>` : ''}
    <div class="section contact-section">
      <h2>Get In Touch</h2>
      <p>Have a project in mind? Let's work together!</p>
      <div class="contact-form">
        <div class="form-group"><label>Your Name</label><input type="text" placeholder="John Doe" /></div>
        <div class="form-group"><label>Email</label><input type="email" placeholder="john@example.com" /></div>
        <div class="form-group"><label>Message</label><textarea placeholder="Tell me about your project..."></textarea></div>
        <button class="submit-btn" onclick="alert('Message sent! (Connect a backend to make this work)')">Send Message</button>
      </div>
    </div>
  </div>
  <footer>Built with PortfolioBuilder Pro • ${new Date().getFullYear()}</footer>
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
    a.download = `${(portfolioData.name || 'portfolio').toLowerCase().replace(/\s+/g, '-')}-portfolio.html`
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
      pdf.save(`${(portfolioData.name || 'portfolio').toLowerCase().replace(/\s+/g, '-')}-portfolio.pdf`)
    } catch (err) {
      console.error('PDF generation failed:', err)
      alert('PDF generation failed. Try downloading as HTML instead.')
    }
    setLoading(false)
  }

  const copyShareLink = () => {
    const shareData = btoa(JSON.stringify(portfolioData)).substring(0, 100)
    const url = `${window.location.origin}?portfolio=${shareData}`
    navigator.clipboard.writeText(url).then(() => {
      alert('Share link copied to clipboard!')
    })
    setOpen(false)
  }

  return (
    <div className="relative flex-1">
      <button
        onClick={() => setOpen(!open)}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl font-medium text-sm transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export Portfolio
            <svg className="w-3.5 h-3.5 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </>
        )}
      </button>

      {open && (
        <div className="absolute bottom-full mb-2 left-0 right-0 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden z-20">
          {[
            { icon: '🌐', label: 'Download as HTML', sub: 'Single file, ready to deploy', action: downloadHTML, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
            { icon: '📄', label: 'Download as PDF', sub: 'Print-ready document', action: downloadPDF, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
            { icon: '🔗', label: 'Copy Share Link', sub: 'Share with recruiters', action: copyShareLink, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          ].map((item, i) => (
            <div key={i}>
              {i > 0 && <div className="border-t border-gray-100 dark:border-gray-700" />}
              <button onClick={item.action}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left">
                <div className={`w-9 h-9 ${item.bg} rounded-xl flex items-center justify-center text-lg`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.sub}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
