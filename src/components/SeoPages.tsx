import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone, Utensils, KeyRound, Compass } from 'lucide-react';
import { BRAND, EMAIL, PHONE_DISPLAY, PHONE_TEL, waLink } from '../lib/site';
import './SeoPages.css';

export type SeoPage = {
  path: string;
  kind: 'about' | 'service' | 'area';
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  heading: string;
  paragraphs: string[];
  highlights: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  serviceType?: string;
  locality?: string;
};

export const seoPages: SeoPage[] = [
  {
    path: '/a-propos', kind: 'about',
    title: 'Conciergerie privée Mijas, Gestion de propriété & Chef à domicile | Solveig',
    description: 'Conciergerie privée à Mijas (Mijas Pueblo, La Cala de Mijas, Mijas Costa, Calahonda, Riviera del Sol) & Marbella : gestion de propriété, location saisonnière et chef à domicile Dominique Hybord.',
    kicker: 'CONCIERGERIE PRIVÉE À MIJAS · GESTION DE PROPRIÉTÉ · CHEF À DOMICILE',
    h1: 'Conciergerie privée à Mijas, gestion de propriété & chef à domicile sur la Costa del Sol.',
    intro: 'Fondée par Solveig et Dominique Hybord, Solveig’s Prestige Services réunit plus de trente ans d’hospitalité et de gastronomie étoilée au service de vos villas, séjours et tables privées à Mijas — de Mijas Pueblo à La Cala de Mijas, Calahonda et Riviera del Sol — ainsi qu’à Marbella et sur toute la Costa del Sol.',
    image: '/about-villa-charm.jpg', imageAlt: 'Villa méditerranéenne gérée par Solveig’s Prestige Services à Mijas et Marbella sur la Costa del Sol',
    heading: 'Trente ans d’hospitalité et de gastronomie, au service de votre villa à Mijas et sur la Costa del Sol',
    paragraphs: [
      'Derrière Solveig’s Prestige Services se trouvent deux parcours complémentaires dédiés à l’art de recevoir. Formé dans de grandes maisons françaises — notamment auprès de Michel Rostang (2 étoiles Michelin à Paris) et à l’Auberge du Père Bise à Talloires — le Chef Dominique Hybord a ensuite dirigé avec Solveig le restaurant La Fleur de Sel, distingué par un Bib Gourmand du Guide Michelin et deux toques au Gault & Millau.',
      'Aujourd’hui ancrés sur la Costa del Sol autour de Mijas et Marbella, Solveig et Dominique mettent cette exigence de maison gastronomique au service des propriétaires de résidences secondaires et des voyageurs francophones et internationaux. Qu’il s’agisse d’une conciergerie privée à Mijas 7j/7, d’une gestion de propriété à l’année (Property Management), d’une gestion locative saisonnière clé en main ou d’un dîner de chef à domicile dans votre villa, chaque mission repose sur une interlocutrice unique, une discrétion absolue et une transparence totale.',
      'Notre présence quotidienne couvre en priorité l’ensemble de la commune de Mijas : Mijas Pueblo, Valtocado, la Sierra de Mijas, La Cala de Mijas, El Chaparral, Torrenueva, Sitio de Calahonda, Riviera del Sol et Miraflores — ainsi que Marbella (Golden Mile, Puerto Banús, Nueva Andalucía, Sierra Blanca, San Pedro Alcántara) et les communes voisines (Fuengirola, Benahavís, Estepona, Ojén, Benalmádena, Manilva). Service multilingue assuré en français, anglais, espagnol et arabe.'
    ],
    highlights: [
      { title: '30+ ans d’exigence', text: 'Un savoir-faire forgé dans les maisons étoilées, le Guide Michelin (Bib Gourmand) et Gault & Millau (2 Toques).' },
      { title: 'Ancrage local à Mijas 7j/7', text: 'Un relais francophone sur place à Mijas Pueblo, Mijas Costa et Marbella, avec comptes-rendus photo et 0 € de surcoût caché sur les artisans.' },
      { title: '4 métiers intégrés', text: 'Gestion de propriété, conciergerie privée 7j/7, gestion locative saisonnière et chef à domicile dans votre villa.' }
    ],
    process: [
      { title: 'Un premier échange direct', text: 'Vous présentez à Solveig votre propriété à Mijas (Mijas Pueblo, La Cala, Calahonda, Riviera del Sol), à Marbella ou dans les environs, ainsi que vos besoins.' },
      { title: 'Un accompagnement sur-mesure', text: 'Nous définissons un cadre clair : fréquence des visites d’intendance, formule de gestion locative, services de conciergerie ou menu du Chef à domicile.' },
      { title: 'Sérénité 365 jours par an', text: 'Votre maison est veillée, préparée avant chaque arrivée et vos réceptions privées sont orchestrées jusque dans le moindre détail.' }
    ],
    faqs: [
      { question: 'Quels services propose votre conciergerie privée à Mijas et Mijas Costa ?', answer: 'Solveig’s Prestige Services réunit quatre métiers pour les propriétaires et voyageurs à Mijas (Mijas Pueblo, La Cala de Mijas, Calahonda, Riviera del Sol) et Marbella : la gestion de propriété à l’année (Property Management), la conciergerie privée & lifestyle 7j/7 (chauffeurs depuis l’aéroport de Málaga, tables, golfs, sorties en mer), la gestion locative saisonnière (Option 1 intendance ou Option 2 clé en main) et le chef à domicile privé avec Dominique Hybord.' },
      { question: 'Intervenez-vous dans tous les quartiers de Mijas (Pueblo, La Cala, Calahonda, Riviera del Sol) ?', answer: 'Oui. Mijas est notre territoire de cœur : nous intervenons au quotidien à Mijas Pueblo, Valtocado, Sierra de Mijas, La Cala de Mijas, El Chaparral, Torrenueva, Sitio de Calahonda, Riviera del Sol, Miraflores et Las Lagunas, ainsi qu’à Marbella, Fuengirola, Benahavís, Estepona, Ojén et Benalmádena.' },
      { question: 'Comment fonctionne la gestion de propriété (Property Management) à Mijas à l’année ?', answer: 'Nous assurons des visites régulières planifiées de votre villa ou appartement à Mijas, le contrôle de sécurité, de l’humidité, de la piscine et du jardin, la garde des clés, la réception de livraisons et la coordination d’artisans locaux fiables sans aucun surcoût caché (0 € de marge sur les factures), avec un compte-rendu photo détaillé après chaque passage.' },
      { question: 'Peut-on réserver un chef à domicile à Mijas (La Cala, Calahonda, Mijas Pueblo) et Marbella ?', answer: 'Oui. Le Chef Dominique Hybord (distingué Bib Gourmand du Guide Michelin et 2 Toques Gault & Millau) imagine le menu avec vous et cuisine directement dans votre villa à Mijas, Mijas Costa, Marbella, Benahavís ou Estepona : dîner gastronomique (6 à 15 convives avec service dédié), déjeuner méditerranéen, cocktail privé ou chef résident sur plusieurs jours.' },
      { question: 'Comment confier la gestion locative saisonnière de sa villa ou de son appartement à Mijas ?', answer: 'Deux formules claires s’adaptent à votre rythme : l’Option 1 si vous gérez vous-même vos réservations (nous assurons la remise des clés, l’accueil personnalisé des voyageurs, le linge hôtelier, le ménage complet et l’état des lieux) ; l’Option 2 pour une gestion locative saisonnière intégrale clé en main.' },
      { question: 'Combien coûte une conciergerie ou un chef à domicile à Mijas ?', answer: 'Chaque propriété et chaque réception étant uniques (surface, jardin, piscine, fréquence de passages, nombre de convives), nous établissons un devis personnalisé, clair et sans frais cachés dès notre premier échange avec Solveig.' },
      { question: 'Votre conciergerie à Mijas est-elle francophone et multilingue ?', answer: 'Oui. Solveig et Dominique sont français, installés sur place en Andalousie, et échangent couramment en français, anglais, espagnol et arabe (FR · EN · ES · AR) pour accompagner les propriétaires francophones comme leurs locataires et invités internationaux.' },
      { question: 'Pouvez-vous préparer notre villa à Mijas avant notre arrivée ?', answer: 'Oui. Notre protocole d’arrivée propriétaire comprend l’aération et la remise en route complète de la maison, la vérification du ménage et du linge, la mise à température, les courses de bienvenue, les fleurs fraîches et, si vous le souhaitez, un premier dîner préparé par le Chef.' },
      { question: 'Que faire si un artisan doit intervenir pendant notre absence à Mijas ?', answer: 'En tant que relais local de confiance, Solveig sélectionne et coordonne des artisans locaux vérifiés (plomberie, climatisation, électricité, piscine, jardinage), ouvre la propriété, supervise le chantier et vous transmet les devis réels sans commission cachée ainsi que des photos de fin d’intervention.' },
      { question: 'Comment contacter Solveig pour un devis ou une disponibilité à Mijas ?', answer: 'Écrivez directement à Solveig sur WhatsApp au +34 623 626 724, par téléphone ou par e-mail (solveighybord@gmail.com) en indiquant votre quartier (Mijas Pueblo, La Cala de Mijas, Calahonda, Riviera del Sol, Marbella…), le service recherché et vos dates.' }
    ]
  },
  {
    path: '/conciergerie-marbella', kind: 'service', serviceType: 'Conciergerie privée', locality: 'Marbella',
    title: 'Conciergerie privée à Marbella | Solveig',
    description: 'Conciergerie privée à Marbella : un relais personnel pour votre propriété, vos réservations et l’organisation de votre séjour. Disponibilités confirmées avec Solveig.',
    kicker: 'CONCIERGERIE PRIVÉE · MARBELLA',
    h1: 'Une conciergerie à Marbella, au rythme de votre séjour.',
    intro: 'À Marbella, profitez pleinement de votre maison et de votre temps. Solveig coordonne les demandes de conciergerie convenues avec vous, avec un interlocuteur direct et une organisation attentive.',
    image: '/marbella-golden-mile.jpg', imageAlt: 'Lumière du soir sur le littoral de Marbella',
    heading: 'Un relais personnel pour votre adresse à Marbella',
    paragraphs: [
      'La conciergerie privée à Marbella commence par ce qui compte pour vous : préparer une arrivée, organiser une table, prévoir un chauffeur, réserver une activité ou faciliter la vie dans votre propriété. Solveig recueille les détails utiles et échange avec vous avant de coordonner les demandes confirmées.',
      'Le service s’adresse aux propriétaires et aux voyageurs qui souhaitent un accompagnement personnalisé sur la Costa del Sol. Il peut compléter une mission de gestion de propriété ou répondre à un besoin ponctuel pendant un séjour, selon les disponibilités et le périmètre convenu.',
      'De Puerto Banús et Nueva Andalucía au Golden Mile et aux quartiers résidentiels de Marbella, chaque demande dépend de son adresse, de son horaire et des prestataires concernés. Contactez Solveig en amont pour valider la faisabilité.'
    ],
    highlights: [
      { title: 'Un contact unique', text: 'Vos demandes sont échangées directement avec Solveig.' },
      { title: 'Séjour préparé', text: 'Réservations, arrivée et attentions utiles peuvent être étudiées ensemble.' },
      { title: 'Une coordination claire', text: 'Les prestations, délais et disponibilités sont validés avant confirmation.' }
    ],
    process: [
      { title: 'Décrivez votre séjour', text: 'Précisez vos dates, l’adresse ou le quartier et ce que vous souhaitez organiser.' },
      { title: 'Recevez une proposition', text: 'Solveig vérifie les possibilités et vous précise les modalités de coordination.' },
      { title: 'Profitez de Marbella', text: 'Une fois les éléments confirmés, les demandes retenues sont préparées avec soin.' }
    ],
    faqs: [
      { question: 'Quels services de conciergerie sont possibles à Marbella ?', answer: 'Selon la demande et les disponibilités, Solveig peut coordonner des réservations de restaurant, une activité, un chauffeur depuis l’aéroport ou des attentions liées à votre séjour et à votre propriété.' },
      { question: 'La conciergerie est-elle disponible 7 jours sur 7 ?', answer: 'Les demandes peuvent être adressées tous les jours. La prise en charge dépend du préavis, du service demandé et des disponibilités, qui sont confirmées avec Solveig.' },
      { question: 'Intervenez-vous à Puerto Banús et Nueva Andalucía ?', answer: 'Ces quartiers font partie des secteurs de Marbella à préciser lors de votre demande. L’adresse exacte et la disponibilité sont confirmées avant l’organisation.' }
    ]
  },
  {
    path: '/conciergerie-mijas', kind: 'service', serviceType: 'Conciergerie privée', locality: 'Mijas',
    title: 'Conciergerie privée à Mijas | Solveig',
    description: 'Conciergerie privée à Mijas et Mijas Costa : préparation de séjour, coordination de demandes et relais local selon disponibilité. Contact direct avec Solveig.',
    kicker: 'CONCIERGERIE PRIVÉE · MIJAS',
    h1: 'À Mijas, une présence locale attentive à votre maison.',
    intro: 'Entre le village blanc de Mijas Pueblo et le littoral de Mijas Costa, Solveig vous accompagne dans l’organisation de votre séjour et les demandes liées à votre propriété.',
    image: '/mijas-pueblo-charme.jpg', imageAlt: 'Ruelle blanche de Mijas Pueblo en Andalousie',
    heading: 'La conciergerie à Mijas, de Pueblo à la côte',
    paragraphs: [
      'Une arrivée à préparer, une réservation à organiser ou un besoin à coordonner dans votre maison : la conciergerie à Mijas s’ajuste à votre situation. Solveig échange directement avec vous pour comprendre le lieu, le calendrier et le niveau d’accompagnement souhaité.',
      'Mijas réunit des environnements différents. Une maison dans le village, une adresse à La Cala de Mijas ou une résidence vers Calahonda et Riviera del Sol n’impliquent pas toujours les mêmes déplacements ni les mêmes prestataires. C’est pourquoi chaque demande est examinée à partir de son adresse réelle.',
      'Pour une propriété suivie dans la durée, la conciergerie peut être envisagée avec des visites régulières, une coordination d’artisans ou des comptes-rendus photo, selon le mandat défini. Pour un séjour, les réservations, transferts et activités sont étudiés au cas par cas.'
    ],
    highlights: [
      { title: 'Pueblo et littoral', text: 'Une demande située à Mijas Pueblo ou Mijas Costa se prépare selon son adresse.' },
      { title: 'Soutien à la propriété', text: 'Visites et coordination peuvent être cadrées dans une mission dédiée.' },
      { title: 'Une organisation sur mesure', text: 'Le service retenu dépend de vos dates, priorités et disponibilités.' }
    ],
    process: [
      { title: 'Situez votre demande', text: 'Indiquez le quartier, les dates et le type d’aide souhaité.' },
      { title: 'Échangez avec Solveig', text: 'Nous précisons le besoin et vérifions les déplacements et disponibilités.' },
      { title: 'Validez la mission', text: 'Le périmètre et les modalités sont définis avant toute coordination.' }
    ],
    faqs: [
      { question: 'La conciergerie couvre-t-elle Mijas Pueblo et Mijas Costa ?', answer: 'Les demandes à Mijas Pueblo, La Cala de Mijas, Calahonda et Riviera del Sol peuvent être étudiées. L’adresse, la mission et la disponibilité sont confirmées avec Solveig.' },
      { question: 'Puis-je demander des visites de propriété à Mijas ?', answer: 'Des visites régulières, une coordination d’artisans et des comptes-rendus photo font partie des services décrits pour la gestion de propriété. Le rythme et le périmètre doivent être convenus avant le début de la mission.' },
      { question: 'Comment demander une conciergerie à La Cala de Mijas ?', answer: 'Contactez Solveig avec l’adresse ou le quartier, vos dates et votre besoin. Elle vous confirmera si la demande peut être organisée.' }
    ]
  },
  {
    path: '/chef-a-domicile-marbella', kind: 'service', serviceType: 'Chef à domicile', locality: 'Marbella',
    title: 'Chef à domicile à Marbella | Dominique Hybord',
    description: 'Le Chef Dominique Hybord cuisine dans votre villa à Marbella. Menu imaginé avec vous, produits de saison et service organisé après confirmation de la date.',
    kicker: 'CHEF À DOMICILE · MARBELLA',
    h1: 'À Marbella, le chef vient à votre table.',
    intro: 'Recevoir chez soi devient un moment à savourer : le Chef Dominique Hybord imagine votre menu avec vous et cuisine directement dans votre villa.',
    image: '/chef-dominique-cepes.jpg', imageAlt: 'Le Chef Dominique Hybord, chef à domicile sur la Costa del Sol',
    heading: 'Une expérience de chef privé dans votre villa',
    paragraphs: [
      'Pour un dîner entre proches, une célébration ou un séjour à Marbella, le Chef Dominique Hybord prépare une expérience pensée autour de votre maison et de vos invités. Le menu se construit après un échange sur la saison, vos goûts, les éventuelles restrictions alimentaires et le déroulé du repas.',
      'Le chef cuisine sur place et dresse les assiettes dans votre villa. La proposition existante s’adresse à des tablées de 6 à 15 convives, avec une personne dédiée au service. Le nombre de personnes, la date et les conditions d’accueil sont à confirmer lors de la prise de contact.',
      'Du Golden Mile à Nueva Andalucía ou Puerto Banús, l’organisation dépend de la cuisine disponible, de l’adresse, du menu et du calendrier. Demandez les disponibilités de Dominique en précisant ces éléments.'
    ],
    highlights: [
      { title: 'Un menu construit ensemble', text: 'L’occasion, la saison et vos préférences guident la proposition.' },
      { title: 'Cuisiné dans votre villa', text: 'Dominique prépare et dresse le repas sur place.' },
      { title: 'Pour 6 à 15 convives', text: 'Une personne dédiée au service est prévue dans la formule décrite.' }
    ],
    process: [
      { title: 'Partagez votre occasion', text: 'Indiquez la date, l’adresse, le nombre de convives et le style de repas.' },
      { title: 'Imaginez le menu', text: 'Dominique échange avec vous sur les envies, la saison et les contraintes alimentaires.' },
      { title: 'Confirmez les détails', text: 'La disponibilité, le menu et l’organisation sont validés avant la prestation.' }
    ],
    faqs: [
      { question: 'Combien de personnes le chef à domicile peut-il recevoir ?', answer: 'La formule actuellement présentée est conçue pour 6 à 15 convives, avec une personne dédiée au service. Indiquez votre nombre de convives pour confirmer la possibilité.' },
      { question: 'Le Chef Dominique Hybord cuisine-t-il dans la villa ?', answer: 'Oui. Après préparation du menu avec vous, Dominique cuisine directement dans votre villa et dresse les assiettes sur place.' },
      { question: 'Intervient-il à Puerto Banús ou Nueva Andalucía ?', answer: 'Les adresses de Marbella peuvent être étudiées. Précisez l’adresse ou le quartier, la date et le nombre de convives pour vérifier le déplacement et la disponibilité.' }
    ]
  },
  {
    path: '/chef-a-domicile-mijas', kind: 'service', serviceType: 'Chef à domicile', locality: 'Mijas',
    title: 'Chef à domicile à Mijas | Dominique Hybord',
    description: 'À Mijas, le Chef Dominique Hybord imagine votre menu et cuisine dans votre villa. Une table privée à organiser selon vos convives et la disponibilité.',
    kicker: 'CHEF À DOMICILE · MIJAS',
    h1: 'À Mijas, une table privée dans votre villa.',
    intro: 'À Mijas Pueblo ou près de la Méditerranée, partagez un repas chez vous pendant que le Chef Dominique Hybord s’occupe de la cuisine.',
    image: '/chef-dominique-cepes.jpg', imageAlt: 'Le Chef Dominique Hybord prépare une expérience à domicile',
    heading: 'Un chef privé à Mijas, jusque dans votre maison',
    paragraphs: [
      'Dominique Hybord imagine le menu en échangeant avec vous sur vos envies et votre occasion, puis cuisine dans votre villa. L’expérience met l’accent sur le plaisir de recevoir et le confort de rester chez soi, que votre adresse soit à Mijas Pueblo ou sur la côte.',
      'La formule décrite prévoit une expérience pour 6 à 15 convives et une personne dédiée au service. La configuration de la cuisine, la date, le nombre d’invités et les demandes alimentaires sont à préciser pour établir une proposition adaptée.',
      'Les distances dans la commune de Mijas varient entre le village et les quartiers côtiers, notamment La Cala de Mijas, Calahonda et Riviera del Sol. Solveig vérifie avec vous l’adresse et la disponibilité avant de confirmer le déplacement du chef.'
    ],
    highlights: [
      { title: 'Un repas à votre image', text: 'Le menu se prépare en dialogue avec vous.' },
      { title: 'Votre villa comme décor', text: 'Le chef cuisine sur place et dresse les assiettes dans la maison.' },
      { title: 'Une formule encadrée', text: '6 à 15 convives et service dédié, sous réserve de confirmation.' }
    ],
    process: [
      { title: 'Décrivez votre table', text: 'Partagez le quartier, la date, le nombre d’invités et l’occasion.' },
      { title: 'Échangez autour du menu', text: 'Vos goûts et besoins alimentaires permettent d’imaginer le repas.' },
      { title: 'Confirmez la prestation', text: 'L’adresse, la configuration, le calendrier et la disponibilité sont vérifiés.' }
    ],
    faqs: [
      { question: 'Le chef à domicile intervient-il à La Cala de Mijas ?', answer: 'Une demande à La Cala de Mijas peut être étudiée. Contactez Solveig avec la date, l’adresse et le nombre de convives pour vérifier la disponibilité.' },
      { question: 'Quelle est la capacité de la formule ?', answer: 'La formule présentée convient à 6 à 15 convives et prévoit une personne dédiée au service. Les détails sont confirmés selon votre demande.' },
      { question: 'Comment préparer une demande de chef privé à Mijas ?', answer: 'Indiquez votre adresse, la date, le nombre de convives, l’occasion et tout besoin alimentaire particulier. Dominique et Solveig pourront ensuite échanger sur le menu et les possibilités.' }
    ]
  },
  {
    path: '/zones-intervention-costa-del-sol', kind: 'area',
    title: 'Zones d’intervention | Marbella, Mijas et Costa del Sol',
    description: 'Découvrez les secteurs autour de Marbella et Mijas pour la conciergerie, la gestion de propriété et le chef à domicile. Chaque déplacement est confirmé avec Solveig.',
    kicker: 'MARBELLA · MIJAS · COSTA DEL SOL',
    h1: 'Une présence locale, autour de Marbella et Mijas.',
    intro: 'Solveig’s Prestige Services accompagne les demandes de propriété, de séjour et de table privée dans plusieurs secteurs de la Costa del Sol. L’adresse exacte aide à définir chaque mission.',
    image: '/calahonda-riviera-sol.jpg', imageAlt: 'Résidences et jardins méditerranéens sur la côte de Mijas',
    heading: 'Des secteurs proches, des besoins différents',
    paragraphs: [
      'La présence présentée sur le site s’organise autour de Marbella et Mijas : Marbella et ses quartiers, Mijas Pueblo, La Cala de Mijas, Calahonda et Riviera del Sol. Ces repères permettent d’échanger sur la zone, sans remplacer la vérification de l’adresse et du service demandé.',
      'Des demandes peuvent également être étudiées à San Pedro Alcántara, Benahavís, Ojén, Fuengirola, Benalmádena, Estepona, Manilva ou dans une autre commune voisine. La distance réelle varie selon l’adresse de départ et le lieu de l’intervention : la prise en charge n’est confirmée qu’après échange avec Solveig.',
      'La gestion de propriété, la conciergerie de séjour et le chef à domicile n’ont pas le même calendrier ni les mêmes besoins logistiques. Pour recevoir une réponse utile, indiquez la ville ou le quartier, la date et le service recherché.'
    ],
    highlights: [
      { title: 'Marbella', text: 'La ville et ses quartiers résidentiels, à préciser selon l’adresse.' },
      { title: 'Mijas', text: 'Mijas Pueblo, La Cala de Mijas, Calahonda et Riviera del Sol.' },
      { title: 'Autour de la côte', text: 'D’autres communes voisines peuvent être étudiées selon le trajet et la mission.' }
    ],
    process: [
      { title: 'Indiquez la commune', text: 'Ajoutez le quartier ou l’adresse approximative, sans donnée sensible.' },
      { title: 'Précisez le service', text: 'Gestion de propriété, conciergerie privée ou chef à domicile.' },
      { title: 'Vérifiez la disponibilité', text: 'Solveig confirme le trajet, le calendrier et le périmètre envisageable.' }
    ],
    faqs: [
      { question: 'Jusqu’où s’étend la zone de service ?', answer: 'La présence connue se concentre autour de Marbella et Mijas. Certaines demandes voisines peuvent être étudiées dans un rayon indicatif d’environ 50 km, mais la distance et la disponibilité sont confirmées selon l’adresse.' },
      { question: 'Intervenez-vous à Fuengirola, Estepona ou Benahavís ?', answer: 'Ces communes peuvent être proposées à l’étude. Contactez Solveig avec l’adresse ou le quartier et le service souhaité pour confirmer la faisabilité.' },
      { question: 'Quels services puis-je demander dans ces secteurs ?', answer: 'Les services présentés comprennent la gestion de propriété, la conciergerie privée et le chef à domicile. La prise en charge dépend de la mission, du lieu et des disponibilités.' }
    ]
  }
];

export const getSeoPage = (path: string) => seoPages.find((page) => page.path === path.replace(/\/$/, ''));

function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://solveigconciergerie.com/#organization',
    name: BRAND,
    url: 'https://solveigconciergerie.com',
    image: 'https://solveigconciergerie.com/about-villa-charm.jpg',
    email: EMAIL,
    telephone: '+34 623 626 724',
    priceRange: '€€€',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mijas',
      addressRegion: 'Málaga',
      addressCountry: 'ES'
    },
    founders: [
      { '@type': 'Person', name: 'Solveig Hybord' },
      { '@type': 'Person', name: 'Dominique Hybord', jobTitle: 'Chef à domicile' }
    ],
    knowsLanguage: ['fr', 'en', 'es', 'ar'],
    award: ['Bib Gourmand Guide Michelin', '2 Toques Gault & Millau'],
    areaServed: [
      'Mijas', 'Mijas Pueblo', 'Mijas Costa', 'La Cala de Mijas', 'Calahonda',
      'Riviera del Sol', 'Valtocado', 'Miraflores', 'El Chaparral', 'Torrenueva',
      'Marbella', 'Puerto Banús', 'Nueva Andalucía', 'Sierra Blanca',
      'San Pedro Alcántara', 'Fuengirola', 'Benahavís', 'Estepona', 'Ojén',
      'Benalmádena', 'Manilva', 'Costa del Sol'
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services de conciergerie privée, gestion de propriété et chef à domicile à Mijas et Marbella',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conciergerie privée à Mijas, Mijas Pueblo, La Cala de Mijas et Mijas Costa' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gestion de propriété à Mijas et Marbella (Property Management)' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gestion locative et location saisonnière haut de gamme à Mijas' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Chef à domicile privé Dominique Hybord à Mijas, Marbella et Costa del Sol' } }
      ]
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export const SeoLandingPage: React.FC<{ page: SeoPage }> = ({ page }) => {
  useEffect(() => {
    document.title = page.title;
    const setMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        if (property) element.setAttribute('property', name);
        else element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta('description', page.description);
    setMeta('og:title', page.title, true);
    setMeta('og:description', page.description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:image', page.image, true);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${page.path}`;
  }, [page]);

  const about = page.kind === 'about';
  const wa = waLink(`Bonjour Solveig, je souhaite parler de ${page.kind === 'about' ? 'votre approche et vos services' : page.serviceType?.toLowerCase() || 'vos services'} à ${page.locality || 'Marbella et Mijas'}.`);

  return (
    <div className="solveig-seo-page">
      <OrganizationSchema />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': about ? 'AboutPage' : 'WebPage',
        name: page.title, description: page.description, inLanguage: 'fr',
        about: { '@type': page.kind === 'service' ? 'Service' : 'Organization', name: page.kind === 'service' ? `${page.serviceType} à ${page.locality}` : BRAND }
      }) }} />
      {page.kind === 'service' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', name: `${page.serviceType} à ${page.locality}`,
        serviceType: page.serviceType, areaServed: { '@type': 'City', name: page.locality },
        provider: { '@type': 'Organization', name: BRAND, telephone: '+34 623 626 724' }
      }) }} />}
      {page.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      }) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://solveigconciergerie.com/' },
          { '@type': 'ListItem', position: 2, name: page.title, item: `https://solveigconciergerie.com${page.path}` }
        ]
      }) }} />
      <header className="seo-header">
        <a className="seo-brand" href="/" aria-label="Solveig’s Prestige Services — accueil"><span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small></a>
        <nav aria-label="Navigation secondaire"><a href="/a-propos">Notre histoire</a><a href="/zones-intervention-costa-del-sol">Zones desservies</a><a href="/#services">Services</a></nav>
        <a className="seo-header-contact" href={wa} target="_blank" rel="noreferrer">Échanger avec Solveig <ArrowUpRight size={15}/></a>
      </header>

      <main>
        <section className="seo-hero">
          <div className="seo-hero-copy">
            <a className="seo-breadcrumb" href="/">ACCUEIL <span>/</span> {about ? 'À PROPOS' : page.kind === 'area' ? 'ZONES D’INTERVENTION' : page.serviceType?.toUpperCase()}</a>
            <p className="seo-kicker"><i/> {page.kicker}</p>
            <h1>{page.h1}</h1>
            <p className="seo-lead">{page.intro}</p>
            <div className="seo-actions"><a className="seo-button-primary" href={wa} target="_blank" rel="noreferrer">Parler de votre projet <ArrowRight size={17}/></a><a className="seo-button-text" href={PHONE_TEL}><Phone size={16}/> {PHONE_DISPLAY}</a></div>
            <span className="seo-location"><MapPin size={15}/> {about ? 'MIJAS · MARBELLA · COSTA DEL SOL' : 'MARBELLA · MIJAS · COSTA DEL SOL'}</span>
          </div>
          <div className="seo-hero-image"><img src={page.image} alt={page.imageAlt}/><span>{about ? 'L’ART DE RECEVOIR' : page.kicker}</span></div>
        </section>

        <section className="seo-story">
          <div className="seo-story-heading"><p className="seo-kicker">{about ? 'UNE HISTOIRE D’HOSPITALITÉ' : 'L’ACCOMPAGNEMENT SOLVEIG'}</p><h2>{page.heading}</h2></div>
          <div className="seo-story-copy">{page.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        </section>

        <section className="seo-highlights" aria-label="Les points essentiels">
          {page.highlights.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </section>

        {about && <section className="seo-recognition"><span>UN PARCOURS GASTRONOMIQUE & HÔTELIER DISTINGUÉ</span><strong>Bib Gourmand <i>·</i> Guide Michelin</strong><strong>Deux toques <i>·</i> Gault & Millau</strong><strong>Multilingue <i>·</i> FR · EN · ES · AR</strong><small>Plus de 30 ans d’hospitalité et de gastronomie d’auteur, aujourd’hui dédiés aux villas de Mijas, Mijas Costa, Marbella et la Costa del Sol.</small></section>}

        {about && (
          <section className="seo-about-pillars" aria-label="Nos 4 pôles d’expertise à Mijas et Marbella">
            <div className="seo-pillars-head">
              <p className="seo-kicker">QUATRE MÉTIERS D’EXCELLENCE À MIJAS & SUR LA COSTA DEL SOL</p>
              <h2>Une conciergerie complète à Mijas,<br/><em>de votre villa à votre table.</em></h2>
            </div>
            <div className="seo-pillars-grid">
              <article>
                <div className="seo-pillar-media"><img src="/property-management-charm.jpg" alt="Gestion de propriété et intendance de villa à Mijas et sur la Costa del Sol" loading="lazy"/></div>
                <div className="seo-pillar-body">
                  <span>01 · PROPERTY MANAGEMENT MIJAS</span>
                  <h3>Gestion de propriété à Mijas à l’année</h3>
                  <p>Surveillance régulière 365j/an, garde des clés, vérifications techniques (piscine, jardin, humidité, sécurité), coordination d’artisans locaux sans surcoût caché, hivernage et préparation VIP avant chaque séjour à Mijas Pueblo, La Cala de Mijas, Calahonda, Riviera del Sol et Marbella.</p>
                  <a href="/#services">Voir la gestion de propriété <ArrowUpRight size={14}/></a>
                </div>
              </article>
              <article>
                <div className="seo-pillar-media"><img src="/concierge-yacht-vip.jpg" alt="Conciergerie privée 7j/7 et expériences lifestyle entre Mijas et Marbella" loading="lazy"/></div>
                <div className="seo-pillar-body">
                  <span>02 · CONCIERGERIE PRIVÉE 7J/7</span>
                  <h3>Conciergerie privée à Mijas & Marbella</h3>
                  <p>Transferts privés depuis l’aéroport de Málaga, réservations de restaurants, golfs (La Cala Resort, Miraflores, El Chaparral) et beach clubs, sorties en mer, bien-être en villa et personnel de maison de confiance à Mijas Costa et Marbella.</p>
                  <a href="/conciergerie-mijas">Conciergerie à Mijas <ArrowUpRight size={14}/></a>
                </div>
              </article>
              <article>
                <div className="seo-pillar-media"><img src="/rental-management-charm.jpg" alt="Gestion locative saisonnière de villa et appartement à Mijas Costa" loading="lazy"/></div>
                <div className="seo-pillar-body">
                  <span>03 · LOCATION SAISONNIÈRE MIJAS</span>
                  <h3>Gestion locative à Mijas sur-mesure</h3>
                  <p>Deux formules transparentes pour votre résidence secondaire à Mijas : Option 1 (intendance, remise des clés, accueil VIP, linge hôtelier et ménage pour vos propres réservations) ou Option 2 (gestion locative saisonnière intégrale clé en main).</p>
                  <a href="/conciergerie-mijas">Découvrir les formules <ArrowUpRight size={14}/></a>
                </div>
              </article>
              <article>
                <div className="seo-pillar-media"><img src="/chef-dominique-cepes.jpg" alt="Le Chef à domicile Dominique Hybord pour dîners privés en villa à Mijas et Marbella" className="seo-pillar-img-top" loading="lazy"/></div>
                <div className="seo-pillar-body">
                  <span>04 · CHEF À DOMICILE MIJAS</span>
                  <h3>Chef à domicile à Mijas — Dominique Hybord</h3>
                  <p>Dîners gastronomiques en villa (6 à 15 convives avec service dédié), déjeuners méditerranéens, cocktails privés ou chef résident sur plusieurs jours, imaginés avec vous et cuisinés sur place à Mijas, La Cala de Mijas, Calahonda et Marbella.</p>
                  <a href="/chef-a-domicile-mijas">Chef à domicile à Mijas <ArrowUpRight size={14}/></a>
                </div>
              </article>
            </div>
          </section>
        )}

        {about && (
          <section className="seo-about-chef" aria-label="Le Chef à domicile Dominique Hybord à Mijas">
            <div className="seo-chef-copy">
              <p className="seo-kicker">CHEF PRIVÉ EN VILLA · MIJAS & COSTA DEL SOL</p>
              <h2>La gastronomie étoilée,<br/><em>cuisinée dans votre villa à Mijas.</em></h2>
              <p>Ancien des cuisines de Michel Rostang (2★ Michelin à Paris) et de l’Auberge du Père Bise à Talloires, distingué par un Bib Gourmand Michelin et deux toques au Gault & Millau à La Fleur de Sel, Dominique Hybord transforme votre terrasse de Mijas Pueblo, La Cala de Mijas, Calahonda ou Marbella en table privée d’exception.</p>
              <ul>
                <li>Menu construit sur-mesure avec le Chef selon vos envies et la saison</li>
                <li>Courses au marché, cuisine sur place, dressage à l’assiette et remise en ordre complète</li>
                <li>Dîner gastronomique (6 à 15 convives avec service dédié), déjeuner ensoleillé, cocktail ou chef résident</li>
              </ul>
              <div className="seo-chef-links">
                <a className="seo-button-dark" href="/chef-a-domicile-mijas">Chef à domicile à Mijas <ArrowUpRight size={15}/></a>
                <a className="seo-link-inline" href="/chef-a-domicile-marbella">Chef à domicile à Marbella <ArrowUpRight size={14}/></a>
              </div>
            </div>
            <div className="seo-chef-gallery">
              <figure className="seo-chef-photo-main"><img src="/hero-private-table.jpg" alt="Table privée dressée en terrasse face à la Méditerranée par le Chef Dominique Hybord à Mijas" loading="lazy"/><figcaption>Table privée face à la Méditerranée</figcaption></figure>
              <figure><img src="/chef-villa-gastro.jpg" alt="Cuisine gastronomique de saison préparée en villa à Mijas Costa" loading="lazy"/></figure>
              <figure><img src="/mijas-pueblo-charme.jpg" alt="Mijas Pueblo, village blanc au cœur de notre zone d’intervention" loading="lazy"/></figure>
            </div>
          </section>
        )}

        {about && (
          <section className="seo-about-territory" aria-label="Villes et quartiers desservis à Mijas et Marbella">
            <div className="seo-pillars-head">
              <p className="seo-kicker">ANCRAGE LOCAL · MIJAS PUEBLO, MIJAS COSTA & MARBELLA</p>
              <h2>Votre conciergerie et votre chef,<br/><em>au cœur de Mijas et de la Costa del Sol.</em></h2>
              <p className="seo-territory-intro">Installés au quotidien entre Mijas et Marbella, nous connaissons chaque urbanisation, résidence et accès pour assurer l’intendance de votre propriété, vos séjours privés et vos réceptions gastronomiques à domicile.</p>
            </div>
            <div className="seo-territory-columns">
              <div className="seo-territory-primary">
                <span className="seo-territory-badge">CŒUR D’INTERVENTION</span>
                <h3>Mijas Pueblo & Mijas Costa</h3>
                <p>Mijas Pueblo, Valtocado, Sierra de Mijas, La Cala de Mijas, El Chaparral, Torrenueva, Sitio de Calahonda, Riviera del Sol, Miraflores et Las Lagunas.</p>
                <div className="seo-territory-links">
                  <a href="/conciergerie-mijas">Conciergerie privée à Mijas <ArrowUpRight size={13}/></a>
                  <a href="/chef-a-domicile-mijas">Chef à domicile à Mijas <ArrowUpRight size={13}/></a>
                </div>
              </div>
              <div>
                <h3>Marbella & ses quartiers</h3>
                <p>Golden Mile, Puerto Banús, Nueva Andalucía, Sierra Blanca, San Pedro Alcántara, Casco Antiguo et la Vallée du Golf.</p>
                <div className="seo-territory-links">
                  <a href="/conciergerie-marbella">Conciergerie à Marbella <ArrowUpRight size={13}/></a>
                  <a href="/chef-a-domicile-marbella">Chef à domicile à Marbella <ArrowUpRight size={13}/></a>
                </div>
              </div>
              <div>
                <h3>Villes voisines de la Costa del Sol</h3>
                <p>Fuengirola, Benahavís (La Zagaleta, Los Arqueros), Estepona, Ojén, Benalmádena et Manilva — interventions confirmées selon votre adresse.</p>
                <div className="seo-territory-links">
                  <a href="/zones-intervention-costa-del-sol">Toutes nos zones d’intervention <ArrowUpRight size={13}/></a>
                </div>
              </div>
            </div>
            <div className="seo-sector-strip" aria-label="Secteurs couverts à Mijas et environs">
              {['Mijas Pueblo','La Cala de Mijas','Mijas Costa','Calahonda','Riviera del Sol','Valtocado','Miraflores','El Chaparral','Torrenueva','Marbella','Puerto Banús','Nueva Andalucía','Fuengirola','Benahavís','Estepona'].map((sector) => (
                <span key={sector}><MapPin size={12}/> {sector}</span>
              ))}
            </div>
          </section>
        )}

        {about && (
          <section className="seo-about-usecases" aria-label="Besoins fréquents des propriétaires et voyageurs à Mijas">
            <div className="seo-pillars-head">
              <p className="seo-kicker">PROPRIÉTAIRES &amp; SÉJOURS · MIJAS &amp; COSTA DEL SOL</p>
              <h2>Des réponses concrètes à chaque besoin<br/><em>autour de votre villa à Mijas.</em></h2>
            </div>
            <div className="seo-usecases-grid">
              <article>
                <span>GARDE DE CLÉS · KEYHOLDING MIJAS</span>
                <h3>Garde de clés &amp; intendance de villa à Mijas</h3>
                <p>Vous résidez en France, en Belgique ou en Suisse ? Nous assurons la garde sécurisée des clés, les visites d’inspection à Mijas Pueblo, La Cala de Mijas, Calahonda et Riviera del Sol, le contrôle piscine/jardin et un compte-rendu photo après chaque passage.</p>
              </article>
              <article>
                <span>GESTION AIRBNB · LOCATION SAISONNIÈRE</span>
                <h3>Gestion locative &amp; Airbnb à Mijas Costa</h3>
                <p>Remise des clés, accueil chaleureux de vos locataires, ménage hôtelier, blanchisserie, état des lieux d’entrée et de sortie, ou gestion locative saisonnière intégrale clé en main pour valoriser votre appartement ou villa à Mijas.</p>
              </article>
              <article>
                <span>PRÉPARATION RÉSIDENCE SECONDAIRE</span>
                <h3>Votre maison prête dès votre arrivée</h3>
                <p>Ouverture et aération de la villa, mise en température, vérification du linge, courses de bienvenue, fleurs fraîches et transfert privé depuis l’aéroport de Málaga pour profiter de Mijas dès la première minute.</p>
              </article>
              <article>
                <span>COORDINATION ARTISANS · 0 € DE MARGE</span>
                <h3>Suivi de travaux &amp; entretien à distance</h3>
                <p>Plomberie, climatisation, électricité, piscine ou jardinage : Solveig ouvre à des artisans locaux de confiance, supervise les interventions et vous transmet les devis réels sans aucun surcoût caché.</p>
              </article>
              <article>
                <span>TABLE PRIVÉE · TRAITEUR HAUT DE GAMME</span>
                <h3>Dîner de chef à domicile à La Cala de Mijas</h3>
                <p>Anniversaire, dîner en famille ou réception entre amis : le Chef Dominique Hybord compose votre menu de saison, fait le marché et cuisine directement dans votre villa à Mijas, Calahonda ou Marbella avec service dédié.</p>
              </article>
              <article>
                <span>CONCIERGERIE FRANCOPHONE 7J/7</span>
                <h3>Golfs, tables &amp; expériences sur la Costa del Sol</h3>
                <p>Une interlocutrice francophone et multilingue (FR · EN · ES · AR) pour réserver vos départs de golf (La Cala Resort, El Chaparral, Miraflores), vos tables, beach clubs, chauffeurs privés et sorties en mer.</p>
              </article>
            </div>
          </section>
        )}

        <section className="seo-process">
          <div className="seo-process-heading"><p className="seo-kicker">DU PREMIER ÉCHANGE À LA CONFIRMATION</p><h2>Une démarche simple,<br/><em>un cadre clair.</em></h2></div>
          <div className="seo-process-steps">{page.process.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
        </section>

        {page.kind === 'area' && <section className="seo-area-list"><p className="seo-kicker">SECTEURS À PRÉCISER LORS DE VOTRE DEMANDE</p><div>{['Marbella','San Pedro Alcántara','Puerto Banús','Nueva Andalucía','Mijas Pueblo','La Cala de Mijas','Calahonda','Riviera del Sol','Fuengirola','Benalmádena','Benahavís','Ojén','Estepona','Manilva'].map((city) => <span key={city}><MapPin size={14}/>{city}</span>)}</div><p>La présence varie selon le service et l’adresse exacte. Nous vous confirmons la disponibilité avant de convenir d’une intervention.</p></section>}

        <section className="seo-faq"><div><p className="seo-kicker">VOS QUESTIONS</p><h2>Les repères<br/><em>avant de commencer.</em></h2></div><div>{page.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></section>

        <section className="seo-related"><p className="seo-kicker">POUR ALLER PLUS LOIN</p><div>
          {!about && page.kind !== 'area' && <a href="/a-propos"><span>01 / NOTRE HISTOIRE</span><h3>Une hospitalité façonnée par l’expérience</h3><ArrowUpRight/></a>}
          {page.kind !== 'area' && <a href="/zones-intervention-costa-del-sol"><span>02 / LE TERRITOIRE</span><h3>Marbella, Mijas et les environs</h3><ArrowUpRight/></a>}
          {page.kind === 'service' && <a href={page.serviceType === 'Chef à domicile' ? (page.locality === 'Mijas' ? '/chef-a-domicile-marbella' : '/chef-a-domicile-mijas') : (page.locality === 'Mijas' ? '/conciergerie-marbella' : '/conciergerie-mijas')}><span>03 / AUTRE DESTINATION</span><h3>{page.serviceType} à {page.locality === 'Mijas' ? 'Marbella' : 'Mijas'}</h3><ArrowUpRight/></a>}
          {about && <a href="/conciergerie-mijas"><span>01 / CONCIERGERIE MIJAS</span><h3>Conciergerie privée à Mijas</h3><ArrowUpRight/></a>}
          {about && <a href="/chef-a-domicile-mijas"><span>03 / CHEF PRIVÉ MIJAS</span><h3>Chef à domicile à Mijas</h3><ArrowUpRight/></a>}
          {page.kind === 'area' && <><a href="/conciergerie-marbella"><span>01 / CONCIERGERIE</span><h3>Conciergerie privée à Marbella</h3><ArrowUpRight/></a><a href="/chef-a-domicile-mijas"><span>02 / CHEF PRIVÉ</span><h3>Chef à domicile à Mijas</h3><ArrowUpRight/></a></>}
        </div></section>

        <section className="seo-cta"><p className="seo-kicker">SOLVEIG’S PRESTIGE SERVICES</p><h2>Racontez-nous ce qui<br/><em>compte pour vous.</em></h2><p>Un premier échange permet de préciser votre lieu, vos attentes et les disponibilités.</p><a className="seo-button-primary" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Échanger sur WhatsApp <ArrowUpRight size={16}/></a></section>
      </main>
      <footer className="seo-footer"><a className="seo-brand" href="/"><span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small></a><p>Une présence locale attentive sur la Costa del Sol.</p><div><a href="/a-propos">À propos</a><a href="/zones-intervention-costa-del-sol">Zones d’intervention</a><a href={PHONE_TEL}>{PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div><small>© {new Date().getFullYear()} SOLVEIG’S PRESTIGE SERVICES</small></footer>
    </div>
  );
};
