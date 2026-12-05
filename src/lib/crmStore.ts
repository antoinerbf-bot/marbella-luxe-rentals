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

const STORAGE_KEY = 'solveig_prestige_crm_v2';

export const createInitialCrmState = (): CrmState => ({
  bookings: [],
  chefEvents: [],
  clients: [],
  tasks: [],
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
