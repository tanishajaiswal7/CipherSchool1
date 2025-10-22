import React, { useState } from 'react'
import styles from './FileExplorer.module.css'
import { FiFilePlus, FiTrash2, FiEdit } from 'react-icons/fi'

export default function FileExplorer({ files, activePath, setActivePath, addFile, deleteFile, renameFile }) {
  const [renaming, setRenaming] = useState(null)
  const [name, setName] = useState('')

  function startRename(path) {
    setRenaming(path)
    setName(path)
  }

  function commitRename(oldPath) {
    if (!name) return setRenaming(null)
    renameFile(oldPath, name)
    setRenaming(null)
  }

  return (
    <div>
      <div className={styles.header}>
        <strong>Files</strong>
        <div>
          <button className={styles.icon} onClick={addFile} title="Add file"><FiFilePlus /></button>
        </div>
      </div>

      <ul className={styles.list}>
        {files.map(f => (
          <li key={f.path} className={f.path === activePath ? styles.active : ''} onClick={() => setActivePath(f.path)}>
            {renaming === f.path ? (
              <div className={styles.renameRow}>
                <input value={name} onChange={e => setName(e.target.value)} />
                <button onClick={() => commitRename(f.path)}>OK</button>
              </div>
            ) : (
              <>
                <span className={styles.path}>{f.path.replace(/^\//, '')}</span>
                <div className={styles.actions}>
                  <button className={styles.icon} onClick={(e) => { e.stopPropagation(); startRename(f.path) }} title="Rename"><FiEdit /></button>
                  <button className={styles.icon} onClick={(e) => { e.stopPropagation(); deleteFile(f.path) }} title="Delete"><FiTrash2 /></button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
