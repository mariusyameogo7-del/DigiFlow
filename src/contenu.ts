// Tous les textes modifiables du site sont ici.

export const contact = {
  telephone: '+226 74 51 48 82',
  numero: '22674514882',
  email: 'digiflow42@gmail.com',
  ville: 'Koudougou, Burkina Faso',
  facebook: 'https://www.facebook.com/profile.php?id=61581465117188',
  // Coller ici l'adresse du compte Instagram quand il sera créé\u00a0: le lien apparaîtra tout seul.
  instagram: '',
}

export const whatsapp = (message = 'Bonjour Digiflow, je voudrais un renseignement.') =>
  `https://wa.me/${contact.numero}?text=${encodeURIComponent(message)}`

export const menu = [
  { nom: 'Services', lien: '#services' },
  { nom: 'Réalisations', lien: '#realisations' },
  { nom: 'Équipe', lien: '#equipe' },
  { nom: 'Questions', lien: '#questions' },
  { nom: 'Contact', lien: '#contact' },
]

export const defilant = ['Vidéos publicitaires', 'Gestion de page Facebook', 'Création de sites web', 'Identité visuelle', 'Présentations PowerPoint', 'Marketing digital', 'Vente en ligne', 'Mémoires et rapports']

export const reperes = [
  { valeur: '3', nom: 'personnes', texte: 'dans l’équipe, du premier message à la livraison' },
  { valeur: '1', nom: 'numéro', texte: 'pour tout suivre, par WhatsApp ou par appel' },
  { valeur: '0 F', nom: 'le devis', texte: 'gratuit, avant de vous engager' },
]

export interface Service {
  nom: string
  accent: string
  texte: string
  points: string[]
  icone: 'video' | 'facebook' | 'site' | 'visuel' | 'presentation' | 'formation' | 'memoire'
}

export const services: Service[] = [
  { nom: 'Votre page Facebook', accent: 'toujours active', icone: 'facebook', texte: 'Nous préparons vos publications, vos visuels et votre calendrier pour que vos clients vous trouvent et vous écrivent.', points: ['Calendrier de publication', 'Textes et visuels', 'Conseils pour vendre'] },
  { nom: 'Vidéos publicitaires', accent: 'et montage', icone: 'video', texte: 'Du script au montage, pour Facebook, TikTok et les statuts WhatsApp. Vos produits au premier plan, votre contact à la fin.', points: ['Script et voix off', 'Sous-titres et musique', 'Formats pour chaque réseau'] },
  { nom: 'Sites web', accent: 'pour votre activité', icone: 'site', texte: 'Un site clair qui présente ce que vous faites et conduit vos visiteurs jusqu’à vous, sur téléphone comme sur ordinateur.', points: ['Sites vitrines', 'Contact par WhatsApp', 'Mise en ligne et nom de domaine'] },
  { nom: 'Une identité visuelle', accent: 'cohérente', icone: 'visuel', texte: 'Un logo clair et des supports qui se ressemblent, de votre enseigne à vos réseaux sociaux.', points: ['Logos', 'Flyers', 'Cartes de visite'] },
  { nom: 'Présentations PowerPoint', accent: 'animées', icone: 'presentation', texte: 'Bilan, projet ou soutenance\u00a0: des diapositives soignées, dans un fichier que vous pouvez modifier.', points: ['Bilans et projets', 'Soutenances', 'Modèles réutilisables'] },
  { nom: 'Formations', accent: 'et coaching', icone: 'formation', texte: 'Nous vous apprenons à faire connaître votre activité en ligne et à conclure vos ventes.', points: ['Marketing digital', 'Techniques de vente en ligne', 'Accompagnement sur votre page'] },
  { nom: 'Accompagnement', accent: 'pour les mémoires', icone: 'memoire', texte: 'Nous aidons les étudiants et les professionnels à structurer et à présenter leurs mémoires et rapports.', points: ['Méthode et plan', 'Correction', 'Mise en forme'] },
]

export const videos = [
  { fichier: 'aicha-delice', titre: 'Aïcha Délice', texte: 'Publicité pour une pâtisserie. Démonstration, marque inventée.' },
  { fichier: 'powerpoint', titre: 'Un bilan qu’on écoute', texte: 'Présentation PowerPoint animée. Démonstration, entreprise fictive.' },
  { fichier: 'erreurs-facebook', titre: '3 erreurs sur Facebook', texte: 'Conseil Digiflow pour les pages qui ne vendent pas.' },
  { fichier: 'ventes-de-fetes', titre: 'Préparer ses ventes de fêtes', texte: 'Conseil Digiflow pour les commerçants.' },
]

export const etapes = [
  { nom: 'Vous nous écrivez', texte: 'Quelques lignes sur WhatsApp\u00a0: votre activité, ce que vous voulez vendre, votre date.' },
  { nom: 'Nous proposons', texte: 'Une idée adaptée à vos clients et un devis clair, avant de commencer.' },
  { nom: 'Vous validez', texte: 'Vous voyez le travail, vous demandez vos corrections.' },
  { nom: 'Vous publiez', texte: 'Vous recevez vos fichiers dans les bons formats, prêts à partager.' },
]

export interface Membre {
  nom: string
  fonction: string
  domaine: string
  photo: string
  // Adresses complètes des profils. Un réseau absent ne s'affiche pas.
  liens: { facebook?: string; linkedin?: string; instagram?: string }
}

export const equipe: Membre[] = [
  { nom: 'Marius Yameogo', fonction: 'Fondateur et CEO', domaine: 'Marketing digital', photo: 'Marius', liens: { facebook: 'https://www.facebook.com/profile.php?id=100094013331592' } },
  { nom: 'Achille Damiba', fonction: 'Infographiste', domaine: 'Identité et supports visuels', photo: 'Damiba', liens: { facebook: 'https://www.facebook.com/achille.damiba.3' } },
  { nom: 'Gloria Loye', fonction: 'Chargée de communication', domaine: 'Voix off', photo: 'Gloria', liens: { facebook: 'https://www.facebook.com/gloria.loye' } },
]

export const questions = [
  { q: 'Combien coûte une vidéo, un site web ou la gestion d’une page\u00a0?', r: 'Le prix dépend de votre besoin\u00a0: durée, nombre de pages ou de visuels, délai. Écrivez-nous sur WhatsApp, le devis est gratuit.' },
  { q: 'Comment commencer\u00a0?', r: 'Envoyez un message au +226 74 51 48 82 avec votre activité et ce que vous souhaitez. Des photos de vos produits nous aident beaucoup.' },
  { q: 'Je n’ai pas encore de logo ni de page Facebook. C’est un problème\u00a0?', r: 'Non. Nous pouvons commencer par là\u00a0: le logo d’abord, puis la page et les premières publications.' },
  { q: 'Pourrai-je modifier ma présentation PowerPoint moi-même\u00a0?', r: 'Oui. Vous recevez le fichier PowerPoint, avec des textes et des chiffres que vous pouvez changer.' },
  { q: 'Comment aidez-vous les étudiants\u00a0?', r: 'Nous les accompagnons sur la méthode, le plan, la correction et la mise en forme du mémoire, ainsi que sur la présentation de soutenance.' },
  { q: 'Où êtes-vous\u00a0?', r: 'À Koudougou. Les échanges se font aussi à distance, par WhatsApp.' },
]

export const besoins = [
  'Une vidéo publicitaire',
  'La gestion de ma page Facebook',
  'Un site web',
  'Un logo, un flyer ou une carte de visite',
  'Une présentation PowerPoint',
  'Une formation ou un coaching',
  'Un accompagnement pour mon mémoire',
  'Autre chose',
]
