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
  skills: [],
  projects: [],
  education: [],
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  const [portfolioData, setPortfolioData] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolioData')
      return saved ? JSON.parse(saved) : defaultData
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

  return (
    <PortfolioContext.Provider value={{
      portfolioData,
      updateField,
      resetData,
      template,
      setTemplate,
      darkMode,
      setDarkMode,
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => useContext(PortfolioContext)
