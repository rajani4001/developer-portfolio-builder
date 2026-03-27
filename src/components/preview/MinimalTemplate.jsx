export default function MinimalTemplate({ data }) {
  const { name, title, email, phone, location, github, linkedin, website, about, profileImage, skills, projects, education } = data

  return (
    <div className="bg-white text-gray-900 min-h-full font-sans" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="border-b-4 border-indigo-500 pb-6 mb-6 px-8 pt-8 flex items-start gap-6">
        {profileImage && (
          <img src={profileImage} alt={name} className="w-20 h-20 rounded-full object-cover border-2 border-indigo-200 shrink-0" />
        )}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{name || 'Your Name'}</h1>
          <p className="text-indigo-600 font-medium text-lg mt-1">{title || 'Your Title'}</p>
          <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
            {email && <span>✉ {email}</span>}
            {phone && <span>📞 {phone}</span>}
            {location && <span>📍 {location}</span>}
          </div>
          <div className="flex flex-wrap gap-3 mt-1 text-sm">
            {github && <a href={github} className="text-indigo-500 hover:underline">GitHub</a>}
            {linkedin && <a href={linkedin} className="text-indigo-500 hover:underline">LinkedIn</a>}
            {website && <a href={website} className="text-indigo-500 hover:underline">Website</a>}
          </div>
        </div>
      </div>

      <div className="px-8 space-y-6 pb-8">
        {/* About */}
        {about && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-1 mb-2">About Me</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{about}</p>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-1 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium border border-indigo-100">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-1 mb-3">Projects</h2>
            <div className="space-y-3">
              {projects.map(project => (
                <div key={project.id} className="border-l-2 border-indigo-300 pl-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900 text-sm">{project.title}</h3>
                    {project.link && <a href={project.link} className="text-xs text-indigo-500 hover:underline">Live Demo</a>}
                    {project.github && <a href={project.github} className="text-xs text-indigo-500 hover:underline">GitHub</a>}
                  </div>
                  {project.description && <p className="text-xs text-gray-600 mt-0.5">{project.description}</p>}
                  {project.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-1 mb-3">Education</h2>
            <div className="space-y-2">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{edu.degree}</p>
                    {edu.institution && <p className="text-xs text-gray-500">{edu.institution}</p>}
                  </div>
                  {edu.year && <span className="text-xs text-indigo-500 shrink-0 ml-2">{edu.year}</span>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
