export default function DarkTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about, profileImage, skills, projects, education } = data

  return (
    <div className="bg-gray-900 text-gray-100 min-h-full font-sans" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b border-cyan-500/30 px-8 pt-8 pb-6">
        <div className="flex items-start gap-5">
          {profileImage ? (
            <img src={profileImage} alt={name} className="w-20 h-20 rounded-full object-cover border-2 border-cyan-400 shrink-0" />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-white">{(name || 'U')[0]}</span>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-white">{name || 'Your Name'}</h1>
            <p className="text-cyan-400 font-medium text-lg mt-1">{title || 'Your Title'}</p>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-400">
              {email && <span>✉ {email}</span>}
              {phone && <span>📞 {phone}</span>}
              {location && <span>📍 {location}</span>}
            </div>
            <div className="flex flex-wrap gap-3 mt-1 text-sm">
              {github && <a href={github} className="text-cyan-400 hover:text-cyan-300">GitHub</a>}
              {linkedin && <a href={linkedin} className="text-cyan-400 hover:text-cyan-300">LinkedIn</a>}
              {website && <a href={website} className="text-cyan-400 hover:text-cyan-300">Website</a>}
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {about && (
          <section>
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-2">About Me</h2>
            <p className="text-gray-300 text-sm leading-relaxed">{about}</p>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="px-2.5 py-1 bg-gray-800 text-cyan-300 rounded text-xs font-medium border border-cyan-500/30">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-3">Projects</h2>
            <div className="space-y-3">
              {projects.map(project => (
                <div key={project.id} className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-white text-sm">{project.title}</h3>
                    {project.link && <a href={project.link} className="text-xs text-cyan-400 hover:underline">Live</a>}
                    {project.github && <a href={project.github} className="text-xs text-cyan-400 hover:underline">GitHub</a>}
                  </div>
                  {project.description && <p className="text-xs text-gray-400 mt-1">{project.description}</p>}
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
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-3">Education</h2>
            <div className="space-y-2">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-white text-sm">{edu.degree}</p>
                    {edu.institution && <p className="text-xs text-gray-400">{edu.institution}</p>}
                  </div>
                  {edu.year && <span className="text-xs text-cyan-400 shrink-0 ml-2">{edu.year}</span>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
