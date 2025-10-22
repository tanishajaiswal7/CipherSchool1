import React from 'react'
import { SandpackPreview } from '@codesandbox/sandpack-react'
import styles from './PreviewPane.module.css'

export default function PreviewPane({ files }) {
  return (
    <div className={styles.preview}>
      <SandpackPreview />
    </div>
  )
}
