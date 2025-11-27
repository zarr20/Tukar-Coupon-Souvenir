import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ScannerSlug from './scannerSlug'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-5 bg-gray-900 text-gray-100">
      <ScannerSlug />
    </div>
  </StrictMode>,
)
