import ContactForm from '../../components/ContactForm'

export default function ModernTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about,
    profileImage, skills, projects, education, githubRepos, themeColor, fontFamily,
    sectionOrder, resumeFile, codingProfiles } = data

  const color = themeColor || '#7c3aed'
  const font = fontFamily || 'Inter'
  const allProjects = [...(projects || []), ...(githubRepos || [])]
  const order = sectionOrder || ['about', 'skills', 'projects', 'education', 'contact']

  const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Other']
  const grouped = SKILL_CATEGORIES.reduce((acc, cat) => {
    const items = (skills || []).filter(s => s.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  const sectionMap = {
    about: about && (
      <div key="about" className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ backgroundColor: `${color}15` }}>👤</span>
          About Me
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">{about}</p>
      </div>
    ),
    skills: (skills || []).length > 0 && (
      <div key="skills" className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ backgroundColor: `${color}15` }}>⚡</span>
          Skills
        </h2>
        <div className="space-y-3">
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat}>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">{cat}</p>
              <div className="flex flex-wrap gap-1.5">
                {catSkills.map(skill => (
                  <span key={skill.id} className="px-2.5 py-1 rounded-lg text-xs font-medium"
                    style={{ backgroundColor: `${color}12`, color }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {Object.keys(grouped).length === 0 && (
            <div className="flex flex-wrap gap-1.5">
              {(skills || []).map(skill => (
                <span key={skill.id} className="px-2.5 py-1 rounded-lg text-xs font-medium"
                  style={{ backgroundColor: `${color}12`, color }}>
                  {skill.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    ),
    projects: allProjects.length > 0 && (
      <div key="projects">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2 px-1" style={{ color }}>
          <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ backgroundColor: `${color}15` }}>🚀</span>
          Projects
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {allProjects.map((project, i) => (
            <div key={project.id || i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                <div className="flex gap-2">
                  {project.link && <a href={project.link} className="text-xs font-semibold" style={{ color }}>Live ↗</a>}
                  {project.github && <a href={project.github} className="text-xs font-semibold" style={{ color }}>GitHub ↗</a>}
                  {project.stars !== undefined && <span className="text-xs text-amber-500">⭐ {project.stars}</span>}
                </div>
              </div>
              {project.description && <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{project.description}</p>}
              <div className="flex flex-wrap gap-1 mt-2">
                {project.language && <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">{project.language}</span>}
                {project.tags?.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${color}12`, color }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    education: education?.length > 0 && (
      <div key="education" className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ backgroundColor: `${color}15` }}>🎓</span>
          Education
        </h2>
        <div className="space-y-3">
          {education.map(edu => (
            <div key={edu.id} className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{edu.degree}</p>
                {edu.institution && <p className="text-xs text-gray-500">{edu.institution}</p>}
                {edu.cgpa && <p className="text-xs text-emerald-600 font-medium mt-0.5">CGPA: {edu.cgpa}</p>}
                {edu.description && <p className="text-xs text-gray-400 mt-0.5">{edu.description}</p>}
              </div>
              {edu.year && <span className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ml-2" style={{ backgroundColor: `${color}12`, color }}>{edu.year}</span>}
            </div>
          ))}
        </div>
      </div>
    ),
    contact: (
      <div key="contact" className="rounded-2xl p-5 border" style={{ background: `linear-gradient(135deg, ${color}08, #4f46e508)`, borderColor: `${color}20` }}>
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ backgroundColor: `${color}15` }}>✉️</span>
          Get In Touch
        </h2>
        <p className="text-xs text-gray-500 mb-3">Have a project in mind? Let's collaborate!</p>
        <ContactForm contactEmail={data.contactEmail} themeColor={color} />
      </div>
    ),
  }

  return (
    <div className="min-h-full" style={{ fontFamily: font, background: `linear-gradient(135deg, ${color}08, #4f46e508, #f0f9ff)` }}>
      {/* Hero */}
      <div className="px-6 pt-8 pb-10 text-white" style={{ background: `linear-gradient(135deg, ${color}, #4f46e5)` }}>
        <div className="flex items-center gap-4">
          {profileImage ? (
            <img src={profileImage} alt={name} className="w-20 h-20 rounded-2xl object-cover border-2 border-white/30 shrink-0 shadow-lg" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold shrink-0">
              {(name || 'U')[0]}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold">{name || 'Your Name'}</h1>
            <p className="text-white/80 font-medium mt-0.5">{title || 'Your Title'}</p>
            <div className="flex flex-wrap gap-2 mt-2 text-xs text-white/70">
              {email && <span>✉ {email}</span>}
              {location && <span>📍 {location}</span>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {github && <a href={github} className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs font-medium transition-colors">GitHub</a>}
          {linkedin && <a href={linkedin} className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs font-medium transition-colors">LinkedIn</a>}
          {website && <a href={website} className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs font-medium transition-colors">Website</a>}
          {phone && <span className="px-3 py-1 bg-white/20 rounded-full text-xs">{phone}</span>}
        </div>
        {resumeFile && (
          <a href={resumeFile.data} download={resumeFile.name}
            className="inline-flex items-center gap-1 mt-3 text-xs font-medium px-3 py-1.5 bg-white rounded-full"
            style={{ color }}>
            📄 Download Resume
          </a>
        )}
      </div>

      <div className="px-6 py-6 space-y-4">
        {order.map(key => sectionMap[key]).filter(Boolean)}
      </div>
    </div>
  )
}
