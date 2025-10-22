import React, { useEffect, useState, useMemo } from 'react'
import Navbar from '../components/Navbar'
import FileExplorer from '../components/FileExplorer'
import CodeEditor from '../components/CodeEditor'
import PreviewPane from '../components/PreviewPane'
import styles from './EditorPage.module.css'
import axios from 'axios'
import { SandpackProvider } from '@codesandbox/sandpack-react'

const DEFAULT_FILES = [
  {
    path: '/src/main.jsx',
    content: `import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)
`
  },
  {
    path: '/src/App.jsx',
    content: `import React from 'react'

export default function App() {
  return (
    <div style={{padding:20}}>
      <h1>Hello from CipherStudio</h1>
      <p>Edit this file and see live preview.</p>
    </div>
  )
}
`
  },
  {
    path: '/src/index.css',
    content: `body { font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; margin:0; }
h1 { color: #111 }
`
  },
  {
    path: '/sandbox.config.json',
    content: JSON.stringify({
      dependencies: {
        react: '18.2.0',
        'react-dom': '18.2.0'
      }
    }, null, 2)
  }
]

function makeId() {
  return Math.random().toString(36).slice(2, 9)
}

export default function EditorPage({ theme, setTheme }) {
  const [files, setFiles] = useState(() => {
    try {
      const raw = localStorage.getItem('cipherstudio:project')
      if (raw) return JSON.parse(raw).files
    } catch (e) {}
    return DEFAULT_FILES
  })
  const [activePath, setActivePath] = useState(files[0].path)
  const [projectId, setProjectId] = useState(null)
  const [title, setTitle] = useState('Untitled Project')

  useEffect(() => {
    localStorage.setItem('cipherstudio:project', JSON.stringify({ title, files, projectId }))
  }, [files, title, projectId])

  const sandpackFiles = useMemo(() => {
    const res = {}
    files.forEach(f => { res[f.path.replace(/^\//, '')] = f.content })
    return res
  }, [files])

  const customSetup = useMemo(() => ({
    dependencies: {
      react: '18.2.0',
      'react-dom': '18.2.0'
    }
  }), [])

  function addFile() {
    const newPath = `/src/file_${makeId()}.jsx`
    const newFiles = [{ path: newPath, content: `export default function Comp(){ return <div>New file</div> }` }, ...files]
    setFiles(newFiles)
    setActivePath(newPath)
  }

  function deleteFile(path) {
    const next = files.filter(f => f.path !== path)
    setFiles(next)
    if (activePath === path && next.length) setActivePath(next[0].path)
  }

  function updateFile(path, content) {
    setFiles(prev => prev.map(f => f.path === path ? { ...f, content } : f))
  }

  function renameFile(oldPath, newPath) {
    setFiles(prev => prev.map(f => f.path === oldPath ? { ...f, path: newPath } : f))
    if (activePath === oldPath) setActivePath(newPath)
  }

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  async function saveToServer() {
    try {
      const payload = { projectId, title, files }
      const res = await axios.post(`${API_BASE}/api/projects/save`, payload)
      if (res.data && res.data.projectId) setProjectId(res.data.projectId)
      alert('Saved to server')
    } catch (err) {
      console.error(err)
      alert('Failed to save to server. Check backend and .env')
    }
  }

  async function loadFromServer(id) {
    try {
      const res = await axios.get(`${API_BASE}/api/projects/load/${id}`)
      if (res.data) {
        setTitle(res.data.title || 'Untitled Project')
        setFiles(res.data.files)
        setProjectId(res.data.projectId)
        setActivePath(res.data.files[0]?.path || DEFAULT_FILES[0].path)
      }
    } catch (err) {
      console.error(err)
      alert('Failed to load from server')
    }
  }

  return (
    <div className={styles.container}>
      <Navbar onSave={() => saveToServer()} theme={theme} setTheme={setTheme} title={title} setTitle={setTitle} />
      <div className={styles.main}>
        <div className={styles.sidebar}>
          <FileExplorer files={files} activePath={activePath} setActivePath={setActivePath} addFile={addFile} deleteFile={deleteFile} renameFile={renameFile} />
        </div>

        <SandpackProvider template="react" files={sandpackFiles} customSetup={customSetup}>
          <div className={styles.editor}>
            <CodeEditor files={sandpackFiles} activePath={activePath} updateFile={updateFile} />
          </div>

          <div className={styles.preview}>
            <PreviewPane files={sandpackFiles} />
          </div>
        </SandpackProvider>
      </div>

      <div style={{ padding: 12, display: 'flex', gap: 8 }}>
        <button onClick={() => { const id = prompt('Enter project id to load'); if (id) loadFromServer(id) }}>Load from server</button>
        <button onClick={() => { localStorage.clear(); alert('localStorage cleared') }}>Clear localStorage</button>
      </div>
    </div>
  )
}
