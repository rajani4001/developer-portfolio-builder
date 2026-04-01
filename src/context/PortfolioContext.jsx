import { createContext, useContext, useState, useEffect } from 'react'

const defaultData = {
  name: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  github: '',
  linkedin: '',
  website: '',
  about: '',
  profileImage: null,
  resumeFile: null,
  skills: [],
  projects: [],
  education: [],
  githubUsername: '',
  githubRepos: [],
  contactEmail: '',
  codingProfiles: [],
  sectionOrder: ['about', 'skills', 'projects', 'education', 'contact'],
  themeColor: '#7c3aed',
  fontFamily: 'Inter',
  bgStyle: 'gradient',
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [portfolioData, setPortfolioData] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolioData')
      return saved ? { ...defaultData, ...JSON.parse(saved) } : defaultData
    } catch {
      return defaultData
    }
  })

  const [template, setTemplate] = useState(() => {
    return localStorage.getItem('portfolioTemplate') || 'minimal'
  })

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true'
  })

  const [githubLoading, setGithubLoading] = useState(false)
  const [githubError, setGithubError] = useState('')

  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(portfolioData))
  }, [portfolioData])

  useEffect(() => {
    localStorage.setItem('portfolioTemplate', template)
  }, [template])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const updateField = (field, value) => {
    setPortfolioData(prev => ({ ...prev, [field]: value }))
  }

  const resetData = () => setPortfolioData(defaultData)

  const fetchGithubRepos = async (username) => {
    if (!username.trim()) return
    setGithubLoading(true)
    setGithubError('')
    try {
      const res = await fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=6`)
      if (!res.ok) throw new Error('User not found')
      const repos = await res.json()
      const formatted = repos.map(r => ({
        id: r.id,
        title: r.name,
        description: r.description || '',
        link: r.homepage || '',
        github: r.html_url,
        tags: r.topics || [],
        stars: r.stargazers_count,
        language: r.language,
      }))
      updateField('githubRepos', formatted)
      updateField('githubUsername', username)
    } catch (err) {
      setGithubError(err.message)
    }
    setGithubLoading(false)
  }

  const reorderSections = (newOrder) => {
    updateField('sectionOrder', newOrder)
  }

  return (
    <PortfolioContext.Provider value={{
      portfolioData,
      updateField,
      resetData,
      template,
      setTemplate,
      darkMode,
      setDarkMode,
      fetchGithubRepos,
      githubLoading,
      githubError,
      reorderSections,
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => useContext(PortfolioContext)
