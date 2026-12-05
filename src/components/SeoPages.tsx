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
    title: 'À propos de Solveig | Conciergerie à Marbella et Mijas',
    description: 'Découvrez Solveig et Dominique Hybord : plus de 30 ans d’expérience en hospitalité et gastronomie, au service de vos propriétés et séjours à Marbella et Mijas.',
    kicker: 'L’HISTOIRE D’UNE PRÉSENCE ATTENTIVE',
    h1: 'L’hospitalité, pensée dans les moindres détails.',
    intro: 'Solveig’s Prestige Services est née d’une conviction simple : une maison et un séjour méritent une attention profondément personnelle.',
    image: '/about-villa-charm.jpg', imageAlt: 'Maison méditerranéenne baignée de lumière sur la Costa del Sol',
    heading: 'Une culture du service, de Paris à la Costa del Sol',
    paragraphs: [
      'Solveig et Dominique Hybord ont construit leur parcours dans l’univers de l’accueil et de la gastronomie. Des maisons parisiennes aux tables savoyardes, puis à la Costa del Sol, plus de trente années d’expérience ont façonné leur manière de recevoir : avec exigence, chaleur et discrétion.',
      'Le parcours gastronomique du Chef Dominique Hybord a été distingué par un Bib Gourmand du Guide Michelin et deux toques au Gault & Millau. Cette culture du produit, du geste juste et du service se prolonge aujourd’hui dans les expériences de chef à domicile proposées dans votre villa.',
      'À Marbella, Mijas et dans les environs, Solveig est votre interlocutrice pour organiser une présence locale autour de votre propriété, préparer un séjour ou coordonner une demande de conciergerie. Chaque mission commence par une conversation et s’adapte à la maison, au calendrier et à vos priorités.',
      'Notre approche privilégie une relation directe : comprendre votre besoin, préciser le périmètre de la mission et vous tenir informé. La disponibilité et les modalités sont confirmées ensemble avant toute intervention.'
    ],
    highlights: [
      { title: '30 ans et plus', text: 'Une expérience construite dans l’hospitalité et la restauration.' },
      { title: 'Un interlocuteur direct', text: 'Un échange personnel avec Solveig pour cadrer chaque demande.' },
      { title: 'Le goût de recevoir', text: 'Une attention aux détails, de la maison à la table.' }
    ],
    process: [
      { title: 'Faire connaissance', text: 'Vous nous parlez de votre maison, de votre séjour ou de l’occasion à préparer.' },
      { title: 'Définir l’essentiel', text: 'Nous précisons ensemble les attentes, le calendrier et les services pertinents.' },
      { title: 'Organiser avec soin', text: 'Après confirmation des disponibilités, Solveig coordonne la mission convenue.' }
    ],
    faqs: [
      { question: 'Où intervient Solveig’s Prestige Services ?', answer: 'La présence principale se situe à Marbella, Mijas, La Cala de Mijas, Calahonda et Riviera del Sol. Pour une autre commune, contactez Solveig afin de vérifier la distance et la disponibilité.' },
      { question: 'Qui est le Chef Dominique Hybord ?', answer: 'Dominique Hybord est le chef à domicile de Solveig’s Prestige Services. Il imagine le menu avec vous et cuisine dans votre villa, après échange sur la date, le nombre de convives et vos envies.' },
      { question: 'Comment commencer une demande ?', answer: 'Écrivez à Solveig par WhatsApp, appelez-la ou envoyez un e-mail en indiquant le lieu, la date et le service recherché. Les modalités sont ensuite confirmées directement.' }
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
    '@type': 'Organization',
    name: BRAND,
    email: EMAIL,
    telephone: '+34 623 626 724',
    areaServed: ['Marbella', 'Mijas', 'Costa del Sol']
  };
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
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
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': about ? 'AboutPage' : 'WebPage',
        name: page.title, description: page.description, inLanguage: 'fr',
        about: { '@type': page.kind === 'service' ? 'Service' : 'Organization', name: page.kind === 'service' ? `${page.serviceType} à ${page.locality}` : BRAND }
      })}</script>
      {page.kind === 'service' && <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', name: `${page.serviceType} à ${page.locality}`,
        serviceType: page.serviceType, areaServed: { '@type': 'City', name: page.locality },
        provider: { '@type': 'Organization', name: BRAND, telephone: '+34 623 626 724' }
      })}</script>}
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
            <span className="seo-location"><MapPin size={15}/> MARBELLA · MIJAS · COSTA DEL SOL</span>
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

        {about && <section className="seo-recognition"><span>UN PARCOURS GASTRONOMIQUE DISTINGUÉ</span><strong>Bib Gourmand <i>·</i> Guide Michelin</strong><strong>Deux toques <i>·</i> Gault & Millau</strong><small>Distinctions obtenues au cours du parcours du Chef Dominique Hybord.</small></section>}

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
          {about && <a href="/conciergerie-marbella"><span>02 / CONCIERGERIE</span><h3>Un relais à Marbella et Mijas</h3><ArrowUpRight/></a>}
          {page.kind === 'area' && <><a href="/conciergerie-marbella"><span>01 / CONCIERGERIE</span><h3>Conciergerie privée à Marbella</h3><ArrowUpRight/></a><a href="/chef-a-domicile-mijas"><span>02 / CHEF PRIVÉ</span><h3>Chef à domicile à Mijas</h3><ArrowUpRight/></a></>}
        </div></section>

        <section className="seo-cta"><p className="seo-kicker">SOLVEIG’S PRESTIGE SERVICES</p><h2>Racontez-nous ce qui<br/><em>compte pour vous.</em></h2><p>Un premier échange permet de préciser votre lieu, vos attentes et les disponibilités.</p><a className="seo-button-primary" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Échanger sur WhatsApp <ArrowUpRight size={16}/></a></section>
      </main>
      <footer className="seo-footer"><a className="seo-brand" href="/"><span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small></a><p>Une présence locale attentive sur la Costa del Sol.</p><div><a href="/a-propos">À propos</a><a href="/zones-intervention-costa-del-sol">Zones d’intervention</a><a href={PHONE_TEL}>{PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div><small>© {new Date().getFullYear()} SOLVEIG’S PRESTIGE SERVICES</small></footer>
    </div>
  );
};
