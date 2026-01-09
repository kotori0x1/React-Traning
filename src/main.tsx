import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import * as React from 'react'
import './index.css'
import App from './App.tsx'

// Previewコンポーネントで使用するためにReactをグローバルに設定
(window as any).React = React

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
