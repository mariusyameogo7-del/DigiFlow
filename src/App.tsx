import type { ReactNode } from 'react'
import { ArrowRight, Check, Clapperboard, Facebook, Globe, GraduationCap, Instagram, Linkedin, Mail, MapPin, Megaphone, Palette, Phone, Presentation, ThumbsUp } from 'lucide-react'
import { contact, defilant, equipe, etapes, menu, questions, reperes, services } from './contenu'
import EnTete from './components/EnTete'
import Formulaire from './components/Formulaire'
import Videos from './components/Videos'
import { BoutonWhatsApp } from './components/WhatsApp'

const icones = {
  facebook: ThumbsUp,
  video: Clapperboard,
  site: Globe,
  visuel: Palette,
  presentation: Presentation,
  formation: Megaphone,
  memoire: GraduationCap,
}

const reseaux = [
  { cle: 'facebook', nom: 'Facebook', Icone: Facebook },
  { cle: 'linkedin', nom: 'LinkedIn', Icone: Linkedin },
  { cle: 'instagram', nom: 'Instagram', Icone: Instagram },
] as const

const Titre = ({ children, intro }: { children: ReactNode; intro?: string }) => (
  <div className="titre">
    <h2>{children}</h2>
    {intro && <p>{intro}</p>}
  </div>
)

const App = () => (
  <>
    <a className="passer" href="#contenu">Aller au contenu</a>
    <EnTete />
    <main id="contenu">
      <section id="accueil" className="accueil">
        <div className="large">
          <h1><span>L’agence digitale</span> qui fait vendre vos produits et services</h1>
          <p>Digiflow accompagne les entreprises, les commerces et les organisations du Burkina Faso&nbsp;: vidéos, page Facebook, sites web, identité visuelle et formations.</p>
          <div className="actions">
            <BoutonWhatsApp message="Bonjour Digiflow, je voudrais un devis.">Obtenir un devis gratuit</BoutonWhatsApp>
            <a className="bouton contour" href="#realisations">Voir nos réalisations</a>
          </div>
        </div>
      </section>

      <div className="defilant" aria-hidden="true">
        <div>{[...defilant, ...defilant].map((d, i) => <span key={i}>{d}</span>)}</div>
      </div>

      <section className="apropos">
        <div className="large">
          <dl>
            {reperes.map((r) => (
              <div key={r.nom}>
                <dt><b>{r.valeur}</b> {r.nom}</dt>
                <dd>{r.texte}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h2>Une équipe burkinabè qui <span>connaît votre marché</span></h2>
            <p>Nous vivons et travaillons à Koudougou. Nous parlons à vos clients avec des mots, des images et des exemples qu’ils reconnaissent.</p>
            <p>Chaque projet commence par votre activité&nbsp;: ce que vous vendez, à qui, et ce qui freine vos ventes aujourd’hui. Le format vient ensuite.</p>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="large">
          <Titre intro="Sept services, à prendre séparément ou ensemble.">Nos domaines <span>d’expertise</span></Titre>
          <ul>
            {services.map((s) => {
              const Icone = icones[s.icone]
              return (
                <li key={s.nom}>
                  <Icone className="icone" aria-hidden="true" />
                  <h3>{s.nom} <span>{s.accent}</span></h3>
                  <p>{s.texte}</p>
                  <ul>{s.points.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}</ul>
                  <BoutonWhatsApp className="lien" message={`Bonjour Digiflow, je voudrais un renseignement : ${s.nom} ${s.accent}.`}>En parler sur WhatsApp</BoutonWhatsApp>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="realisations" className="realisations">
        <div className="large">
          <Titre intro="Des vidéos écrites, animées et montées par Digiflow. Touchez une image pour la lancer.">Quelques <span>réalisations</span></Titre>
          <Videos />
        </div>
      </section>

      <section className="etapes">
        <div className="large">
          <Titre intro="Quatre étapes, et rien ne part sans votre accord.">Comment nous <span>travaillons</span></Titre>
          <ol>
            {etapes.map((e, i) => (
              <li key={e.nom}>
                <b aria-hidden="true">{i + 1}</b>
                <h3>{e.nom}</h3>
                <p>{e.texte}</p>
                {i < etapes.length - 1 && <ArrowRight aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="equipe" className="equipe">
        <div className="large">
          <Titre intro="Vous savez à qui vous parlez.">L’équipe <span>derrière</span> vos projets</Titre>
          <ul>
            {equipe.map((m) => (
              <li key={m.nom}>
                <img src={`images/${m.photo}_opt.webp`} alt={`Portrait de ${m.nom}`} width="500" height="725" loading="lazy" />
                <div>
                  <h3>{m.nom}</h3>
                  <p className="fonction">{m.fonction}</p>
                  <p>{m.domaine}</p>
                  {Object.values(m.liens).some(Boolean) && (
                    <div className="reseaux">
                      {reseaux.map(({ cle, nom, Icone }) => m.liens[cle] && (
                        <a key={cle} href={m.liens[cle]} target="_blank" rel="noopener noreferrer" aria-label={`${nom} : profil de ${m.nom}`}><Icone aria-hidden="true" />{Object.values(m.liens).filter(Boolean).length === 1 && nom}</a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="questions">
        <div className="large">
          <Titre>Vos questions, <span>nos réponses</span></Titre>
          <div>
            {questions.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.r}</p></details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="large">
          <div>
            <h2>Prêt à démarrer <span>votre projet&nbsp;?</span></h2>
            <p>Dites-nous ce que vous voulez vendre ou faire connaître. Le devis est gratuit et sans engagement.</p>
            <ul>
              <li><Phone aria-hidden="true" /><div>WhatsApp et appels<a href={`tel:+${contact.numero}`}>{contact.telephone}</a></div></li>
              <li><Mail aria-hidden="true" /><div>E-mail<a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>
              <li><MapPin aria-hidden="true" /><div>Adresse<b>{contact.ville}</b></div></li>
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
          <h3>Navigation</h3>
          {menu.map((m) => <a key={m.lien} href={m.lien}>{m.nom}</a>)}
        </nav>
        <nav aria-label="Nous suivre">
          <h3>Nous suivre</h3>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          {contact.instagram && <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
          <BoutonWhatsApp className="">WhatsApp</BoutonWhatsApp>
        </nav>
        <nav aria-label="Coordonnées">
          <h3>Contact</h3>
          <a href={`tel:+${contact.numero}`}>{contact.telephone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.ville}</span>
        </nav>
        <small>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Digiflow. Ce site n’utilise pas de cookies et n’enregistre pas vos messages.</small>
      </div>
    </footer>
  </>
)

export default App
