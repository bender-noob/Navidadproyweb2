import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navidad from'./Navidad.jsx'
import './style.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navidad></Navidad>
  </StrictMode>,
)
