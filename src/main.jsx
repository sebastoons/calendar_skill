import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { iniciarPWA } from './pwa.js'
import { iniciarSync } from './sync.js'

iniciarPWA()
iniciarSync()

createRoot(document.getElementById('root')).render(<App />)
