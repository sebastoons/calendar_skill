import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/nunito'
import '@radix-ui/colors/slate.css'
import '@radix-ui/colors/grass.css'
import './styles.css'
import './tema.css'
import { iniciarPWA } from './pwa.js'
import { iniciarSync } from './sync.js'

iniciarPWA()
iniciarSync()

createRoot(document.getElementById('root')).render(<App />)
