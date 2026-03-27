export default function ModernTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about, profileImage, skills, projects, education } = data

  const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Other']

  const grouped = SKILL_CATEGORIES.reduce((acc, cat) => {
    const items = data.skills.filter(s => s.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 min-h-full font-sans" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Hero */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 pt-8 pb-10 text-white">
        <div className="flex items-center gap-5">
          {profileImage ? (
            <img src={profileImage} alt={name} className="w-20 h-20 rounded-2xl object-cover border-2 border-white/30 shrink-0" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold">{(name || 'U')[0]}</span>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold">{name || 'Your Name'}</h1>
            <p className="text-purple-200 font-medium text-lg mt-0.5">{title || 'Your Title'}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-purple-100">
              {email && <span>✉ {email}</span>}
              {location && <span>📍 {location}</span>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-4 text-sm">
          {github && <a href={github} className="px-3 py-1 bg-white/20 rounded-full hover:bg-white/30 transition">GitHub</a>}
          {linkedin && <a href={linkedin} className="px-3 py-1 bg-white/20 rounded-full hover:bg-white/30 transition">LinkedIn</a>}
          {website && <a href={website} className="px-3 py-1 bg-white/20 rounded-full hover:bg-white/30 transition">Website</a>}
          {phone && <span className="px-3 py-1 bg-white/20 rounded-full">{phone}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {about && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">
            <h2 className="text-base font-bold text-purple-700 mb-2">About Me</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{about}</p>
          </div>
        )}

        {skills.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">
            <h2 className="text-base font-bold text-purple-700 mb-3">Skills</h2>
            <div className="space-y-2">
              {Object.entries(grouped).map(([cat, catSkills]) => (
                <div key={cat}>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{cat}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {catSkills.map(skill => (
                      <span key={skill.id} className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium border border-purple-100">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 className="text-base font-bold text-purple-700 mb-3">Projects</h2>
            <div className="grid grid-cols-1 gap-3">
              {projects.map(project => (
                <div key={project.id} className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                    <div className="flex gap-2 shrink-0">
                      {project.link && <a href={project.link} className="text-xs text-purple-600 hover:underline font-medium">Live</a>}
                      {project.github && <a href={project.github} className="text-xs text-purple-600 hover:underline font-medium">GitHub</a>}
                    </div>
                  </div>
                  {project.description && <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{project.description}</p>}
                  {project.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-xs">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">
            <h2 className="text-base font-bold text-purple-700 mb-3">Education</h2>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{edu.degree}</p>
                    {edu.institution && <p className="text-xs text-gray-500">{edu.institution}</p>}
                    {edu.description && <p className="text-xs text-gray-400 mt-0.5">{edu.description}</p>}
                  </div>
                  {edu.year && <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full shrink-0 ml-2">{edu.year}</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
