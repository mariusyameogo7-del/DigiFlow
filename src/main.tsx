import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import App from './App'

const racine = document.getElementById('root')!
const site = <StrictMode><App /></StrictMode>

// Le site publié contient déjà sa page ; en développement, elle est vide.
if (racine.firstElementChild) hydrateRoot(racine, site)
else createRoot(racine).render(site)
