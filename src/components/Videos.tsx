import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { videos } from '../contenu'

const Video = ({ v, active, lancer }: { v: (typeof videos)[number]; active: boolean; lancer: () => void }) => {
  const ref = useRef<HTMLButtonElement>(null)
  return (
    <figure>
      <div className="ecran">
        {active ? (
          <video src={`videos/${v.fichier}.mp4`} poster={`videos/${v.fichier}.webp`} controls autoPlay playsInline aria-label={v.titre} />
        ) : (
          <button ref={ref} onClick={lancer} aria-label={`Lire la vidéo « ${v.titre} »`}>
            <img src={`videos/${v.fichier}.webp`} alt="" width="540" height="960" loading="lazy" />
            <span className="lecture"><Play fill="currentColor" /></span>
          </button>
        )}
      </div>
      <figcaption>
        <h3>{v.titre}</h3>
        <p>{v.texte}</p>
      </figcaption>
    </figure>
  )
}

// La vidéo n'est téléchargée qu'au clic, pour économiser les données du visiteur.
const Videos = () => {
  const [active, setActive] = useState('')
  return (
    <div className="videos" tabIndex={0} role="group" aria-label="Nos vidéos">
      {videos.map((v) => (
        <Video key={v.fichier} v={v} active={active === v.fichier} lancer={() => setActive(v.fichier)} />
      ))}
    </div>
  )
}

export default Videos
