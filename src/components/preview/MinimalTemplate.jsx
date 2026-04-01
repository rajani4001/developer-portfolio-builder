import ContactForm from '../../components/ContactForm'

export default function MinimalTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about,
    profileImage, skills, projects, education, githubRepos, themeColor, fontFamily,
    sectionOrder, resumeFile, contactEmail, codingProfiles } = data

  const color = themeColor || '#6366f1'
  const font = fontFamily || 'Inter'
  const allProjects = [...(projects || []), ...(githubRepos || [])]
  const order = sectionOrder || ['about', 'skills', 'projects', 'education', 'contact']

  const sectionMap = {
    about: about && (
      <section key="about" className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color }}>About Me</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{about}</p>
      </section>
    ),
    skills: skills?.length > 0 && (
      <section key="skills" className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color }}>Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill.id} className="px-3 py-1 rounded-full text-xs font-medium border"
              style={{ backgroundColor: `${color}15`, color, borderColor: `${color}30` }}>
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ),
    projects: allProjects.length > 0 && (
      <section key="projects" className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color }}>Projects</h2>
        <div className="space-y-3">
          {allProjects.map((project, i) => (
            <div key={project.id || i} className="border-l-2 pl-3 py-1 hover:pl-4 transition-all duration-200"
              style={{ borderColor: color }}>
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <h3 className="font-semibold text-gray-900 text-sm">{project.title}</h3>
                <div className="flex gap-2">
                  {project.link && <a href={project.link} className="text-xs font-medium hover:underline" style={{ color }}>Live ↗</a>}
                  {project.github && <a href={project.github} className="text-xs font-medium hover:underline" style={{ color }}>GitHub ↗</a>}
                  {project.stars !== undefined && <span className="text-xs text-amber-500">⭐ {project.stars}</span>}
                </div>
              </div>
              {project.description && <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{project.description}</p>}
              {project.language && <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded mt-1 inline-block">{project.language}</span>}
              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">{tag}</span>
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
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color }}>Education</h2>
        <div className="space-y-2">
          {education.map(edu => (
            <div key={edu.id} className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900 text-sm">{edu.degree}</p>
                {edu.institution && <p className="text-xs text-gray-500">{edu.institution}</p>}
                {edu.cgpa && <p className="text-xs text-emerald-600 font-medium mt-0.5">CGPA: {edu.cgpa}</p>}
              </div>
              {edu.year && <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${color}15`, color }}>{edu.year}</span>}
            </div>
          ))}
        </div>
      </section>
    ),
    contact: (
      <section key="contact" className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color }}>Contact</h2>
        <div className="p-4 rounded-xl border" style={{ backgroundColor: `${color}08`, borderColor: `${color}20` }}>
          <p className="text-xs text-gray-500 mb-3">Get in touch for opportunities or collaborations</p>
          <ContactForm contactEmail={data.contactEmail} themeColor={color} />
        </div>
      </section>
    ),
  }

  return (
    <div className="bg-white text-gray-900 min-h-full" style={{ fontFamily: font }}>
      {/* Header */}
      <div className="px-8 pt-8 pb-6 border-b-4" style={{ borderColor: color }}>
        <div className="flex items-start gap-5">
          {profileImage ? (
            <img src={profileImage} alt={name} className="w-20 h-20 rounded-2xl object-cover shadow-md shrink-0" />
          ) : (
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-md"
              style={{ background: `linear-gradient(135deg, ${color}, #4f46e5)` }}>
              {(name || 'U')[0]}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{name || 'Your Name'}</h1>
            <p className="font-semibold text-base mt-0.5" style={{ color }}>{title || 'Your Title'}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
              {email && <span>✉ {email}</span>}
              {phone && <span>📞 {phone}</span>}
              {location && <span>📍 {location}</span>}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {github && <a href={github} className="text-xs font-medium hover:underline" style={{ color }}>GitHub</a>}
              {linkedin && <a href={linkedin} className="text-xs font-medium hover:underline" style={{ color }}>LinkedIn</a>}
              {website && <a href={website} className="text-xs font-medium hover:underline" style={{ color }}>Website</a>}
              {codingProfiles?.map(p => (
                <a key={p.id} href={p.url} target="_blank" rel="noreferrer"
                  className="text-xs font-medium hover:underline" style={{ color }}>{p.platform}</a>
              ))}
            </div>
            {resumeFile && (
              <a href={resumeFile.data} download={resumeFile.name}
                className="inline-flex items-center gap-1 mt-2 text-xs font-medium px-3 py-1 rounded-full text-white"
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
