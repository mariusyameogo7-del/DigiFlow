import { useState, type FormEvent } from 'react'
import { besoins, whatsapp } from '../contenu'
import { IconeWhatsApp } from './WhatsApp'

// Le site n'enregistre rien : le formulaire prépare un message que le visiteur envoie dans WhatsApp.
const Formulaire = () => {
  const [lien, setLien] = useState('')

  const envoyer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const url = whatsapp(`Bonjour Digiflow, je suis ${d.get('nom')}.\nMon besoin : ${d.get('besoin')}.\n${d.get('message')}`)
    setLien(url)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <form onSubmit={envoyer} onChange={() => setLien('')}>
      <label htmlFor="nom">Votre nom</label>
      <input id="nom" name="nom" autoComplete="name" required />
      <label htmlFor="besoin">Votre besoin</label>
      <select id="besoin" name="besoin">
        {besoins.map((b) => <option key={b}>{b}</option>)}
      </select>
      <label htmlFor="message">Votre message</label>
      <textarea id="message" name="message" rows={4} required placeholder="Votre activité, ce que vous vendez, votre date" />
      <button className="bouton" type="submit"><IconeWhatsApp />Continuer sur WhatsApp</button>
      <p role="status">
        {lien
          ? <>Votre message est prêt. Si WhatsApp ne s’est pas ouvert, <a href={lien} target="_blank" rel="noopener noreferrer">ouvrez-le ici</a>.</>
          : 'WhatsApp s’ouvre avec votre message déjà écrit. Il ne vous reste qu’à l’envoyer.'}
      </p>
    </form>
  )
}

export default Formulaire
