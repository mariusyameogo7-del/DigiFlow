import { Clapperboard, FileText, GraduationCap, MapPin, Mail, Megaphone, Palette, Phone, Presentation, ShoppingBag, ThumbsUp } from 'lucide-react'
import { apprisAvecVous, contact, equipe, etapes, faitPourVous, menu, questions, type Service } from './contenu'
import EnTete from './components/EnTete'
import Formulaire from './components/Formulaire'
import Videos from './components/Videos'
import { BoutonWhatsApp } from './components/WhatsApp'

const icones = {
  video: Clapperboard,
  facebook: ThumbsUp,
  visuel: Palette,
  presentation: Presentation,
  marketing: Megaphone,
  vente: ShoppingBag,
  memoire: GraduationCap,
}

const LigneService = ({ s }: { s: Service }) => {
  const Icone = icones[s.icone] ?? FileText
  return (
    <li>
      <span className="icone"><Icone aria-hidden="true" /></span>
      <div>
        <h4>{s.nom}</h4>
        <p>{s.texte}</p>
        <BoutonWhatsApp className="lien" message={`Bonjour Digiflow, je suis intéressé par : ${s.nom}.`}>En parler</BoutonWhatsApp>
      </div>
    </li>
  )
}

const App = () => (
  <>
    <EnTete />
    <main>
      <section id="accueil" className="accueil">
        <div className="large">
          <div className="accroche">
            <h1>Faites-vous connaître. Vendez plus.</h1>
            <p>Digiflow est une agence de communication digitale à Koudougou. Nous créons vos vidéos et vos visuels, et nous animons votre page Facebook pour que vos clients vous trouvent.</p>
            <div className="actions">
              <BoutonWhatsApp message="Bonjour Digiflow, je voudrais un devis.">Demander un devis gratuit</BoutonWhatsApp>
              <a className="bouton clair" href="#realisations">Voir nos vidéos</a>
            </div>
          </div>
          <div className="affiches" aria-hidden="true">
            <img src="videos/erreurs-facebook.webp" alt="" width="540" height="960" />
            <img src="videos/powerpoint.webp" alt="" width="540" height="960" />
            <img src="videos/aicha-delice.webp" alt="" width="540" height="960" />
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="large">
          <h2>Ce que nous faisons</h2>
          <div className="familles">
            <div>
              <h3>Nous le faisons pour vous</h3>
              <ul>{faitPourVous.map((s) => <LigneService key={s.nom} s={s} />)}</ul>
            </div>
            <div className="former">
              <h3>Nous vous formons et vous accompagnons</h3>
              <ul>{apprisAvecVous.map((s) => <LigneService key={s.nom} s={s} />)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="realisations" className="realisations">
        <div className="large">
          <h2>Regardez notre travail</h2>
          <p className="intro">Des vidéos écrites, animées et montées par Digiflow. Touchez une image pour la lancer.</p>
          <Videos />
        </div>
      </section>

      <section className="etapes">
        <div className="large">
          <h2>Comment ça se passe</h2>
          <ol>
            {etapes.map((e) => <li key={e.nom}><h3>{e.nom}</h3><p>{e.texte}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="equipe" className="equipe">
        <div className="large">
          <h2>Trois personnes à votre écoute</h2>
          <ul>
            {equipe.map((m) => (
              <li key={m.nom}>
                <img src={`images/${m.photo}_opt.webp`} alt={`Portrait de ${m.nom}`} width="500" height="725" loading="lazy" />
                <h3>{m.nom}</h3>
                <p>{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="questions">
        <div className="large">
          <h2>Vos questions</h2>
          <div>
            {questions.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.r}</p></details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="large">
          <div>
            <h2>Parlons de votre activité</h2>
            <p>Un seul numéro, pour WhatsApp et pour les appels.</p>
            <ul>
              <li><Phone aria-hidden="true" /><a className="numero" href={`tel:+${contact.numero}`}>{contact.telephone}</a></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><ThumbsUp aria-hidden="true" /><a href={contact.facebook} target="_blank" rel="noopener noreferrer">Notre page Facebook</a></li>
              <li><MapPin aria-hidden="true" />{contact.ville}</li>
            </ul>
          </div>
          <Formulaire />
        </div>
      </section>
    </main>

    <footer>
      <div className="large">
        <div>
          <img src="logo-blanc.webp" alt="Digiflow" width="360" height="371" loading="lazy" />
          <p>L’expertise qui propulse votre succès.</p>
        </div>
        <nav aria-label="Bas de page">
          {menu.map((m) => <a key={m.lien} href={m.lien}>{m.nom}</a>)}
        </nav>
        <nav aria-label="Réseaux">
          <BoutonWhatsApp className="">WhatsApp</BoutonWhatsApp>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          {contact.instagram && <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
        </nav>
        <small>© {new Date().getFullYear()} Digiflow, Koudougou. Ce site n’utilise pas de cookies et n’enregistre pas vos messages.</small>
      </div>
    </footer>
  </>
)

export default App
