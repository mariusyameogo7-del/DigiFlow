// Tous les textes modifiables du site sont ici.

export const contact = {
  telephone: '+226 74 51 48 82',
  numero: '22674514882',
  email: 'digiflow42@gmail.com',
  ville: 'Koudougou, Burkina Faso',
  facebook: 'https://www.facebook.com/profile.php?id=61581465117188',
  // Coller ici l'adresse du compte Instagram quand il sera créé : le lien apparaîtra tout seul.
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

export interface Service {
  nom: string
  texte: string
  icone: 'video' | 'facebook' | 'visuel' | 'presentation' | 'marketing' | 'vente' | 'memoire'
}

export const faitPourVous: Service[] = [
  { nom: 'Vidéos publicitaires', icone: 'video', texte: 'Du script au montage, avec voix off, sous-titres et musique. Prêtes pour Facebook, TikTok et les statuts WhatsApp.' },
  { nom: 'Gestion de page Facebook', icone: 'facebook', texte: 'Nous préparons vos publications, vos visuels et votre calendrier pour que votre page reste active.' },
  { nom: 'Logos, flyers et cartes de visite', icone: 'visuel', texte: 'Une identité claire, la même partout : enseigne, réseaux sociaux et papier.' },
  { nom: 'Présentations PowerPoint', icone: 'presentation', texte: 'Bilan, projet ou soutenance : des diapositives animées et soignées, dans un fichier que vous pouvez modifier.' },
]

export const apprisAvecVous: Service[] = [
  { nom: 'Marketing digital', icone: 'marketing', texte: 'Formation et accompagnement pour faire connaître votre activité en ligne.' },
  { nom: 'Vente en ligne', icone: 'vente', texte: 'Formation et coaching pour présenter vos produits, répondre aux clients et conclure.' },
  { nom: 'Mémoires et rapports', icone: 'memoire', texte: 'Accompagnement : méthode, plan, correction et mise en forme.' },
]

export const videos = [
  { fichier: 'aicha-delice', titre: 'Aïcha Délice', texte: 'Publicité pour une pâtisserie. Démonstration, marque inventée.' },
  { fichier: 'powerpoint', titre: 'Un bilan qu’on écoute', texte: 'Présentation PowerPoint animée. Démonstration, entreprise fictive.' },
  { fichier: 'erreurs-facebook', titre: '3 erreurs sur Facebook', texte: 'Conseil Digiflow pour les pages qui ne vendent pas.' },
  { fichier: 'ventes-de-fetes', titre: 'Préparer ses ventes de fêtes', texte: 'Conseil Digiflow pour les commerçants.' },
]

export const etapes = [
  { nom: 'Vous nous écrivez', texte: 'Quelques lignes sur WhatsApp : votre activité, ce que vous voulez vendre, votre date.' },
  { nom: 'Nous proposons', texte: 'Une idée adaptée à vos clients et un devis clair, avant de commencer.' },
  { nom: 'Vous validez', texte: 'Vous voyez le travail, vous demandez vos corrections.' },
  { nom: 'Vous publiez', texte: 'Vous recevez vos fichiers dans les bons formats, prêts à partager.' },
]

export const equipe = [
  { nom: 'Marius Yameogo', role: 'CEO, marketing digital', photo: 'Marius' },
  { nom: 'Achille Damiba', role: 'Infographiste', photo: 'Damiba' },
  { nom: 'Gloria', role: 'Communication et voix off', photo: 'Gloria' },
]

export const questions = [
  { q: 'Combien coûte une vidéo, un logo ou la gestion d’une page ?', r: 'Le prix dépend de votre besoin : durée, nombre de visuels, délai. Écrivez-nous sur WhatsApp, le devis est gratuit.' },
  { q: 'Comment commencer ?', r: 'Envoyez un message au +226 74 51 48 82 avec votre activité et ce que vous souhaitez. Des photos de vos produits nous aident beaucoup.' },
  { q: 'Je n’ai pas encore de logo ni de page Facebook. C’est un problème ?', r: 'Non. Nous pouvons commencer par là : le logo d’abord, puis la page et les premières publications.' },
  { q: 'Pourrai-je modifier ma présentation PowerPoint moi-même ?', r: 'Oui. Vous recevez le fichier PowerPoint, avec des textes et des chiffres que vous pouvez changer.' },
  { q: 'Comment aidez-vous les étudiants ?', r: 'Nous les accompagnons sur la méthode, le plan, la correction et la mise en forme du mémoire, ainsi que sur la présentation de soutenance.' },
  { q: 'Où êtes-vous ?', r: 'À Koudougou. Les échanges se font aussi à distance, par WhatsApp.' },
]

export const besoins = [
  'Une vidéo publicitaire',
  'La gestion de ma page Facebook',
  'Un logo, un flyer ou une carte de visite',
  'Une présentation PowerPoint',
  'Une formation ou un coaching',
  'Un accompagnement pour mon mémoire',
  'Autre chose',
]
