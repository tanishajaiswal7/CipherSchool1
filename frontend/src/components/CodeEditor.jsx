import React from 'react'
import { Sandpack } from '@codesandbox/sandpack-react'
import styles from './CodeEditor.module.css'

// This component renders the Sandpack editor with files passed in as `files` and selects the active file
export default function CodeEditor({ files, activePath, updateFile }) {
  const filesForSandpack = {}
  Object.keys(files).forEach(k => filesForSandpack[k] = files[k])

  return (
    <div className={styles.wrapper}>
      <Sandpack
        template="react"
        files={filesForSandpack}
        options={{
          autorun: true,
          showLineNumbers: true,
          visibleFiles: Object.keys(filesForSandpack),
          activeFile: activePath ? activePath.replace(/^\//, '') : Object.keys(filesForSandpack)[0]
        }}
        theme="dark"
      />
    </div>
  )
}
