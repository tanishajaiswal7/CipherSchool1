import React, { useState, useEffect } from 'react'
import EditorPage from './pages/EditorPage'

export default function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className="app-root">
      <EditorPage theme={theme} setTheme={setTheme} />
    </div>
  )
}
