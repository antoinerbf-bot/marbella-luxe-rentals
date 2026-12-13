import React, { useEffect, useState } from 'react';
import './AlmarisHome.css';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X, MapPin, ShieldCheck, KeyRound, CalendarDays, Utensils, MessageCircle, Phone, Mail, Sparkles, ZoomIn, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SERVICES, ServiceId, waLink, PHONE_DISPLAY, PHONE_TEL, EMAIL } from '../lib/site';

interface AlmarisHomeProps {
  onSelectService: (serviceId: ServiceId) => void;
  onOpenMorocco: () => void;
}

const destinations = [
  {name:'Marbella', label:'Golden Mile & Banús', desc:'Du Golden Mile à Sierra Blanca, une adresse locale au cœur de vos habitudes.', neighborhoods:['Golden Mile','Nueva Andalucía','Puerto Banús','Casco Antiguo','Sierra Blanca'], image:'/marbella-golden-mile.jpg', meta:'01 / MARBELLA'},
  {name:'Mijas Pueblo', label:'Village Blanc d’Artistes', desc:'Un village blanc, des ruelles préservées et des maisons de caractère.', neighborhoods:['Village Historique','Sierra de Mijas','Cortijos Traditionnels','Valtocado'], image:'/mijas-pueblo-charme.jpg', meta:'02 / MIJAS'},
  {name:'La Cala de Mijas', label:'Plages & Art de Vivre', desc:'La mer, les terrasses et l’art de vivre méditerranéen au quotidien.', neighborhoods:['Front de Mer','Torrenueva','El Chaparral','La Noria Golf'], image:'/la-cala-de-mijas.jpg', meta:'03 / LA CALA'},
  {name:'Calahonda & Riviera del Sol', label:'Résidences & Golfs', desc:'Des résidences privées entre jardins, golfs et horizon marin.', neighborhoods:['Sitio de Calahonda','Riviera del Sol','Miraflores','Torrenueva Park'], image:'/calahonda-riviera-sol.jpg', meta:'04 / CALAHONDA'},
];

const serviceIcons = [KeyRound, Sparkles, CalendarDays, Utensils];
const serviceDetails = [
  'Visites planifiées, points de contrôle, coordination des artisans et compte-rendu photo après chaque passage.',
  'Réservations, golf, échappées en mer ou chauffeur : chaque demande s’organise selon vos dates et disponibilités.',
  'Option 1 : réservations gérées par vous (intendance & accueil). Option 2 : gestion intégrale clé en main.',
  'Menu construit avec vous, cuisine dans la villa et assiettes dressées sur place, selon la formule retenue.',
];

// Verified food photographs only (15 photos = 3 full rows of 5).
const culinaryImages = [
  '2022-10-05 12.42.03.jpg','2023-09-12 13.09.35.jpg','2017-12-01 19.51.19.jpg',
  '2017-11-29 13.03.41.jpg','2019-08-01 10.10.16-1.jpg','2019-11-20 13.10.51-1.jpg',
  '2019-02-14 21.11.08.jpg','2016-07-21 21.02.39.jpg','2024-01-23 16.31.12.jpg',
  '2018-01-14 13.48.44.jpg','2018-01-21 08.25.03.jpg','2018-01-14 13.49.22-1-2.jpg',
  '2018-07-05 09.50.45.jpg','2019-06-26 12.46.23.jpg','2019-08-21 15.11.12.jpg',
].map((name) => `/archives-cuisine/${name}`);

const pressArchives = [
  { name:'Le Dauphiné Libéré', source:'Guide Michelin', date:'Février 2015', headline:'« La Fleur de sel retrouve son Bib gourmand »', snippet:'Le restaurant La Fleur de sel reçoit son Bib Gourmand du Guide Michelin : un chef passé par les maisons étoilées parisiennes et des produits d’exception.', image:'/archives-cuisine/le-dauphine-5-fevrier-2015.jpg' },
  { name:'La Savoie', source:'Gault & Millau 2 Toques', date:'Dossier gastronomie', headline:'« Une cuisine de la mer… à la montagne »', snippet:'Formé chez Michel Rostang (2★ à Paris) et à l’Auberge du Père Bise à Talloires, Dominique Hybord sublime poissons nobles et coquillages.', image:'/archives-cuisine/article de La Savoie 001.jpg' },
  { name:'Schuss Magazine', source:'Recette de Chefs', date:'Courchevel & Savoie', headline:'« Dominique Hybord : Haute Cuisine d’Auteur »', snippet:'Filet de pigeon rôti, navet farci à la crème de courge et éclats de marrons : la virtuosité technique et le raffinement au sommet des Alpes.', image:'/archives-cuisine/pub schuss magazine 2011 001.jpg' },
  { name:'Tarentaise Hebdo', source:'Chronique du Terroir', date:'Janvier 2015', headline:'« Dominique et Solveig Hybord, l’excellence partagée »', snippet:'Une alliance terre-mer passionnée et un sens inné de l’hospitalité, du service traiteur d’exception aux réceptions privées sur-mesure.', image:'/archives-cuisine/tarentaise hebdo du 29 janvier 2015 001.jpg' },
  { name:'InfosNews Prestige', source:'Art de Vivre', date:'Courchevel & Tarentaise', headline:'« L’Art de la Table en Chalets Privés »', snippet:'Une présence discrète et des dîners d’exception orchestrés dans les plus beaux intérieurs privés : un savoir-faire aujourd’hui sur la Costa del Sol.', image:'/archives-cuisine/infosnews 001.jpg' },
  { name:'La Vie Nouvelle', source:'Revue de Presse', date:'Archive de presse', headline:'« Rigueur et Générosité Gastronomique »', snippet:'Une exigence forgée par plus de trois décennies d’institutions gastronomiques parisiennes et savoyardes, au service d’une clientèle internationale.', image:'/archives-cuisine/la vie nouvelle 001.jpg' },
];

const chefJourney = [
  {step:'01',title:'On imagine le moment',text:'Une date, une occasion, quelques envies : Solveig échange avec vous pour cerner l’esprit de votre repas.'},
  {step:'02',title:'Le chef vient chez vous',text:'Dominique construit le menu avec vous, puis cuisine et dresse les assiettes directement dans votre villa.'},
  {step:'03',title:'Vous profitez de la table',text:'Le rythme du service s’accorde à vos convives. Vous pouvez vous consacrer pleinement à ceux que vous recevez.'},
];

const diningFormats = [
  { title:'Dîner gastronomique', subtitle:'Un menu dégustation en terrasse', text:'Un dîner en quatre ou cinq temps, dressé minute. Les accords mets et vins peuvent être évoqués lors de la préparation.', guests:'6 à 15 convives', image:culinaryImages[1] },
  { title:'Déjeuner méditerranéen', subtitle:'La fraîcheur au bord de la piscine', text:'Poissons et produits de saison, préparés à la plancha pour un repas généreux et décontracté.', guests:'6 à 20 convives', image:culinaryImages[7] },
  { title:'Cocktail & réception', subtitle:'Pour les célébrations privées', text:'Bouchées salées et sucrées, service au plateau et organisation adaptée à votre événement.', guests:'10 à 35 convives', image:culinaryImages[3] },
  { title:'Chef résident', subtitle:'Le plaisir d’être reçu chez soi', text:'Une organisation de repas sur plusieurs jours, à définir selon votre séjour et les disponibilités du chef.', guests:'Sur proposition personnalisée', image:'/chef-dominique-cepes.jpg', objectPosition:'center 20%' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const Reveal: React.FC<{children:React.ReactNode; className?:string; delay?:number}> = ({children,className='',delay=0}) => {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={fadeUp} initial={reduce ? false : 'hidden'} whileInView="visible" viewport={{once:true,amount:0.14}} transition={{delay}}>{children}</motion.div>;
};

export const AlmarisHome: React.FC<AlmarisHomeProps> = ({onSelectService,onOpenMorocco}) => {
  const [menuOpen,setMenuOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [heroSlide,setHeroSlide] = useState(0);
  const [heroPlaying,setHeroPlaying] = useState(true);
  const [lightbox,setLightbox] = useState<{src:string;alt:string}|null>(null);
  const [inquiry,setInquiry] = useState({name:'',phone:'',service:'Gestion de propriété',message:''});
  const reduce = useReducedMotion();
  const heroSlides = [
    {src:'/solveig-home-hero-bougainvillea.webp',alt:'Bougainvilliers roses et terrasse de villa face à la Méditerranée',caption:'Villa & Bougainvilliers · Costa del Sol'},
    {src:'/hero-mijas-village.jpg',alt:'Ruelle blanche fleurie de Mijas Pueblo baignée de soleil face à la mer',caption:'Village Blanc & Lumière · Mijas Pueblo'},
    {src:'/hero-private-table.jpg',alt:'Table privée dressée en terrasse face à la Méditerranée au coucher du soleil',caption:'Table Privée · Chef Dominique Hybord'},
    {src:'/hero-marbella-coast.jpg',alt:'Littoral de Marbella, montagne La Concha et yacht sur la Méditerranée à l’heure dorée',caption:'La Concha & Littoral · Marbella'},
  ];
  useEffect(()=>{const update=()=>setScrolled(window.scrollY>36);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
  const {scrollYProgress} = useScroll();
  const heroY = useTransform(scrollYProgress,[0,0.24],['0%','16%']);
  const heroScale = useTransform(scrollYProgress,[0,0.24],[1,1.06]);
  const closeMenu = () => setMenuOpen(false);
  const showHeroSlide = (next:number) => setHeroSlide((next + heroSlides.length) % heroSlides.length);
  useEffect(()=>{
    if (!heroPlaying || reduce) return;
    const timer = window.setInterval(()=>setHeroSlide(current=>(current+1)%heroSlides.length),4000);
    return ()=>window.clearInterval(timer);
  },[heroPlaying,reduce,heroSlides.length]);
  useEffect(()=>{
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  },[lightbox]);

  return (
    <div className={`solveig-home ${scrolled?'is-scrolled':''} min-h-screen bg-[#f5f1e9] text-[#252d29] selection:bg-[#b38c5b]/30 selection:text-[#202b27]`}>
      <div className="solveig-utility">
        <span>MARBELLA · MIJAS · COSTA DEL SOL</span>
        <span>UNE PRÉSENCE LOCALE, DISCRÈTE ET ATTENTIVE</span>
        <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
      </div>

      <header className={`solveig-header ${scrolled?'is-scrolled':''}`}>
        <a href="#accueil" className="solveig-wordmark" aria-label="Solveig’s Prestige Services — Accueil">
          <span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small>
        </a>
        <nav className={`solveig-nav ${menuOpen?'is-open':''}`} aria-label="Navigation principale">
          <a href="#univers" onClick={closeMenu}>Notre approche</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#destinations" onClick={closeMenu}>Destinations</a>
          <a href="#chef" onClick={closeMenu}>Chef privé</a>
          <a href="/a-propos" onClick={closeMenu}>À propos</a>
          <a className="solveig-nav-mobile" href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={14}/></a>
        </nav>
        <div className="solveig-header-actions">
          <button className="solveig-morocco-button" onClick={onOpenMorocco} type="button">Univers marocain <span>↗</span></button>
          <a className="solveig-contact-link" href="#contact">Parlons de votre projet <ArrowUpRight size={15}/></a>
          <button className="solveig-menu-button" type="button" aria-label={menuOpen?'Fermer le menu':'Ouvrir le menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={22}/>:<Menu size={22}/>}</button>
        </div>
      </header>

      <main id="accueil">
        <section className="solveig-hero" aria-label="Solveig’s Prestige Services — Conciergerie de prestige à Marbella et Mijas">
          <motion.div className="solveig-hero-media" style={reduce?undefined:{y:heroY,scale:heroScale}}>
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={heroSlides[heroSlide].src}
                className="solveig-hero-poster"
                src={heroSlides[heroSlide].src}
                alt={heroSlides[heroSlide].alt}
                fetchPriority={heroSlide===0?'high':undefined}
                initial={reduce?false:{opacity:0,scale:1.0}}
                animate={{opacity:1,scale:reduce?1:1.055}}
                exit={{opacity:0}}
                transition={{opacity:{duration:0.85,ease:'easeInOut'},scale:{duration:4.3,ease:'linear'}}}
              />
            </AnimatePresence>
          </motion.div>
          <div className="solveig-hero-overlay"/>
          <div className="solveig-hero-content solveig-hero-band">
            <div className="solveig-hero-band-copy">
              <p className="solveig-kicker"><span/> MARBELLA & MIJAS · COSTA DEL SOL</p>
              <h1>L’élégance d’une présence discrète,<br/><em>au cœur de l’Andalousie.</em></h1>
              <p className="solveig-hero-lead">Intendance à l’année · Conciergerie privée 7/7 · Gestion locative · Chef Dominique Hybord</p>
            </div>
            <div className="solveig-hero-actions">
              <a className="solveig-button-light" href="#univers">Découvrir <ArrowRight size={15}/></a>
              <a className="solveig-button-quiet" href={waLink('Bonjour Solveig, je souhaite échanger au sujet de vos services sur la Costa del Sol.')} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Échanger avec Solveig</a>
            </div>
          </div>
          <div className="solveig-hero-bottom">
            <div className="solveig-hero-scene">
              <span className="solveig-hero-counter">0{heroSlide+1}<i/>0{heroSlides.length}</span>
              <span className="solveig-hero-caption">{heroSlides[heroSlide].caption}</span>
            </div>
            <div className="solveig-hero-progress" aria-hidden="true">
              <span key={`${heroSlide}-${heroPlaying}`} className={heroPlaying && !reduce ? 'is-running' : ''}/>
            </div>
            <div className="solveig-hero-controls" aria-label="Images de présentation">
              <button type="button" onClick={()=>showHeroSlide(heroSlide-1)} aria-label="Image précédente"><ChevronLeft size={15}/></button>
              {heroSlides.map((slide,index)=><button className={`solveig-hero-dot ${index===heroSlide?'is-active':''}`} type="button" key={slide.src} onClick={()=>showHeroSlide(index)} aria-label={`Afficher l’image ${index+1}`} aria-current={index===heroSlide?'true':undefined}/>)}
              <button type="button" onClick={()=>setHeroPlaying(value=>!value)} aria-label={heroPlaying?'Mettre le diaporama en pause':'Reprendre le diaporama'}>{heroPlaying?<Pause size={12}/>:<Play size={12}/>}</button>
              <button type="button" onClick={()=>showHeroSlide(heroSlide+1)} aria-label="Image suivante"><ChevronRight size={15}/></button>
            </div>
          </div>
        </section>

        <section id="univers" className="solveig-intro solveig-section">
          <Reveal className="solveig-intro-index"><span>01</span><i/> L’ART DE SE SENTIR CHEZ SOI</Reveal>
          <div className="solveig-intro-grid">
            <Reveal><p className="solveig-overline">LA SIGNATURE SOLVEIG</p><h2>Plus qu’un service.<br/><em>Une présence.</em></h2></Reveal>
            <Reveal delay={0.12} className="solveig-intro-copy">
              <p className="solveig-large-copy">Le vrai luxe, c’est de savoir que tout est à sa place, même lorsque vous êtes loin.</p>
              <p>De la veille de votre propriété à l’organisation de votre séjour, Solveig’s Prestige Services vous offre un relais local attentif à Marbella, Mijas et sur la Costa del Sol.</p>
              <p>Un interlocuteur dédié, une connaissance du territoire et le souci du détail à chaque étape.</p>
              <a className="solveig-underlink" href="#services">Découvrir nos services <ArrowUpRight size={15}/></a>
            </Reveal>
          </div>
          <div className="solveig-values">
            <div><ShieldCheck/><span>DISCRÉTION</span><p>Une relation de confiance et de confidentialité.</p></div>
            <div><MapPin/><span>PRÉSENCE LOCALE</span><p>Un relais sur place, au plus près de votre propriété.</p></div>
            <div><Sparkles/><span>SENS DU DÉTAIL</span><p>Une attention constante aux choses qui comptent.</p></div>
          </div>
        </section>

        <section id="services" className="solveig-services solveig-section">
          <div className="solveig-section-top">
            <Reveal><p className="solveig-overline">02 — LES ATTENTIONS SOLVEIG</p><h2>Des attentions<br/><em>qui changent tout.</em></h2></Reveal>
            <Reveal delay={0.12}><p>Votre maison, vos habitudes, vos envies de séjour : une interlocutrice dédiée veille aux détails qui rendent la vie plus douce sur la Costa del Sol.</p><span className="solveig-section-aside">MARBELLA · MIJAS · COSTA DEL SOL</span></Reveal>
          </div>
          <div className="solveig-service-grid">
            {SERVICES.map((service,index)=>{
              const Icon=serviceIcons[index]||Sparkles;
              return <Reveal key={service.id} delay={index*.07} className={`solveig-service-card ${index===0?'is-featured':''}`}>
                <button type="button" className="solveig-service-trigger" onClick={()=>onSelectService(service.id)}>
                  <div className="solveig-service-image"><img src={service.image} alt={service.alt} loading="lazy"/><span className="solveig-service-index">{service.number}</span><span className="solveig-service-discover">DÉCOUVRIR <ArrowUpRight size={15}/></span></div>
                  <div className="solveig-service-copy"><div className="solveig-service-meta"><span>SERVICE SIGNATURE · {service.number}</span><Icon size={17}/></div><h3>{service.title}</h3><p>{service.summary}</p><p className="solveig-service-extra">{serviceDetails[index]}</p><span className="solveig-service-link">Explorer le service <ArrowRight size={15}/></span></div>
                </button>
              </Reveal>
            })}
          </div>
          <div className="solveig-services-foot"><span>UNE APPROCHE SUR-MESURE</span><span>01 — 04</span><a href="#contact">ÉVOQUONS VOTRE BESOIN <ArrowUpRight size={14}/></a></div>
        </section>

        <section id="destinations" className="solveig-destinations solveig-section">
          <Reveal className="solveig-destination-heading"><div className="solveig-destination-heading-title"><p className="solveig-overline">03 — VOS REPÈRES SUR LA CÔTE</p><h2>Du bord de mer<br/><em>aux villages blancs.</em></h2></div><p>De Marbella aux ruelles de Mijas, Solveig vous accompagne au fil des lieux qui font la Costa del Sol, avec une présence locale adaptée à votre maison et à votre séjour.</p></Reveal>
          <div className="solveig-destination-grid">
            {destinations.map((place,i)=><Reveal key={place.name} delay={i*.08} className="solveig-destination-card">
              <a href="#contact" aria-label={`Parler de ${place.name} avec Solveig`}>
                <div className="solveig-destination-photo"><img src={place.image} alt={`${place.name} sur la Costa del Sol`} loading="lazy"/><span className="solveig-destination-meta">{place.meta}</span><div className="solveig-destination-copy"><small>{place.label}</small><h3>{place.name}</h3><p>{place.desc}</p><div className="solveig-destination-tags">{place.neighborhoods.map((sector)=><span key={sector}>{sector}</span>)}</div><i><ArrowUpRight size={18}/></i></div></div>
              </a>
            </Reveal>)}
          </div>
          <div className="solveig-territory-note"><span>36°30′ N</span><i/><p>Du Golden Mile aux villages blancs de Mijas, une présence locale 7j/7 et 365 jours par an. <a href="/zones-intervention-costa-del-sol">Voir toutes nos zones d’intervention ↗</a></p></div>
        </section>

        <section id="chef" className="solveig-chef">
          <div className="solveig-chef-image"><img src="/chef-dominique-cepes.jpg" alt="Le chef Dominique Hybord" loading="lazy"/><span>TABLE PRIVÉE · COSTA DEL SOL</span></div>
          <div className="solveig-chef-copy">
            <Reveal><p className="solveig-overline">04 — LE CHEF À DOMICILE</p><h2>Le plaisir de recevoir.<br/><em>Le chef chez vous.</em></h2><p className="solveig-large-copy">Une expérience gastronomique pensée autour de votre maison, de vos invités et de l’instant.</p><p>Le Chef Dominique Hybord imagine votre menu avec vous, puis cuisine directement dans votre villa. Des produits de saison, une inspiration méditerranéenne et le plaisir de profiter de vos proches pendant qu’il s’occupe du repas.</p>
              <ul><li>Un menu imaginé avec vous, selon l’occasion et vos envies.</li><li>Le chef cuisine dans votre villa et dresse les assiettes sur place.</li><li>Une expérience pour 6 à 15 convives, avec une personne dédiée au service.</li></ul>
              <button className="solveig-text-button" type="button" onClick={()=>onSelectService('chef-a-domicile')}>Découvrir le chef à domicile <ArrowRight size={16}/></button>
            </Reveal>
          </div>
          <div className="solveig-chef-gallery"><img src="/archives-cuisine/2023-09-12 13.09.35.jpg" alt="Création culinaire du chef Dominique Hybord" loading="lazy"/><img src="/archives-cuisine/2017-11-29 13.03.41.jpg" alt="Petites créations culinaires du chef" loading="lazy"/><img src="/archives-cuisine/2022-10-05 12.42.03.jpg" alt="Création gastronomique" loading="lazy"/></div>
        </section>

        <section className="solveig-journey-section" aria-labelledby="solveig-journey-title">
          <div className="solveig-journey-heading"><p className="solveig-overline">UNE TABLE PRIVÉE, TOUT SIMPLEMENT</p><h2 id="solveig-journey-title">De la première envie<br/><em>au plaisir de recevoir.</em></h2><p>Le chef à domicile s’organise avec vous, puis prend naturellement sa place dans la maison le temps du repas.</p></div>
          <div className="solveig-journey-steps">{chefJourney.map((item,index)=><Reveal key={item.step} delay={index*.1} className="solveig-journey-step"><span>{item.step}</span><i/><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div>
          <button className="solveig-journey-link" type="button" onClick={()=>onSelectService('chef-a-domicile')}>Parlons de votre table <ArrowRight size={16}/></button>
        </section>

        <section className="solveig-formats-section">
          <div className="solveig-editorial-heading"><p className="solveig-overline">FORMATS DE TABLE</p><h2>Des moments<br/><em>à votre mesure.</em></h2><p>Le Chef Dominique Hybord prépare le repas dans votre villa. Le menu et le déroulé se définissent avec vous selon l’occasion, les convives et la disponibilité.</p></div>
          <div className="solveig-format-grid">{diningFormats.map((format,index)=><article key={format.title} className="solveig-format-card">
            <div className="solveig-format-photo"><img src={format.image} alt={format.title} loading="lazy" style={'objectPosition' in format && format.objectPosition ? {objectPosition:format.objectPosition} : undefined}/><span>0{index+1}</span></div>
            <div className="solveig-format-copy"><small>{format.guests}</small><h3>{format.title}</h3><b>{format.subtitle}</b><p>{format.text}</p></div>
          </article>)}</div>
          <p className="solveig-format-note">Nombre de convives, date, menu et modalités à confirmer avec Solveig avant chaque prestation.</p>
        </section>

        <section className="solveig-gallery-section">
          <div className="solveig-editorial-heading"><p className="solveig-overline">ARCHIVES CULINAIRES</p><h2>Les créations<br/><em>du Chef Hybord.</em></h2><p>Une sélection de photographies issues des archives culinaires du Chef. Sélectionnez une image pour la voir en grand.</p></div>
          <div className="solveig-culinary-grid">{culinaryImages.map((src,index)=><button key={src} type="button" onClick={()=>setLightbox({src,alt:`Création culinaire issue des archives du Chef Dominique Hybord, photographie ${index+1}`})} aria-label="Agrandir cette création culinaire">
            <img src={src} alt={`Création culinaire du Chef Dominique Hybord ${index+1}`} loading="lazy"/><span><ZoomIn size={18}/></span>
          </button>)}</div>
        </section>

        <section className="solveig-press-section">
          <div className="solveig-editorial-heading"><p className="solveig-overline">ARCHIVES & PRESSE</p><h2>Un parcours<br/><em>raconté au fil du temps.</em></h2><p>Des coupures de presse conservées dans les archives de Dominique et Solveig Hybord. Ouvrez une publication pour en consulter l’image entière.</p></div>
          <div className="solveig-press-grid">{pressArchives.map((article,index)=><button key={article.name} type="button" className="solveig-press-card" onClick={()=>setLightbox({src:article.image,alt:`${article.name} (${article.date}) — ${article.snippet}`})}>
            <span className="solveig-press-image"><img src={article.image} alt={`Article de presse archivé : ${article.name}`} loading="lazy"/><i><ZoomIn size={16}/></i></span>
            <span className="solveig-press-meta">{article.name} <span>{article.source} · {article.date}</span></span><strong>{article.headline}</strong><p className="solveig-press-snippet">{article.snippet}</p><small>ARCHIVE CERTIFIÉE · 0{index+1}</small>
          </button>)}</div>
        </section>

        <section id="maison" className="solveig-about solveig-section">
          <div className="solveig-about-visual"><img src="/about-villa-charm.jpg" alt="Architecture méditerranéenne et art de vivre" loading="lazy"/><div className="solveig-about-caption"><span>L’ART DE RECEVOIR</span><b>Depuis plus de<br/>trois décennies.</b></div></div>
          <div className="solveig-about-copy">
            <Reveal><p className="solveig-overline">05 — UNE HISTOIRE D’HOSPITALITÉ</p><h2>Une exigence née<br/>de <em>l’hospitalité.</em></h2><p className="solveig-large-copy">Derrière Solveig’s Prestige Services, une histoire de savoir-faire, de gastronomie et d’accueil.</p><p>Des maisons parisiennes et savoyardes à la Costa del Sol, Solveig et Dominique Hybord cultivent depuis plus de trente ans le sens du service et le plaisir de recevoir. Formé notamment auprès de Michel Rostang (2★ Michelin) et à l’Auberge du Père Bise, Dominique a poursuivi son parcours au restaurant La Fleur de Sel, distingué par le Bib Gourmand du Guide Michelin et deux toques au Gault & Millau.</p><p>Aujourd’hui, cette expérience de la gastronomie et de l’hospitalité se prolonge dans les services de propriété, la conciergerie et les repas privés organisés dans les villas de Marbella et Mijas.</p><blockquote className="solveig-founders-quote">« Le véritable luxe ne s’impose pas : il se ressent dans la perfection invisible de chaque instant. »<span>— Solveig & Dominique Hybord · Fondateurs</span></blockquote><div className="solveig-recognition"><div><b>Bib Gourmand</b><span>GUIDE MICHELIN</span></div><div><b>2 Toques</b><span>GAULT & MILLAU</span></div><div><b>30+ ans</b><span>D’EXPÉRIENCE</span></div></div><a className="solveig-underlink" href="#contact">Faire connaissance <ArrowUpRight size={15}/></a></Reveal>
          </div>
        </section>

        <section className="solveig-morocco">
          <div><p className="solveig-overline">UN NOUVEL HORIZON · FIN 2027</p><h2>Une autre destination.<br/><em>Le même art de recevoir.</em></h2><p>Découvrez l’univers marocain imaginé par Solveig, un projet à venir qui prolonge la même attention portée à l’accueil et à l’expérience.</p><button type="button" onClick={onOpenMorocco}>Explorer l’univers marocain <ArrowUpRight size={15}/></button></div>
          <span className="solveig-morocco-mark">S.</span>
        </section>

        <section id="contact" className="solveig-contact solveig-contact-rich">
          <Reveal className="solveig-contact-copy"><p className="solveig-overline">07 — UN PREMIER ÉCHANGE</p><h2>Votre maison mérite<br/><em>une attention juste.</em></h2><p>Parlez-nous de votre propriété, de votre rythme de présence ou du séjour que vous préparez. Solveig vous répondra personnellement pour définir avec vous le bon accompagnement.</p>
            <div className="solveig-contact-actions"><a href={waLink('Bonjour Solveig, je souhaite échanger au sujet de ma propriété ou de mon séjour à Marbella ou Mijas.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp <ArrowUpRight size={15}/></a><a href={PHONE_TEL}><Phone size={16}/> {PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}><Mail size={16}/> {EMAIL}</a></div>
            <div className="solveig-contact-reassurance"><span>UN CONTACT DIRECT</span><p>Une interlocutrice dédiée pour préciser votre lieu, vos attentes et les disponibilités.</p></div>
          </Reveal>
          <Reveal className="solveig-inquiry-card" delay={0.12}>
            <p className="solveig-overline">VOTRE DEMANDE</p><h3>Parlons de votre projet.</h3><p>Quelques informations suffisent pour préparer votre premier échange.</p>
            <form onSubmit={(event)=>{event.preventDefault();const message=`Bonjour Solveig, je vous contacte via le site.\n- Nom : ${inquiry.name}\n- Téléphone : ${inquiry.phone}\n- Service : ${inquiry.service}\n- Précisions : ${inquiry.message||'À définir ensemble'}`;window.open(waLink(message),'_blank','noopener,noreferrer');}}>
              <label>Votre nom<input required autoComplete="name" value={inquiry.name} onChange={(event)=>setInquiry({...inquiry,name:event.target.value})} placeholder="Nom et prénom"/></label>
              <label>Téléphone ou WhatsApp<input required type="tel" autoComplete="tel" value={inquiry.phone} onChange={(event)=>setInquiry({...inquiry,phone:event.target.value})} placeholder="+34 …"/></label>
              <label>Votre besoin<select value={inquiry.service} onChange={(event)=>setInquiry({...inquiry,service:event.target.value})}><option>Gestion de propriété</option><option>Conciergerie privée</option><option>Gestion locative</option><option>Chef à domicile</option><option>Univers Marocain (Horizon Fin 2027)</option><option>Autre demande</option></select></label>
              <label>Quelques précisions<textarea rows={3} value={inquiry.message} onChange={(event)=>setInquiry({...inquiry,message:event.target.value})} placeholder="Ville, période ou occasion…"/></label>
              <button type="submit">Préparer ma demande WhatsApp <ArrowRight size={16}/></button>
            </form>
          </Reveal>
        </section>
      </main>

      <footer className="solveig-footer">
        <div className="solveig-footer-main"><a className="solveig-wordmark" href="#accueil"><span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small></a><p>Une présence locale discrète pour des propriétés d’exception sur la Costa del Sol.<span className="solveig-footer-zones">Marbella · Puerto Banús · Golden Mile · Nueva Andalucía · Benahavís · Mijas Pueblo · La Cala · Calahonda · Riviera del Sol</span></p><div><span>EXPLORER</span><a href="#services">Nos services</a><a href="#destinations">Marbella & Mijas</a><a href="#chef">Chef à domicile</a><a href="/a-propos">Notre histoire</a><a href="/zones-intervention-costa-del-sol">Zones d’intervention</a></div><div><span>CONTACT</span><a href={PHONE_TEL}>{PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><button type="button" onClick={onOpenMorocco}>Univers marocain ↗</button></div></div>
        <div className="solveig-footer-bottom"><span>© {new Date().getFullYear()} SOLVEIG’S PRESTIGE SERVICES</span><span>SERVICE MULTILINGUE : FR · EN · ES · AR</span><span>MARBELLA · MIJAS · COSTA DEL SOL</span><span>CONFIDENTIALITÉ & DISCRÉTION</span></div>
      </footer>
      <a className="solveig-floating-whatsapp" href={waLink('Bonjour Solveig, je souhaite échanger avec vous.')} target="_blank" rel="noreferrer" aria-label="Contacter Solveig sur WhatsApp"><MessageCircle size={17}/><span>WhatsApp</span></a>
      {lightbox && <div className="solveig-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.alt} onClick={()=>setLightbox(null)}><button type="button" aria-label="Fermer l’image" onClick={()=>setLightbox(null)}><X size={22}/></button><img src={lightbox.src} alt={lightbox.alt} onClick={(event)=>event.stopPropagation()}/><p>{lightbox.alt}</p></div>}
    </div>
  );
};
