import ContactForm from '../../components/ContactForm'

export default function DarkTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about,
    profileImage, skills, projects, education, githubRepos, themeColor, fontFamily,
    sectionOrder, resumeFile, codingProfiles } = data

  const color = themeColor || '#22d3ee'
  const font = fontFamily || 'Inter'
  const allProjects = [...(projects || []), ...(githubRepos || [])]
  const order = sectionOrder || ['about', 'skills', 'projects', 'education', 'contact']

  const sectionMap = {
    about: about && (
      <section key="about" className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: color }} />
          About Me
        </h2>
        <p className="text-gray-300 text-sm leading-relaxed">{about}</p>
      </section>
    ),
    skills: skills?.length > 0 && (
      <section key="skills" className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: color }} />
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill.id} className="px-2.5 py-1 rounded text-xs font-medium border"
              style={{ backgroundColor: `${color}15`, color, borderColor: `${color}30` }}>
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ),
    projects: allProjects.length > 0 && (
      <section key="projects" className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: color }} />
          Projects
        </h2>
        <div className="space-y-3">
          {allProjects.map((project, i) => (
            <div key={project.id || i} className="bg-gray-800 rounded-xl p-3 border border-gray-700 hover:border-opacity-60 transition-all"
              style={{ '--hover-color': color }}>
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <h3 className="font-semibold text-white text-sm">{project.title}</h3>
                <div className="flex gap-2">
                  {project.link && <a href={project.link} className="text-xs font-medium" style={{ color }}>Live ↗</a>}
                  {project.github && <a href={project.github} className="text-xs font-medium" style={{ color }}>GitHub ↗</a>}
                  {project.stars !== undefined && <span className="text-xs text-amber-400">⭐ {project.stars}</span>}
                </div>
              </div>
              {project.description && <p className="text-xs text-gray-400 mt-1 leading-relaxed">{project.description}</p>}
              {project.language && <span className="text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded mt-1 inline-block">{project.language}</span>}
              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-1.5 py-0.5 bg-gray-700 text-gray-300 rounded text-xs">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education?.length > 0 && (
      <section key="education" className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: color }} />
          Education
        </h2>
        <div className="space-y-2">
          {education.map(edu => (
            <div key={edu.id} className="flex justify-between items-start bg-gray-800 rounded-xl p-3 border border-gray-700">
              <div>
                <p className="font-semibold text-white text-sm">{edu.degree}</p>
                {edu.institution && <p className="text-xs text-gray-400">{edu.institution}</p>}
                {edu.cgpa && <p className="text-xs text-emerald-400 font-medium mt-0.5">CGPA: {edu.cgpa}</p>}
              </div>
              {edu.year && <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ backgroundColor: `${color}20`, color }}>{edu.year}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    contact: (
      <section key="contact" className="mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color }}>
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: color }} />
          Contact
        </h2>
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <p className="text-xs text-gray-400 mb-3">Let's build something amazing together</p>
          <ContactForm contactEmail={data.contactEmail} themeColor={color} />
        </div>
      </section>
    ),
  }

  return (
    <div className="bg-gray-900 text-gray-100 min-h-full" style={{ fontFamily: font }}>
      {/* Header */}
      <div className="px-8 pt-8 pb-6" style={{ background: `linear-gradient(135deg, #111827, #1f2937)`, borderBottom: `1px solid ${color}30` }}>
        <div className="flex items-start gap-5">
          {profileImage ? (
            <img src={profileImage} alt={name} className="w-20 h-20 rounded-2xl object-cover border-2 shrink-0" style={{ borderColor: color }} />
          ) : (
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0"
              style={{ background: `linear-gradient(135deg, ${color}40, #4f46e540)`, color }}>
              {(name || 'U')[0]}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">{name || 'Your Name'}</h1>
            <p className="font-semibold text-base mt-0.5" style={{ color }}>{title || 'Your Title'}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
              {email && <span>✉ {email}</span>}
              {phone && <span>📞 {phone}</span>}
              {location && <span>📍 {location}</span>}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {github && <a href={github} className="text-xs font-medium" style={{ color }}>GitHub</a>}
              {linkedin && <a href={linkedin} className="text-xs font-medium" style={{ color }}>LinkedIn</a>}
              {website && <a href={website} className="text-xs font-medium" style={{ color }}>Website</a>}
              {codingProfiles?.map(p => (
                <a key={p.id} href={p.url} target="_blank" rel="noreferrer"
                  className="text-xs font-medium" style={{ color }}>{p.platform}</a>
              ))}
            </div>
            {resumeFile && (
              <a href={resumeFile.data} download={resumeFile.name}
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium px-3 py-1 rounded-full text-gray-900"
                style={{ backgroundColor: color }}>
                📄 Download Resume
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="px-8 py-6">
        {order.map(key => sectionMap[key]).filter(Boolean)}
      </div>
    </div>
  )
}
