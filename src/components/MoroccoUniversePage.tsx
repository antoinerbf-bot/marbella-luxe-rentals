import './MoroccoUniversePage.css';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Compass, MapPin, MessageCircle, Sparkles } from 'lucide-react';

interface MoroccoUniversePageProps {
  onBackToCostaDelSol: () => void;
}

const editorialArticles = [
  {
    number: '01',
    tag: 'MARRAKECH · PATRIMOINE & BOTANIQUE',
    title: 'Le Jardin Majorelle et l’âme bleue de Marrakech',
    subtitle: 'Un sanctuaire de couleur, de silence et de botanique au cœur de la ville ocre.',
    image: '/morocco/morocco-jardin-majorelle.jpg',
    imageAlt: 'Le Jardin Majorelle à Marrakech : pavillon bleu cobalt, cactus, bougainvilliers et bassin de nénuphars baignés de lumière',
    location: 'Guéliz · Marrakech',
    readTime: 'Carnet culturel · 3 min',
    paragraphs: [
      'Imaginer le Maroc, c’est d’abord penser à une lumière unique qui révèle chaque matière. Au cœur de Marrakech, le Jardin Majorelle incarne cet équilibre rare entre rigueur architecturale et douceur végétale. Créé dans les années 1920 par le peintre Jacques Majorelle, puis préservé et sublimé par Yves Saint Laurent et Pierre Bergé, ce jardin botanique célèbre un bleu cobalt profond devenu légendaire.',
      'Sous l’ombre fraîche des palmiers, des bambous géants et des cactus sculpturaux, l’eau des bassins reflète les pergolas ocre et les bougainvilliers éclatants. Ce lieu rappelle que le véritable art de vivre marocain repose sur le contraste maîtrisé : l’effervescence de la médina au-dehors, et la sérénité absolue dès que l’on franchit le seuil d’un jardin ou d’un patio.',
    ],
    highlights: ['Bleu Majorelle & architecture Art déco', 'Plus de 300 espèces botaniques', 'Inspiration directe de notre sens du détail'],
  },
  {
    number: '02',
    tag: 'HOSPITALITÉ · GASTRONOMIE & SAVOIR-FAIRE',
    title: 'L’art de recevoir marocain : patios, zelliges et tables au crépuscule',
    subtitle: 'Du rituel du thé à la menthe aux grandes tablées parfumées d’épices douces.',
    image: '/morocco/morocco-art-de-recevoir.jpg',
    imageAlt: 'Terrasse marocaine au coucher du soleil à Marrakech : thé à la menthe en théière de laiton, figues fraîches, céramiques de Fès et lanternes ciselées',
    location: 'Médina & Terrasses · Marrakech',
    readTime: 'Art de vivre · 3 min',
    paragraphs: [
      'Au Maroc, l’hospitalité n’est jamais un protocole figé : c’est une générosité vivante, transmise de génération en génération. Elle commence par la fraîcheur d’un patio ombragé d’orangers, le tintement d’une théière en laiton ciselé et le parfum de la menthe fraîche mêlé à la fleur d’oranger.',
      'Dans les céramiques émaillées de Fès, les murs de tadelakt satiné et les lanternes ajourées qui s’illuminent à la tombée du jour, chaque geste artisanal raconte le temps long. Une philosophie qui fait profondément écho à la cuisine d’auteur du Chef Dominique Hybord et à l’exigence d’accueil cultivée par Solveig depuis plus de trente ans.',
    ],
    highlights: ['Rituel du thé & pâtisseries fines', 'Artisanat du zellige, cèdre et laiton', 'Dialogue naturel avec notre gastronomie privée'],
  },
  {
    number: '03',
    tag: 'ATLANTIQUE & ATLAS · HORIZONS',
    title: 'D’Essaouira aux contreforts de l’Atlas : entre océan et lumière',
    subtitle: 'Remparts de pierre dorée, alizés marins et pont historique entre l’Andalousie et le Maroc.',
    image: '/morocco/morocco-essaouira-atlas.jpg',
    imageAlt: 'Remparts historiques en pierre dorée d’Essaouira surplombant l’océan Atlantique au coucher du soleil',
    location: 'Essaouira · Côte Atlantique',
    readTime: 'Carnet de voyage · 3 min',
    paragraphs: [
      'À quelques heures de la Costa del Sol, le littoral atlantique d’Essaouira offre un autre visage du Maroc : celui des remparts de grès doré face aux vagues, des galeries d’art discrètes, des ateliers de marqueterie de thuya et des embruns qui rafraîchissent les fins d’après-midi.',
      'Entre l’Andalousie de Marbella et Mijas et les terres marocaines — de Marrakech à Essaouira jusqu’aux vallées de l’Atlas — court un même héritage architectural, culinaire et poétique. C’est ce fil conducteur méditerranéen et atlantique qui nourrit notre futur chapitre marocain, imaginé avec patience pour l’horizon fin 2027.',
    ],
    highlights: ['Remparts de la Skala & brise atlantique', 'Héritage partagé Andalousie–Maroc', 'Une vision en maturation pour fin 2027'],
  },
];

const moroccoFaqs = [
  {
    question: 'Proposez-vous déjà des villas ou des réservations au Maroc ?',
    answer: 'Pas encore. Cette page est un carnet d’inspirations culturelles et éditoriales autour de notre futur projet marocain (horizon fin 2027). Aucune propriété fictive ni réservation n’est commercialisée à ce stade.',
  },
  {
    question: 'Quel est le lien entre Solveig’s Prestige Services à Marbella et le Maroc ?',
    answer: 'L’Andalousie et le Maroc partagent une même culture des patios, des jardins d’agrumes, de la lumière et de l’hospitalité sincère. Notre projet marocain prolonge naturellement l’exigence de discrétion et de sur-mesure que nous pratiquons chaque jour à Marbella et Mijas.',
  },
  {
    question: 'Comment être tenu informé de l’avancement de l’Univers Marocain ?',
    answer: 'Vous pouvez écrire directement à Solveig sur WhatsApp. Elle se fera un plaisir d’échanger avec vous et de vous tenir informé dès que les premières réalisations concrètes verront le jour.',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function MoroccoUniversePage({ onBackToCostaDelSol }: MoroccoUniversePageProps) {
  return (
    <div className="sv-morocco">
      <header className="sv-morocco-header">
        <button className="sv-morocco-back" type="button" onClick={onBackToCostaDelSol}>
          <ArrowLeft size={16} />
          <span>Retour à la Costa del Sol</span>
        </button>
        <a href="#maroc-accueil" className="sv-morocco-wordmark" aria-label="Solveig’s — Univers marocain">
          <span>SOLVEIG’S</span><small>UNIVERS MAROCAIN</small>
        </a>
        <a className="sv-morocco-header-link" href="#maroc-contact">
          <span>Nous écrire</span><ArrowUpRight size={15} />
        </a>
      </header>

      <main id="maroc-accueil">
        <section className="sv-morocco-hero">
          <div className="sv-morocco-hero-image">
            <img
              src="/morocco/morocco-hero-riad.jpg"
              alt="Patio de riad marocain baigné de lumière dorée à Marrakech, arches sculptées, fontaine en zellige et orangers"
              fetchPriority="high"
            />
          </div>
          <div className="sv-morocco-hero-shade" />
          <Reveal className="sv-morocco-hero-inner">
            <p className="sv-morocco-kicker"><i /> CARNET D’INSPIRATIONS · HORIZON FIN 2027</p>
            <h1>Le Maroc,<br /><em>en filigrane.</em></h1>
            <p className="sv-morocco-hero-copy">
              Jardins secrets de Marrakech, artisanat du zellige, lumière d’Essaouira et art de recevoir marocain :
              un carnet éditorial qui raconte les inspirations de notre futur chapitre, sans artifice.
            </p>
            <div className="sv-morocco-hero-actions">
              <a className="sv-morocco-button sv-morocco-button--light" href="#chroniques">
                Lire le carnet marocain <ArrowDown size={16} />
              </a>
              <span className="sv-morocco-note"><Sparkles size={14} /> Projet culturel en préparation</span>
            </div>
          </Reveal>
          <div className="sv-morocco-hero-caption">
            <span>MARRAKECH · ESSAOUIRA · ATLAS</span>
            <span>CARNET D’INSPIRATIONS</span>
          </div>
        </section>

        <section className="sv-morocco-intro" id="inspirations">
          <Reveal className="sv-morocco-intro-index"><span>01</span><i /> L’ESPRIT DU LIEU</Reveal>
          <div className="sv-morocco-intro-grid">
            <Reveal>
              <p className="sv-morocco-overline">UNE INTENTION, AVANT TOUT</p>
              <h2>Une culture de<br /><em>l’attention.</em></h2>
            </Reveal>
            <Reveal className="sv-morocco-intro-copy" delay={0.1}>
              <p className="sv-morocco-large">Le Maroc se raconte dans la lumière, les jardins, les matières et la chaleur d’un accueil vrai.</p>
              <p>Nous façonnons cet univers avec respect et exigence. À ce stade, il s’agit d’un carnet culturel et d’une direction créative — aucune propriété fictive ni offre de réservation n’est présentée ici.</p>
              <a href="#chroniques" className="sv-morocco-text-link">Parcourir nos chroniques <ArrowRight size={15} /></a>
            </Reveal>
          </div>
        </section>

        <section className="sv-morocco-articles" id="chroniques" aria-label="Chroniques et inspirations marocaines">
          <Reveal className="sv-morocco-section-header">
            <p className="sv-morocco-overline">02 — CARNET CULTUREL & INSPIRATIONS</p>
            <h2>Trois regards sur<br /><em>l’art de vivre marocain.</em></h2>
            <p>Des lieux emblématiques, des savoir-faire séculaires et des atmosphères qui guident notre regard entre l’Andalousie et le Maroc.</p>
          </Reveal>

          <div className="sv-morocco-article-list">
            {editorialArticles.map((article, index) => (
              <Reveal key={article.number} delay={index * 0.06}>
                <article className={`sv-morocco-article ${index % 2 === 1 ? 'is-reversed' : ''}`}>
                  <figure className="sv-morocco-article-media">
                    <img src={article.image} alt={article.imageAlt} loading="lazy" />
                    <figcaption>
                      <span><MapPin size={12} /> {article.location}</span>
                      <span><BookOpen size={12} /> {article.readTime}</span>
                    </figcaption>
                  </figure>
                  <div className="sv-morocco-article-body">
                    <span className="sv-morocco-article-tag">{article.number} · {article.tag}</span>
                    <h3>{article.title}</h3>
                    <p className="sv-morocco-article-subtitle">{article.subtitle}</p>
                    {article.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className="sv-morocco-article-text">{paragraph}</p>
                    ))}
                    <ul className="sv-morocco-article-points">
                      {article.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="sv-morocco-footnote">
            <Compass size={15} />
            <span>Carnet éditorial d’inspirations marocaines — aucune adresse ni réservation n’est commercialisée à ce stade.</span>
          </div>
        </section>

        <section className="sv-morocco-faq" aria-label="Questions fréquentes sur l’Univers Marocain">
          <div className="sv-morocco-faq-heading">
            <p className="sv-morocco-overline">03 — REPÈRES</p>
            <h2>Comprendre notre<br /><em>horizon marocain.</em></h2>
          </div>
          <div className="sv-morocco-faq-list">
            {moroccoFaqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}<span>+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sv-morocco-contact" id="maroc-contact">
          <div className="sv-morocco-contact-orbit" aria-hidden="true">س</div>
          <Reveal>
            <p className="sv-morocco-overline">LA SUITE S’ÉCRIRA AVEC JUSTESSE</p>
            <h2>Un univers en devenir.<br /><em>Restons en lien.</em></h2>
            <p className="sv-morocco-contact-copy">
              Vous partagez cet amour du Maroc, de ses jardins et de son art de recevoir ? Écrivez à Solveig pour échanger autour de cette vision en préparation (horizon fin 2027).
            </p>
            <div className="sv-morocco-contact-actions">
              <a
                className="sv-morocco-button sv-morocco-button--dark"
                href="https://wa.me/34623626724?text=Bonjour%20Solveig%2C%20je%20souhaite%20%C3%A9changer%20avec%20vous%20au%20sujet%20de%20votre%20univers%20marocain%20en%20pr%C3%A9paration."
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} /> Écrire à Solveig <ArrowUpRight size={15} />
              </a>
              <button type="button" className="sv-morocco-button sv-morocco-button--ghost" onClick={onBackToCostaDelSol}>
                Retourner sur la Costa del Sol <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="sv-morocco-footer">
        <a href="#maroc-accueil" className="sv-morocco-wordmark"><span>SOLVEIG’S</span><small>PRESTIGE SERVICES</small></a>
        <span>MARRAKECH · ESSAOUIRA · ATLAS · CARNET D’INSPIRATIONS</span>
        <button type="button" onClick={onBackToCostaDelSol}>Découvrir la Costa del Sol <ArrowRight size={14} /></button>
      </footer>
    </div>
  );
}

export default MoroccoUniversePage;
