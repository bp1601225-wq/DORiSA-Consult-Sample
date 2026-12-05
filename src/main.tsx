import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './Routes/AppRoutes'
import './index.css'

import { BrowserRouter } from 'react-router'
import { Toaster } from 'sonner'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={4000}
      />

      <App />
    </BrowserRouter>
  </React.StrictMode>,
)