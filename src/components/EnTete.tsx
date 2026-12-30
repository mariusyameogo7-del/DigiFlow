import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { menu } from '../contenu'
import { BoutonWhatsApp } from './WhatsApp'

const EnTete = () => {
  const [ouvert, setOuvert] = useState(false)
  return (
    <header className="entete">
      <div className="large">
        <a className="marque" href="#accueil" onClick={() => setOuvert(false)}>
          <span><img src="logo.webp" alt="" width="300" height="273" /></span>
          Digiflow
        </a>
        <nav id="menu" className={ouvert ? 'ouvert' : ''} aria-label="Menu principal">
          {menu.map((m) => (
            <a key={m.lien} href={m.lien} onClick={() => setOuvert(false)}>{m.nom}</a>
          ))}
        </nav>
        <BoutonWhatsApp className="bouton petit">WhatsApp</BoutonWhatsApp>
        <button className="burger" aria-expanded={ouvert} aria-controls="menu" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOuvert(!ouvert)}>
          {ouvert ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

export default EnTete
