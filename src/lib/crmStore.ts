export type ServiceCategory =
  | 'Gestion de propriété'
  | 'Conciergerie 7/7'
  | 'Gestion locative'
  | 'Chef à domicile';

export type BookingStatus =
  | 'Nouvelle demande'
  | 'À confirmer'
  | 'Confirmée'
  | 'En cours'
  | 'Terminée';

export type ChefEventFormat =
  | 'Dîner gastronomique'
  | 'Déjeuner méditerranéen'
  | 'Cocktail & réception'
  | 'Chef résident'
  | 'Jour bloqué';

export interface CrmBooking {
  id: string;
  clientName: string;
  phone: string;
  property: string;
  sector: string;
  service: ServiceCategory;
  dateStart: string; // YYYY-MM-DD
  dateEnd?: string;
  guests?: number;
  amount: number;
  status: BookingStatus;
  notes: string;
}

export interface ChefCalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  format: ChefEventFormat;
  clientName: string;
  villa: string;
  sector: string;
  guests: number;
  serviceStaffIncluded: boolean;
  menuNotes: string;
  allergies: string;
  phone: string;
  confirmed: boolean;
}

export interface CrmPropertyClient {
  id: string;
  ownerName: string;
  phone: string;
  email: string;
  villaName: string;
  sector: string;
  formula: 'Intendance 365j' | 'Location Option 1' | 'Location Option 2' | 'Conciergerie VIP';
  lastVisit: string; // YYYY-MM-DD
  nextArrival?: string;
  notes: string;
}

export interface CrmTask {
  id: string;
  title: string;
  category: 'Visites villas' | 'Arrivées VIP' | 'Chef & courses' | 'Artisans';
  dueDate: string;
  done: boolean;
  priority: 'Haute' | 'Normale';
}

export interface CrmSettings {
  pin: string;
  ownerGreeting: string;
  defaultChefMinGuests: number;
  defaultChefMaxGuests: number;
  defaultNoticeHours: number;
  whatsappSignature: string;
}

export interface CrmState {
  bookings: CrmBooking[];
  chefEvents: ChefCalendarEvent[];
  clients: CrmPropertyClient[];
  tasks: CrmTask[];
  settings: CrmSettings;
}

const STORAGE_KEY = 'solveig_prestige_crm_v1';

const pad = (n: number) => String(n).padStart(2, '0');
const relativeDate = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const createInitialCrmState = (): CrmState => ({
  bookings: [
    {
      id: 'bk-1',
      clientName: 'Famille De Montmirail',
      phone: '+33 6 14 28 90 11',
      property: 'Villa Los Naranjos',
      sector: 'Marbella · Golden Mile',
      service: 'Chef à domicile',
      dateStart: relativeDate(2),
      guests: 10,
      amount: 1450,
      status: 'Confirmée',
      notes: 'Dîner gastronomique 5 temps en terrasse, poissons méditerranéens et accord vins blancs.',
    },
    {
      id: 'bk-2',
      clientName: 'Marc & Claire Lefèvre',
      phone: '+33 6 82 44 19 02',
      property: 'Cortijo El Mirador',
      sector: 'Mijas Pueblo',
      service: 'Gestion de propriété',
      dateStart: relativeDate(0),
      dateEnd: relativeDate(30),
      amount: 650,
      status: 'En cours',
      notes: 'Visite hebdomadaire + passage pisciniste mardi matin + compte-rendu photo WhatsApp.',
    },
    {
      id: 'bk-3',
      clientName: 'Sophie Laurent',
      phone: '+41 79 312 45 88',
      property: 'Résidence La Noria',
      sector: 'La Cala de Mijas',
      service: 'Conciergerie 7/7',
      dateStart: relativeDate(4),
      dateEnd: relativeDate(11),
      guests: 6,
      amount: 920,
      status: 'À confirmer',
      notes: 'Transfert aéroport Malaga (Classe V), réservation Beach Club La Cabane et sortie yacht demi-journée.',
    },
    {
      id: 'bk-4',
      clientName: 'Henrik & Anna Lindqvist',
      phone: '+46 70 512 88 30',
      property: 'Villa Miraflores Horizon',
      sector: 'Calahonda & Riviera del Sol',
      service: 'Gestion locative',
      dateStart: relativeDate(6),
      dateEnd: relativeDate(13),
      guests: 8,
      amount: 1180,
      status: 'Nouvelle demande',
      notes: 'Option 2 clé en main : accueil VIP samedi 16h, panier de bienvenue andalou et ménage fin de séjour.',
    },
    {
      id: 'bk-5',
      clientName: 'Olivier Bernard',
      phone: '+33 6 45 91 03 77',
      property: 'Villa Sierra Blanca',
      sector: 'Marbella · Sierra Blanca',
      service: 'Chef à domicile',
      dateStart: relativeDate(-2),
      guests: 12,
      amount: 1680,
      status: 'Terminée',
      notes: 'Anniversaire privé, menu dégustation homard et bar de ligne. Très satisfaits.',
    },
  ],
  chefEvents: [
    {
      id: 'ch-1',
      date: relativeDate(2),
      time: '20:00',
      format: 'Dîner gastronomique',
      clientName: 'Famille De Montmirail',
      villa: 'Villa Los Naranjos',
      sector: 'Golden Mile · Marbella',
      guests: 10,
      serviceStaffIncluded: true,
      menuNotes: 'Menu 5 temps : tartare de dorade, saint-jacques rôties, bar sauvage au safran, pavlova aux agrumes.',
      allergies: '1 convive sans gluten',
      phone: '+33 6 14 28 90 11',
      confirmed: true,
    },
    {
      id: 'ch-2',
      date: relativeDate(5),
      time: '13:00',
      format: 'Déjeuner méditerranéen',
      clientName: 'Sophie Laurent',
      villa: 'Résidence La Noria',
      sector: 'La Cala de Mijas',
      guests: 8,
      serviceStaffIncluded: true,
      menuNotes: 'Plancha poissons de la criée, légumes du soleil d’Andalousie, burrata aux figues.',
      allergies: 'Aucune signalée',
      phone: '+41 79 312 45 88',
      confirmed: true,
    },
    {
      id: 'ch-3',
      date: relativeDate(9),
      time: '19:30',
      format: 'Cocktail & réception',
      clientName: 'Maison Delacroix',
      villa: 'Domaine Valtocado',
      sector: 'Mijas Pueblo',
      guests: 22,
      serviceStaffIncluded: true,
      menuNotes: '14 pièces salées & sucrées par personne, service au plateau au coucher du soleil.',
      allergies: '2 végétariens',
      phone: '+33 6 70 11 45 20',
      confirmed: false,
    },
    {
      id: 'ch-4',
      date: relativeDate(12),
      time: '09:00',
      format: 'Jour bloqué',
      clientName: 'Repos / Indisponible',
      villa: '—',
      sector: 'Costa del Sol',
      guests: 0,
      serviceStaffIncluded: false,
      menuNotes: 'Journée réservée personnellement — ne pas planifier de prestation.',
      allergies: '',
      phone: '',
      confirmed: true,
    },
  ],
  clients: [
    {
      id: 'cl-1',
      ownerName: 'Jean & Éléonore De Montmirail',
      phone: '+33 6 14 28 90 11',
      email: 'montmirail@exemple.fr',
      villaName: 'Villa Los Naranjos',
      sector: 'Marbella · Golden Mile',
      formula: 'Intendance 365j',
      lastVisit: relativeDate(-3),
      nextArrival: relativeDate(2),
      notes: 'Aiment trouver des fleurs blanches fraîches et de l’eau pétillante avant chaque arrivée.',
    },
    {
      id: 'cl-2',
      ownerName: 'Marc & Claire Lefèvre',
      phone: '+33 6 82 44 19 02',
      email: 'lefevre.mijas@exemple.fr',
      villaName: 'Cortijo El Mirador',
      sector: 'Mijas Pueblo',
      formula: 'Intendance 365j',
      lastVisit: relativeDate(-1),
      nextArrival: relativeDate(18),
      notes: 'Jardinier Antonio passe le jeudi matin. Vérifier arrosage automatique des bougainvilliers.',
    },
    {
      id: 'cl-3',
      ownerName: 'Henrik & Anna Lindqvist',
      phone: '+46 70 512 88 30',
      email: 'henrik.lindqvist@exemple.se',
      villaName: 'Villa Miraflores Horizon',
      sector: 'Calahonda & Riviera del Sol',
      formula: 'Location Option 2',
      lastVisit: relativeDate(-5),
      nextArrival: relativeDate(6),
      notes: 'Calendrier propriétaires bloqué du 15 au 30 août. Linge de maison stocké dans la buanderie.',
    },
    {
      id: 'cl-4',
      ownerName: 'Sophie Laurent',
      phone: '+41 79 312 45 88',
      email: 'sophie.laurent@exemple.ch',
      villaName: 'Résidence La Noria',
      sector: 'La Cala de Mijas',
      formula: 'Conciergerie VIP',
      lastVisit: relativeDate(-7),
      nextArrival: relativeDate(4),
      notes: 'Préfère les réservations de tables en terrasse calme avec vue mer.',
    },
  ],
  tasks: [
    {
      id: 'tk-1',
      title: 'Envoyer le compte-rendu photo de la visite au Cortijo El Mirador',
      category: 'Visites villas',
      dueDate: relativeDate(0),
      done: false,
      priority: 'Haute',
    },
    {
      id: 'tk-2',
      title: 'Valider le menu 5 temps avec Dominique pour la Famille De Montmirail',
      category: 'Chef & courses',
      dueDate: relativeDate(1),
      done: false,
      priority: 'Haute',
    },
    {
      id: 'tk-3',
      title: 'Confirmer le chauffeur Classe V à l’aéroport de Malaga (vol LX2114)',
      category: 'Arrivées VIP',
      dueDate: relativeDate(3),
      done: false,
      priority: 'Normale',
    },
    {
      id: 'tk-4',
      title: 'Coordonner le contrôle climatisation avant la saison estivale (Villa Miraflores)',
      category: 'Artisans',
      dueDate: relativeDate(4),
      done: true,
      priority: 'Normale',
    },
  ],
  settings: {
    pin: '7777',
    ownerGreeting: 'Solveig',
    defaultChefMinGuests: 6,
    defaultChefMaxGuests: 15,
    defaultNoticeHours: 48,
    whatsappSignature: 'Solveig’s Prestige Services · Marbella & Mijas',
  },
});

export function loadCrmState(): CrmState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialCrmState();
    const parsed = JSON.parse(raw) as Partial<CrmState>;
    const fallback = createInitialCrmState();
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : fallback.bookings,
      chefEvents: Array.isArray(parsed.chefEvents) ? parsed.chefEvents : fallback.chefEvents,
      clients: Array.isArray(parsed.clients) ? parsed.clients : fallback.clients,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : fallback.tasks,
      settings: { ...fallback.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return createInitialCrmState();
  }
}

export function saveCrmState(state: CrmState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  const target = digits.length >= 8 ? digits : '34623626724';
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
