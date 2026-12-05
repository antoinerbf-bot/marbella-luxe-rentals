import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Edit3,
  Home,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  List,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  BookingStatus,
  ChefCalendarEvent,
  ChefEventFormat,
  CrmBooking,
  CrmPropertyClient,
  CrmState,
  CrmTask,
  ServiceCategory,
  createInitialCrmState,
  formatWhatsAppUrl,
  loadCrmState,
  saveCrmState,
} from '../lib/crmStore';
import './SolveigCrm.css';

type CrmTab = 'dashboard' | 'bookings' | 'chef' | 'clients' | 'tasks' | 'settings';

const SESSION_KEY = 'solveig_crm_unlocked';

const STATUS_COLUMNS: BookingStatus[] = [
  'Nouvelle demande',
  'À confirmer',
  'Confirmée',
  'En cours',
  'Terminée',
];

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Gestion de propriété',
  'Conciergerie 7/7',
  'Gestion locative',
  'Chef à domicile',
];

const CHEF_FORMATS: ChefEventFormat[] = [
  'Dîner gastronomique',
  'Déjeuner méditerranéen',
  'Cocktail & réception',
  'Chef résident',
  'Jour bloqué',
];

const SECTORS = [
  'Marbella · Golden Mile',
  'Marbella · Puerto Banús',
  'Marbella · Sierra Blanca',
  'Mijas Pueblo',
  'La Cala de Mijas',
  'Calahonda & Riviera del Sol',
  'Benahavís',
  'Costa del Sol',
];

const MONTH_NAMES = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];
const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

const pad = (n: number) => String(n).padStart(2, '0');
const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const MONTH_SHORT = [
  'Janv.', 'Fév.', 'Mars', 'Avr.', 'Mai', 'Juin',
  'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.',
];
const formatDateFr = (iso: string) => {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTH_SHORT[m - 1] || m} ${y}`;
};

const formatCurrency = (val: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val || 0);

const chefFormatClass = (format: ChefEventFormat) => {
  switch (format) {
    case 'Dîner gastronomique': return 'is-gastro';
    case 'Déjeuner méditerranéen': return 'is-med';
    case 'Cocktail & réception': return 'is-cocktail';
    case 'Chef résident': return 'is-resident';
    case 'Jour bloqué': return 'is-blocked';
  }
};

export const SolveigCrm: React.FC = () => {
  const [state, setState] = useState<CrmState>(() => loadCrmState());
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  // PIN Lock Screen state
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState<CrmTab>('dashboard');
  const [toast, setToast] = useState<string | null>(null);

  // Bookings state
  const [bookingView, setBookingView] = useState<'kanban' | 'list'>('kanban');
  const [bookingFilterService, setBookingFilterService] = useState<string>('Tous');
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<CrmBooking | null>(null);

  // Chef Calendar state
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(todayIso());
  const [chefModalOpen, setChefModalOpen] = useState(false);
  const [editingChefEvent, setEditingChefEvent] = useState<ChefCalendarEvent | null>(null);

  // Clients state
  const [clientSearch, setClientSearch] = useState('');
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<CrmPropertyClient | null>(null);

  // Tasks state
  const [taskFilter, setTaskFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<CrmTask['category']>('Visites villas');
  const [newTaskPriority, setNewTaskPriority] = useState<CrmTask['priority']>('Normale');

  // Settings state
  const [pinDraft, setPinDraft] = useState(state.settings.pin);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Persist CRM state
  useEffect(() => {
    saveCrmState(state);
  }, [state]);

  // Set page title and noindex meta for private CRM
  useEffect(() => {
    document.title = 'Espace Conciergerie | Solveig’s Prestige Services';
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex, nofollow';
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  // PIN verification
  const handlePinDigit = (digit: string) => {
    if (pinInput.length >= 4) return;
    const next = pinInput + digit;
    setPinInput(next);
    setPinError(false);
    if (next.length === 4) {
      if (next === state.settings.pin) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore
        }
        setUnlocked(true);
        setPinInput('');
      } else {
        setPinError(true);
        window.setTimeout(() => {
          setPinInput('');
          setPinError(false);
        }, 650);
      }
    }
  };

  const handlePinBackspace = () => {
    setPinInput((p) => p.slice(0, -1));
    setPinError(false);
  };

  useEffect(() => {
    if (unlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handlePinDigit(e.key);
      } else if (e.key === 'Backspace') {
        handlePinBackspace();
      } else if (e.key === 'Escape') {
        setPinInput('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unlocked, pinInput, state.settings.pin]);

  const handleLock = () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setUnlocked(false);
    setPinInput('');
  };

  // KPIs
  const kpis = useMemo(() => {
    const activeBookings = state.bookings.filter((b) => b.status !== 'Terminée').length;
    const today = todayIso();
    const upcomingChef = state.chefEvents.filter((e) => e.date >= today && e.format !== 'Jour bloqué').length;
    const totalVolume = state.bookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
    const pendingTasks = state.tasks.filter((t) => !t.done).length;
    return { activeBookings, upcomingChef, totalVolume, pendingTasks };
  }, [state]);

  // Filtered bookings
  const filteredBookings = useMemo(() => {
    return state.bookings.filter((b) => {
      const matchService = bookingFilterService === 'Tous' || b.service === bookingFilterService;
      const q = bookingSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        b.clientName.toLowerCase().includes(q) ||
        b.property.toLowerCase().includes(q) ||
        b.sector.toLowerCase().includes(q) ||
        b.notes.toLowerCase().includes(q);
      return matchService && matchSearch;
    });
  }, [state.bookings, bookingFilterService, bookingSearch]);

  // Calendar grid days
  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(calYear, calMonth, 1);
    const startWeekday = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const cells: { iso: string; day: number; inMonth: boolean }[] = [];

    const prevMonthDays = new Date(calYear, calMonth, 0).getDate();
    for (let i = startWeekday - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const prevDate = new Date(calYear, calMonth - 1, d);
      cells.push({
        iso: `${prevDate.getFullYear()}-${pad(prevDate.getMonth() + 1)}-${pad(d)}`,
        day: d,
        inMonth: false,
      });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        iso: `${calYear}-${pad(calMonth + 1)}-${pad(d)}`,
        day: d,
        inMonth: true,
      });
    }
    while (cells.length % 7 !== 0) {
      const nextDay = cells.length - (startWeekday + daysInMonth) + 1;
      const nextDate = new Date(calYear, calMonth + 1, nextDay);
      cells.push({
        iso: `${nextDate.getFullYear()}-${pad(nextDate.getMonth() + 1)}-${pad(nextDay)}`,
        day: nextDay,
        inMonth: false,
      });
    }
    return cells;
  }, [calYear, calMonth]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, ChefCalendarEvent[]> = {};
    for (const ev of state.chefEvents) {
      if (!map[ev.date]) map[ev.date] = [];
      map[ev.date].push(ev);
    }
    return map;
  }, [state.chefEvents]);

  const selectedDayEvents = eventsByDate[selectedDate] || [];

  const monthChefStats = useMemo(() => {
    const prefix = `${calYear}-${pad(calMonth + 1)}`;
    const list = state.chefEvents.filter((e) => e.date.startsWith(prefix));
    const prestations = list.filter((e) => e.format !== 'Jour bloqué');
    const blocked = list.filter((e) => e.format === 'Jour bloqué');
    const guests = prestations.reduce((s, e) => s + (e.guests || 0), 0);
    return { count: prestations.length, blocked: blocked.length, guests };
  }, [state.chefEvents, calYear, calMonth]);

  // Booking CRUD
  const saveBooking = (booking: CrmBooking) => {
    setState((prev) => {
      const exists = prev.bookings.some((b) => b.id === booking.id);
      return {
        ...prev,
        bookings: exists
          ? prev.bookings.map((b) => (b.id === booking.id ? booking : b))
          : [booking, ...prev.bookings],
      };
    });
    setBookingModalOpen(false);
    setEditingBooking(null);
    notify('Réservation enregistrée.');
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    }));
    notify(`Statut mis à jour : ${status}`);
  };

  const deleteBooking = (id: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== id),
    }));
    notify('Réservation supprimée.');
  };

  // Chef Event CRUD
  const saveChefEvent = (ev: ChefCalendarEvent) => {
    setState((prev) => {
      const exists = prev.chefEvents.some((e) => e.id === ev.id);
      return {
        ...prev,
        chefEvents: exists
          ? prev.chefEvents.map((e) => (e.id === ev.id ? ev : e))
          : [...prev.chefEvents, ev].sort((a, b) => a.date.localeCompare(b.date)),
      };
    });
    setSelectedDate(ev.date);
    setChefModalOpen(false);
    setEditingChefEvent(null);
    notify('Agenda du Chef mis à jour.');
  };

  const quickBlockChefDay = (dateIso: string) => {
    const existingBlocked = state.chefEvents.find((e) => e.date === dateIso && e.format === 'Jour bloqué');
    if (existingBlocked) {
      setState((prev) => ({
        ...prev,
        chefEvents: prev.chefEvents.filter((e) => e.id !== existingBlocked.id),
      }));
      notify('Journée débloquée dans l’agenda du Chef.');
      return;
    }
    const ev: ChefCalendarEvent = {
      id: `ch-${Date.now()}`,
      date: dateIso,
      time: '09:00',
      format: 'Jour bloqué',
      clientName: 'Repos / Indisponible',
      villa: '—',
      sector: 'Costa del Sol',
      guests: 0,
      serviceStaffIncluded: false,
      menuNotes: 'Journée bloquée par Solveig.',
      allergies: '',
      phone: '',
      confirmed: true,
    };
    saveChefEvent(ev);
  };

  const deleteChefEvent = (id: string) => {
    setState((prev) => ({
      ...prev,
      chefEvents: prev.chefEvents.filter((e) => e.id !== id),
    }));
    notify('Date retirée du calendrier du Chef.');
  };

  // Client CRUD
  const saveClient = (client: CrmPropertyClient) => {
    setState((prev) => {
      const exists = prev.clients.some((c) => c.id === client.id);
      return {
        ...prev,
        clients: exists
          ? prev.clients.map((c) => (c.id === client.id ? client : c))
          : [client, ...prev.clients],
      };
    });
    setClientModalOpen(false);
    setEditingClient(null);
    notify('Fiche propriété enregistrée.');
  };

  const markVisitToday = (id: string) => {
    const today = todayIso();
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) => (c.id === id ? { ...c, lastVisit: today } : c)),
    }));
    notify('Visite enregistrée à la date d’aujourd’hui.');
  };

  const deleteClient = (id: string) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.filter((c) => c.id !== id),
    }));
    notify('Fiche client supprimée.');
  };

  // Tasks CRUD
  const addQuickTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task: CrmTask = {
      id: `tk-${Date.now()}`,
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      dueDate: todayIso(),
      done: false,
      priority: newTaskPriority,
    };
    setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }));
    setNewTaskTitle('');
    notify('Tâche ajoutée.');
  };

  const toggleTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  const deleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  // Export / Import JSON
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solveig-crm-sauvegarde-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Sauvegarde JSON téléchargée.');
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as CrmState;
        if (parsed && Array.isArray(parsed.bookings) && Array.isArray(parsed.chefEvents)) {
          setState(parsed);
          setPinDraft(parsed.settings?.pin || '7777');
          notify('Sauvegarde restaurée avec succès.');
        } else {
          notify('Fichier JSON invalide.');
        }
      } catch {
        notify('Impossible de lire ce fichier JSON.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  // =========================================================================
  // LOCK SCREEN (PIN 7777)
  // =========================================================================
  if (!unlocked) {
    return (
      <div className="sv-crm-lock">
        <div className="sv-crm-lock-card">
          <a href="/" className="sv-crm-lock-back">
            <ArrowLeft size={14} /> Retour au site public
          </a>
          <div className="sv-crm-lock-brand">
            <span className="sv-crm-lock-badge"><Lock size={15} /> ESPACE PRIVÉ</span>
            <h1>SOLVEIG’S</h1>
            <small>CONCIERGERIE & AGENDA DU CHEF</small>
          </div>
          <p className="sv-crm-lock-hint">Entrez votre code d’accès à 4 chiffres</p>

          <div className={`sv-crm-pin-dots ${pinError ? 'is-error' : ''}`} aria-label="Code saisi">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={pinInput.length > i ? 'is-filled' : ''} />
            ))}
          </div>
          {pinError && <p className="sv-crm-pin-error">Code incorrect — veuillez réessayer</p>}

          <div className="sv-crm-keypad" role="group" aria-label="Pavé numérique">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button key={digit} type="button" onClick={() => handlePinDigit(digit)}>
                {digit}
              </button>
            ))}
            <button type="button" className="is-muted" onClick={() => setPinInput('')}>
              Effacer
            </button>
            <button type="button" onClick={() => handlePinDigit('0')}>
              0
            </button>
            <button type="button" className="is-muted" onClick={handlePinBackspace} aria-label="Supprimer un chiffre">
              ⌫
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN CRM INTERFACE
  // =========================================================================
  const todayFormatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const completedTasksCount = state.tasks.filter((t) => t.done).length;
  const taskProgress = state.tasks.length ? Math.round((completedTasksCount / state.tasks.length) * 100) : 0;

  return (
    <div className="sv-crm">
      <aside className="sv-crm-sidebar">
        <div className="sv-crm-brand">
          <a href="/" className="sv-crm-logo">
            <span>SOLVEIG’S</span>
            <small>CONCIERGERIE CRM</small>
          </a>
        </div>

        <nav className="sv-crm-nav" aria-label="Navigation CRM">
          <button type="button" className={activeTab === 'dashboard' ? 'is-active' : ''} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={18} />
            <span>Vue d’ensemble</span>
          </button>
          <button type="button" className={activeTab === 'bookings' ? 'is-active' : ''} onClick={() => setActiveTab('bookings')}>
            <CalendarDays size={18} />
            <span>Réservations</span>
            <em>{kpis.activeBookings}</em>
          </button>
          <button type="button" className={activeTab === 'chef' ? 'is-active' : ''} onClick={() => setActiveTab('chef')}>
            <ChefHat size={18} />
            <span>Agenda du Chef</span>
            <em>{kpis.upcomingChef}</em>
          </button>
          <button type="button" className={activeTab === 'clients' ? 'is-active' : ''} onClick={() => setActiveTab('clients')}>
            <Home size={18} />
            <span>Villas & Clients</span>
            <em>{state.clients.length}</em>
          </button>
          <button type="button" className={activeTab === 'tasks' ? 'is-active' : ''} onClick={() => setActiveTab('tasks')}>
            <CheckCircle2 size={18} />
            <span>Tâches 7j/7</span>
            <em>{kpis.pendingTasks}</em>
          </button>
          <button type="button" className={activeTab === 'settings' ? 'is-active' : ''} onClick={() => setActiveTab('settings')}>
            <Settings size={18} />
            <span>Paramètres</span>
          </button>
        </nav>

        <div className="sv-crm-sidebar-foot">
          <a href="/" className="sv-crm-side-link"><ArrowLeft size={15} /> Voir le site public</a>
          <button type="button" className="sv-crm-side-lock" onClick={handleLock}>
            <LogOut size={15} /> Verrouiller
          </button>
        </div>
      </aside>

      <main className="sv-crm-main">
        {/* TOP BAR */}
        <header className="sv-crm-topbar">
          <div>
            <p className="sv-crm-date">{todayFormatted}</p>
            <h2>Bonjour {state.settings.ownerGreeting} <span>· Marbella & Mijas</span></h2>
          </div>
          <div className="sv-crm-quick-actions">
            <button
              type="button"
              className="sv-crm-btn sv-crm-btn--primary"
              onClick={() => {
                setEditingBooking(null);
                setBookingModalOpen(true);
              }}
            >
              <Plus size={16} /> Nouvelle réservation
            </button>
            <button
              type="button"
              className="sv-crm-btn sv-crm-btn--rose"
              onClick={() => {
                setEditingChefEvent(null);
                setActiveTab('chef');
                setChefModalOpen(true);
              }}
            >
              <ChefHat size={16} /> Date Chef
            </button>
          </div>
        </header>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="sv-crm-content">
            <section className="sv-crm-kpis">
              <article className="sv-crm-kpi" onClick={() => setActiveTab('bookings')}>
                <div className="sv-crm-kpi-icon is-teal"><CalendarDays size={20} /></div>
                <div>
                  <span>MISSIONS ACTIVES</span>
                  <strong>{kpis.activeBookings}</strong>
                  <small>Réservations & suivis en cours</small>
                </div>
              </article>
              <article className="sv-crm-kpi" onClick={() => setActiveTab('chef')}>
                <div className="sv-crm-kpi-icon is-rose"><ChefHat size={20} /></div>
                <div>
                  <span>AGENDA DU CHEF</span>
                  <strong>{kpis.upcomingChef}</strong>
                  <small>Tables privées à venir</small>
                </div>
              </article>
              <article className="sv-crm-kpi" onClick={() => setActiveTab('clients')}>
                <div className="sv-crm-kpi-icon is-gold"><KeyRound size={20} /></div>
                <div>
                  <span>PROPRIÉTÉS SUIVIES</span>
                  <strong>{state.clients.length}</strong>
                  <small>Marbella, Mijas & littoral</small>
                </div>
              </article>
              <article className="sv-crm-kpi" onClick={() => setActiveTab('bookings')}>
                <div className="sv-crm-kpi-icon is-deep"><Sparkles size={20} /></div>
                <div>
                  <span>VOLUME ESTIMÉ</span>
                  <strong>{formatCurrency(kpis.totalVolume)}</strong>
                  <small>Prestations enregistrées</small>
                </div>
              </article>
            </section>

            <div className="sv-crm-dash-grid">
              {/* Prochaines dates du Chef */}
              <section className="sv-crm-panel">
                <div className="sv-crm-panel-head">
                  <div>
                    <span className="sv-crm-eyebrow">DOMINIQUE HYBORD</span>
                    <h3>Prochaines dates du Chef</h3>
                  </div>
                  <button type="button" className="sv-crm-link-btn" onClick={() => setActiveTab('chef')}>
                    Ouvrir le calendrier →
                  </button>
                </div>
                <div className="sv-crm-timeline">
                  {state.chefEvents
                    .filter((e) => e.date >= todayIso())
                    .slice(0, 4)
                    .map((ev) => (
                      <div key={ev.id} className="sv-crm-timeline-item">
                        <div className={`sv-crm-dot ${chefFormatClass(ev.format)}`} />
                        <div className="sv-crm-timeline-body">
                          <div className="sv-crm-timeline-top">
                            <strong>{ev.format}</strong>
                            <span>{formatDateFr(ev.date)} · {ev.time}</span>
                          </div>
                          <p>
                            {ev.clientName} {ev.villa !== '—' ? `· ${ev.villa}` : ''}
                            {ev.guests > 0 ? ` (${ev.guests} convives)` : ''}
                          </p>
                          {ev.menuNotes && <small>{ev.menuNotes}</small>}
                        </div>
                      </div>
                    ))}
                  {state.chefEvents.filter((e) => e.date >= todayIso()).length === 0 && (
                    <p className="sv-crm-empty">Aucune date planifiée pour le moment.</p>
                  )}
                </div>
              </section>

              {/* Tâches du jour */}
              <section className="sv-crm-panel">
                <div className="sv-crm-panel-head">
                  <div>
                    <span className="sv-crm-eyebrow">PRÉSENCE LOCALE 7J/7</span>
                    <h3>Checklist prioritaire</h3>
                  </div>
                  <span className="sv-crm-pill">{completedTasksCount}/{state.tasks.length} faites</span>
                </div>
                <div className="sv-crm-progress-bar">
                  <span style={{ width: `${taskProgress}%` }} />
                </div>
                <ul className="sv-crm-checklist">
                  {state.tasks.slice(0, 5).map((task) => (
                    <li key={task.id} className={task.done ? 'is-done' : ''}>
                      <button type="button" onClick={() => toggleTask(task.id)}>
                        <span className="sv-crm-check">{task.done && <Check size={12} />}</span>
                        <div>
                          <strong>{task.title}</strong>
                          <small>{task.category} · {formatDateFr(task.dueDate)}</small>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="sv-crm-link-btn" onClick={() => setActiveTab('tasks')}>
                  Gérer toutes les tâches →
                </button>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: BOOKINGS (KANBAN + LIST) */}
        {activeTab === 'bookings' && (
          <div className="sv-crm-content">
            <div className="sv-crm-toolbar">
              <div className="sv-crm-search">
                <Search size={15} />
                <input
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  placeholder="Rechercher un client, une villa, un secteur…"
                />
              </div>
              <div className="sv-crm-filters">
                {['Tous', ...SERVICE_OPTIONS].map((svc) => (
                  <button
                    key={svc}
                    type="button"
                    className={bookingFilterService === svc ? 'is-active' : ''}
                    onClick={() => setBookingFilterService(svc)}
                  >
                    {svc}
                  </button>
                ))}
              </div>
              <div className="sv-crm-view-toggle">
                <button type="button" className={bookingView === 'kanban' ? 'is-active' : ''} onClick={() => setBookingView('kanban')} aria-label="Vue Kanban">
                  <LayoutGrid size={15} /> Kanban
                </button>
                <button type="button" className={bookingView === 'list' ? 'is-active' : ''} onClick={() => setBookingView('list')} aria-label="Vue Liste">
                  <List size={15} /> Liste
                </button>
              </div>
            </div>

            {bookingView === 'kanban' ? (
              <div className="sv-crm-kanban">
                {STATUS_COLUMNS.map((status) => {
                  const colItems = filteredBookings.filter((b) => b.status === status);
                  return (
                    <div key={status} className="sv-crm-kanban-col">
                      <div className="sv-crm-kanban-head">
                        <h4>{status}</h4>
                        <span>{colItems.length}</span>
                      </div>
                      <div className="sv-crm-kanban-cards">
                        {colItems.map((b) => (
                          <article key={b.id} className="sv-crm-booking-card">
                            <div className="sv-crm-booking-top">
                              <span className="sv-crm-service-tag">{b.service}</span>
                              <strong>{formatCurrency(b.amount)}</strong>
                            </div>
                            <h5>{b.clientName}</h5>
                            <p className="sv-crm-booking-loc"><MapPin size={12} /> {b.property} · {b.sector}</p>
                            <p className="sv-crm-booking-date">
                              <Calendar size={12} /> {formatDateFr(b.dateStart)}
                              {b.dateEnd ? ` → ${formatDateFr(b.dateEnd)}` : ''}
                              {b.guests ? ` · ${b.guests} pers.` : ''}
                            </p>
                            {b.notes && <p className="sv-crm-booking-notes">{b.notes}</p>}
                            <div className="sv-crm-booking-foot">
                              <select
                                aria-label="Changer le statut"
                                value={b.status}
                                onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                              >
                                {STATUS_COLUMNS.map((s) => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                              <div className="sv-crm-card-icons">
                                <a
                                  href={formatWhatsAppUrl(
                                    b.phone,
                                    `Bonjour ${b.clientName}, c’est Solveig au sujet de votre demande (${b.service} — ${b.property}).`
                                  )}
                                  target="_blank"
                                  rel="noreferrer"
                                  title="Écrire sur WhatsApp"
                                >
                                  <MessageCircle size={14} />
                                </a>
                                <button
                                  type="button"
                                  title="Modifier"
                                  onClick={() => {
                                    setEditingBooking(b);
                                    setBookingModalOpen(true);
                                  }}
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button type="button" title="Supprimer" onClick={() => deleteBooking(b.id)}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          </article>
                        ))}
                        {colItems.length === 0 && <div className="sv-crm-kanban-empty">Aucune demande</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="sv-crm-table-wrap">
                <table className="sv-crm-table">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Propriété & Secteur</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Montant</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((b) => (
                      <tr key={b.id}>
                        <td><strong>{b.clientName}</strong><small>{b.phone}</small></td>
                        <td>{b.property}<small>{b.sector}</small></td>
                        <td><span className="sv-crm-service-tag">{b.service}</span></td>
                        <td>{formatDateFr(b.dateStart)}</td>
                        <td><strong>{formatCurrency(b.amount)}</strong></td>
                        <td>
                          <select
                            value={b.status}
                            onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                          >
                            {STATUS_COLUMNS.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td>
                          <div className="sv-crm-card-icons">
                            <a
                              href={formatWhatsAppUrl(b.phone, `Bonjour ${b.clientName}, c’est Solveig concernant ${b.property}.`)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle size={14} />
                            </a>
                            <button type="button" onClick={() => { setEditingBooking(b); setBookingModalOpen(true); }}>
                              <Edit3 size={14} />
                            </button>
                            <button type="button" onClick={() => deleteBooking(b.id)}>
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CHEF CALENDAR */}
        {activeTab === 'chef' && (
          <div className="sv-crm-content">
            <div className="sv-crm-chef-banner">
              <img src="/chef-dominique-cepes.jpg" alt="Chef Dominique Hybord" />
              <div>
                <span className="sv-crm-eyebrow">CALENDRIER PRIVÉ DU CHEF</span>
                <h3>Agenda de Dominique Hybord</h3>
                <p>Cliquez sur n’importe quel jour pour planifier un dîner, noter les allergies et menus, ou bloquer un jour de repos.</p>
              </div>
              <div className="sv-crm-chef-stats">
                <div><strong>{monthChefStats.count}</strong><span>Prestations ce mois</span></div>
                <div><strong>{monthChefStats.guests}</strong><span>Convives prévus</span></div>
                <div><strong>{monthChefStats.blocked}</strong><span>Jours bloqués</span></div>
              </div>
            </div>

            <div className="sv-crm-cal-layout">
              <section className="sv-crm-calendar-card">
                <div className="sv-crm-cal-header">
                  <div className="sv-crm-cal-nav">
                    <button
                      type="button"
                      onClick={() => {
                        if (calMonth === 0) {
                          setCalMonth(11);
                          setCalYear((y) => y - 1);
                        } else {
                          setCalMonth((m) => m - 1);
                        }
                      }}
                      aria-label="Mois précédent"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <h4>{MONTH_NAMES[calMonth]} {calYear}</h4>
                    <button
                      type="button"
                      onClick={() => {
                        if (calMonth === 11) {
                          setCalMonth(0);
                          setCalYear((y) => y + 1);
                        } else {
                          setCalMonth((m) => m + 1);
                        }
                      }}
                      aria-label="Mois suivant"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="sv-crm-btn sv-crm-btn--ghost"
                    onClick={() => {
                      const d = new Date();
                      setCalYear(d.getFullYear());
                      setCalMonth(d.getMonth());
                      setSelectedDate(todayIso());
                    }}
                  >
                    Aujourd’hui
                  </button>
                </div>

                <div className="sv-crm-cal-legend">
                  {CHEF_FORMATS.map((fmt) => (
                    <span key={fmt}><i className={chefFormatClass(fmt)} /> {fmt}</span>
                  ))}
                </div>

                <div className="sv-crm-cal-weekdays">
                  {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
                </div>

                <div className="sv-crm-cal-grid">
                  {calendarDays.map((cell) => {
                    const dayEvs = eventsByDate[cell.iso] || [];
                    const isToday = cell.iso === todayIso();
                    const isSelected = cell.iso === selectedDate;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        className={`sv-crm-cal-cell ${cell.inMonth ? '' : 'is-out'} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => setSelectedDate(cell.iso)}
                      >
                        <span className="sv-crm-cal-num">{cell.day}</span>
                        <div className="sv-crm-cal-pills">
                          {dayEvs.map((ev) => (
                            <span key={ev.id} className={`sv-crm-cal-pill ${chefFormatClass(ev.format)}`}>
                              {ev.format === 'Jour bloqué' ? 'Bloqué' : `${ev.time} ${ev.clientName.split(' ')[0]}`}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Selected Day Side Panel */}
              <aside className="sv-crm-day-panel">
                <div className="sv-crm-day-head">
                  <span className="sv-crm-eyebrow">JOURNÉE SÉLECTIONNÉE</span>
                  <h4>{formatDateFr(selectedDate)}</h4>
                </div>
                <div className="sv-crm-day-actions">
                  <button
                    type="button"
                    className="sv-crm-btn sv-crm-btn--primary"
                    onClick={() => {
                      setEditingChefEvent(null);
                      setChefModalOpen(true);
                    }}
                  >
                    <Plus size={15} /> Planifier une table
                  </button>
                  <button
                    type="button"
                    className="sv-crm-btn sv-crm-btn--ghost"
                    onClick={() => quickBlockChefDay(selectedDate)}
                  >
                    {selectedDayEvents.some((e) => e.format === 'Jour bloqué') ? 'Débloquer le jour' : 'Bloquer le jour'}
                  </button>
                </div>

                <div className="sv-crm-day-list">
                  {selectedDayEvents.map((ev) => (
                    <article key={ev.id} className="sv-crm-chef-card">
                      <div className="sv-crm-chef-card-top">
                        <span className={`sv-crm-cal-pill ${chefFormatClass(ev.format)}`}>{ev.format}</span>
                        <span className="sv-crm-chef-time"><Clock size={12} /> {ev.time}</span>
                      </div>
                      <h5>{ev.clientName}</h5>
                      {ev.format !== 'Jour bloqué' && (
                        <>
                          <p className="sv-crm-booking-loc"><MapPin size={12} /> {ev.villa} · {ev.sector}</p>
                          <p className="sv-crm-booking-date">
                            <Users size={12} /> {ev.guests} convives · {ev.serviceStaffIncluded ? 'Service inclus' : 'Chef seul'}
                          </p>
                          {ev.allergies && <p className="sv-crm-allergy">Allergies : {ev.allergies}</p>}
                        </>
                      )}
                      {ev.menuNotes && <p className="sv-crm-booking-notes">{ev.menuNotes}</p>}
                      <div className="sv-crm-booking-foot">
                        <span className={`sv-crm-badge ${ev.confirmed ? 'is-ok' : 'is-wait'}`}>
                          {ev.confirmed ? 'Confirmé' : 'Option à confirmer'}
                        </span>
                        <div className="sv-crm-card-icons">
                          {ev.phone && (
                            <a
                              href={formatWhatsAppUrl(
                                ev.phone,
                                `Bonjour ${ev.clientName}, c’est Solveig pour confirmer la table privée du Chef Dominique le ${formatDateFr(ev.date)} à ${ev.time}.`
                              )}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle size={14} />
                            </a>
                          )}
                          <button type="button" onClick={() => { setEditingChefEvent(ev); setChefModalOpen(true); }}>
                            <Edit3 size={14} />
                          </button>
                          <button type="button" onClick={() => deleteChefEvent(ev.id)}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                  {selectedDayEvents.length === 0 && (
                    <div className="sv-crm-day-empty">
                      <Sparkles size={22} />
                      <p>Dominique est <strong>disponible</strong> cette journée.</p>
                      <small>Cliquez sur « Planifier une table » pour réserver cette date.</small>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* TAB 4: CLIENTS & VILLAS */}
        {activeTab === 'clients' && (
          <div className="sv-crm-content">
            <div className="sv-crm-toolbar">
              <div className="sv-crm-search">
                <Search size={15} />
                <input
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="Rechercher un propriétaire, une villa, un quartier…"
                />
              </div>
              <button
                type="button"
                className="sv-crm-btn sv-crm-btn--primary"
                onClick={() => {
                  setEditingClient(null);
                  setClientModalOpen(true);
                }}
              >
                <Plus size={15} /> Ajouter une propriété
              </button>
            </div>

            <div className="sv-crm-clients-grid">
              {state.clients
                .filter((c) => {
                  const q = clientSearch.trim().toLowerCase();
                  return (
                    !q ||
                    c.ownerName.toLowerCase().includes(q) ||
                    c.villaName.toLowerCase().includes(q) ||
                    c.sector.toLowerCase().includes(q)
                  );
                })
                .map((client) => (
                  <article key={client.id} className="sv-crm-client-card">
                    <div className="sv-crm-client-top">
                      <span className="sv-crm-service-tag">{client.formula}</span>
                      <div className="sv-crm-card-icons">
                        <button type="button" onClick={() => { setEditingClient(client); setClientModalOpen(true); }}>
                          <Edit3 size={14} />
                        </button>
                        <button type="button" onClick={() => deleteClient(client.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <h4>{client.villaName}</h4>
                    <p className="sv-crm-client-owner">{client.ownerName}</p>
                    <p className="sv-crm-booking-loc"><MapPin size={12} /> {client.sector}</p>
                    <div className="sv-crm-client-dates">
                      <div><span>Dernière visite</span><strong>{formatDateFr(client.lastVisit)}</strong></div>
                      <div><span>Prochaine arrivée</span><strong>{client.nextArrival ? formatDateFr(client.nextArrival) : 'À définir'}</strong></div>
                    </div>
                    {client.notes && <p className="sv-crm-booking-notes">{client.notes}</p>}
                    <div className="sv-crm-client-actions">
                      <button type="button" className="sv-crm-btn sv-crm-btn--ghost" onClick={() => markVisitToday(client.id)}>
                        <Check size={14} /> Visite faite aujourd’hui
                      </button>
                      <a
                        className="sv-crm-btn sv-crm-btn--wa"
                        href={formatWhatsAppUrl(
                          client.phone,
                          `Bonjour ${client.ownerName}, tout est parfait à ${client.villaName} suite à ma visite du jour. — Solveig`
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        )}

        {/* TAB 5: TASKS */}
        {activeTab === 'tasks' && (
          <div className="sv-crm-content">
            <form className="sv-crm-task-form" onSubmit={addQuickTask}>
              <input
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Ajouter une tâche d’intendance, une course Chef, une arrivée VIP…"
              />
              <select value={newTaskCategory} onChange={(e) => setNewTaskCategory(e.target.value as CrmTask['category'])}>
                <option value="Visites villas">Visites villas</option>
                <option value="Arrivées VIP">Arrivées VIP</option>
                <option value="Chef & courses">Chef & courses</option>
                <option value="Artisans">Artisans</option>
              </select>
              <select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value as CrmTask['priority'])}>
                <option value="Normale">Priorité normale</option>
                <option value="Haute">Priorité haute</option>
              </select>
              <button type="submit" className="sv-crm-btn sv-crm-btn--primary">
                <Plus size={15} /> Ajouter
              </button>
            </form>

            <div className="sv-crm-filters" style={{ marginBottom: 18 }}>
              <button type="button" className={taskFilter === 'all' ? 'is-active' : ''} onClick={() => setTaskFilter('all')}>
                Toutes ({state.tasks.length})
              </button>
              <button type="button" className={taskFilter === 'todo' ? 'is-active' : ''} onClick={() => setTaskFilter('todo')}>
                À faire ({state.tasks.filter((t) => !t.done).length})
              </button>
              <button type="button" className={taskFilter === 'done' ? 'is-active' : ''} onClick={() => setTaskFilter('done')}>
                Terminées ({completedTasksCount})
              </button>
            </div>

            <div className="sv-crm-panel">
              <ul className="sv-crm-checklist is-full">
                {state.tasks
                  .filter((t) => (taskFilter === 'all' ? true : taskFilter === 'todo' ? !t.done : t.done))
                  .map((task) => (
                    <li key={task.id} className={task.done ? 'is-done' : ''}>
                      <button type="button" onClick={() => toggleTask(task.id)}>
                        <span className="sv-crm-check">{task.done && <Check size={12} />}</span>
                        <div>
                          <strong>{task.title}</strong>
                          <small>
                            {task.category} · {formatDateFr(task.dueDate)}
                            {task.priority === 'Haute' ? ' · Prioritaire' : ''}
                          </small>
                        </div>
                      </button>
                      <button type="button" className="sv-crm-task-del" onClick={() => deleteTask(task.id)} aria-label="Supprimer">
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="sv-crm-content">
            <div className="sv-crm-settings-grid">
              <section className="sv-crm-panel">
                <span className="sv-crm-eyebrow">ACCÈS & PERSONNALISATION</span>
                <h3>Paramètres de la conciergerie</h3>
                <div className="sv-crm-form-grid">
                  <label>
                    Prénom affiché sur l’accueil
                    <input
                      value={state.settings.ownerGreeting}
                      onChange={(e) => setState((prev) => ({ ...prev, settings: { ...prev.settings, ownerGreeting: e.target.value } }))}
                    />
                  </label>
                  <label>
                    Code PIN d’accès (4 chiffres)
                    <div className="sv-crm-inline-input">
                      <input
                        maxLength={4}
                        value={pinDraft}
                        onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      />
                      <button
                        type="button"
                        className="sv-crm-btn sv-crm-btn--primary"
                        onClick={() => {
                          if (pinDraft.length !== 4) {
                            notify('Le code PIN doit contenir exactement 4 chiffres.');
                            return;
                          }
                          setState((prev) => ({ ...prev, settings: { ...prev.settings, pin: pinDraft } }));
                          notify(`Nouveau code PIN enregistré (${pinDraft}).`);
                        }}
                      >
                        Mettre à jour
                      </button>
                    </div>
                  </label>
                  <label>
                    Convives Chef (minimum)
                    <input
                      type="number"
                      value={state.settings.defaultChefMinGuests}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, defaultChefMinGuests: Number(e.target.value) || 6 },
                        }))
                      }
                    />
                  </label>
                  <label>
                    Convives Chef (maximum)
                    <input
                      type="number"
                      value={state.settings.defaultChefMaxGuests}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, defaultChefMaxGuests: Number(e.target.value) || 15 },
                        }))
                      }
                    />
                  </label>
                </div>
              </section>

              <section className="sv-crm-panel">
                <span className="sv-crm-eyebrow">SAUVEGARDE & DONNÉES</span>
                <h3>Exporter ou restaurer votre CRM</h3>
                <p className="sv-crm-settings-desc">
                  Vos données sont enregistrées automatiquement sur cet appareil. Téléchargez une copie JSON quand vous souhaitez les transférer sur un autre ordinateur ou tablette.
                </p>
                <div className="sv-crm-settings-actions">
                  <button type="button" className="sv-crm-btn sv-crm-btn--primary" onClick={handleExportJson}>
                    <Download size={15} /> Télécharger une sauvegarde (.json)
                  </button>
                  <button type="button" className="sv-crm-btn sv-crm-btn--ghost" onClick={() => fileInputRef.current?.click()}>
                    <Upload size={15} /> Importer une sauvegarde (.json)
                  </button>
                  <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={handleImportJson} />
                  <button
                    type="button"
                    className="sv-crm-btn sv-crm-btn--danger"
                    onClick={() => {
                      if (window.confirm('Effacer toutes les données du CRM et repartir à zéro ?')) {
                        const fresh = createInitialCrmState();
                        setState(fresh);
                        setPinDraft(fresh.settings.pin);
                        notify('CRM remis à zéro.');
                      }
                    }}
                  >
                    <RotateCcw size={15} /> Tout remettre à zéro
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <BookingModal
          initial={editingBooking}
          onClose={() => { setBookingModalOpen(false); setEditingBooking(null); }}
          onSave={saveBooking}
        />
      )}

      {/* CHEF EVENT MODAL */}
      {chefModalOpen && (
        <ChefEventModal
          defaultDate={selectedDate}
          initial={editingChefEvent}
          onClose={() => { setChefModalOpen(false); setEditingChefEvent(null); }}
          onSave={saveChefEvent}
        />
      )}

      {/* CLIENT MODAL */}
      {clientModalOpen && (
        <ClientModal
          initial={editingClient}
          onClose={() => { setClientModalOpen(false); setEditingClient(null); }}
          onSave={saveClient}
        />
      )}

      {toast && <div className="sv-crm-toast" role="status">{toast}</div>}
    </div>
  );
};

/* ============================================================================
 * MODALS
 * ============================================================================ */

const BookingModal: React.FC<{
  initial: CrmBooking | null;
  onClose: () => void;
  onSave: (booking: CrmBooking) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<CrmBooking>(
    initial || {
      id: `bk-${Date.now()}`,
      clientName: '',
      phone: '+33 ',
      property: '',
      sector: SECTORS[0],
      service: 'Conciergerie 7/7',
      dateStart: todayIso(),
      dateEnd: '',
      guests: 6,
      amount: 0,
      status: 'Nouvelle demande',
      notes: '',
    }
  );

  return (
    <div className="sv-crm-modal-backdrop" onClick={onClose}>
      <div className="sv-crm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sv-crm-modal-head">
          <h3>{initial ? 'Modifier la réservation' : 'Nouvelle réservation'}</h3>
          <button type="button" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
          }}
          className="sv-crm-form-grid"
        >
          <label>
            Client / Famille
            <input required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} placeholder="Ex. Famille De Montmirail" />
          </label>
          <label>
            Téléphone / WhatsApp
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+33 6 …" />
          </label>
          <label>
            Villa / Résidence
            <input required value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })} placeholder="Ex. Villa Los Naranjos" />
          </label>
          <label>
            Secteur
            <select value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })}>
              {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>
            Service
            <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value as ServiceCategory })}>
              {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>
            Statut
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as BookingStatus })}>
              {STATUS_COLUMNS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>
            Date de début
            <input type="date" required value={form.dateStart} onChange={(e) => setForm({ ...form, dateStart: e.target.value })} />
          </label>
          <label>
            Date de fin (optionnel)
            <input type="date" value={form.dateEnd || ''} onChange={(e) => setForm({ ...form, dateEnd: e.target.value })} />
          </label>
          <label>
            Convives
            <input type="number" min={1} value={form.guests || 1} onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })} />
          </label>
          <label>
            Montant estimé (€)
            <input type="number" min={0} value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
          </label>
          <label className="is-full">
            Notes & préférences
            <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Horaires, transferts, demandes spéciales…" />
          </label>
          <div className="sv-crm-modal-foot is-full">
            <button type="button" className="sv-crm-btn sv-crm-btn--ghost" onClick={onClose}>Annuler</button>
            <button type="submit" className="sv-crm-btn sv-crm-btn--primary">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ChefEventModal: React.FC<{
  defaultDate: string;
  initial: ChefCalendarEvent | null;
  onClose: () => void;
  onSave: (ev: ChefCalendarEvent) => void;
}> = ({ defaultDate, initial, onClose, onSave }) => {
  const [form, setForm] = useState<ChefCalendarEvent>(
    initial || {
      id: `ch-${Date.now()}`,
      date: defaultDate,
      time: '20:00',
      format: 'Dîner gastronomique',
      clientName: '',
      villa: '',
      sector: SECTORS[0],
      guests: 8,
      serviceStaffIncluded: true,
      menuNotes: '',
      allergies: '',
      phone: '+33 ',
      confirmed: true,
    }
  );

  return (
    <div className="sv-crm-modal-backdrop" onClick={onClose}>
      <div className="sv-crm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sv-crm-modal-head">
          <h3>{initial ? 'Modifier la date du Chef' : 'Nouvelle date — Chef Dominique'}</h3>
          <button type="button" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
          }}
          className="sv-crm-form-grid"
        >
          <label>
            Date
            <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </label>
          <label>
            Heure
            <input type="time" required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </label>
          <label>
            Format de table
            <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value as ChefEventFormat })}>
              {CHEF_FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
          <label>
            Client / Hôte
            <input required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} placeholder="Ex. Famille De Montmirail" />
          </label>
          <label>
            Villa
            <input value={form.villa} onChange={(e) => setForm({ ...form, villa: e.target.value })} placeholder="Nom de la villa" />
          </label>
          <label>
            Secteur
            <select value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })}>
              {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>
            Nombre de convives
            <input type="number" min={0} value={form.guests} onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })} />
          </label>
          <label>
            Téléphone client
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+33 6 …" />
          </label>
          <label className="is-full">
            Menu & inspirations
            <textarea rows={2} value={form.menuNotes} onChange={(e) => setForm({ ...form, menuNotes: e.target.value })} placeholder="Ex. Poissons de la criée, menu 5 temps…" />
          </label>
          <label className="is-full">
            Allergies & restrictions alimentaires
            <input value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="Ex. 1 sans gluten, pas de crustacés…" />
          </label>
          <label className="sv-crm-checkbox">
            <input type="checkbox" checked={form.serviceStaffIncluded} onChange={(e) => setForm({ ...form, serviceStaffIncluded: e.target.checked })} />
            <span>Personne dédiée au service incluse</span>
          </label>
          <label className="sv-crm-checkbox">
            <input type="checkbox" checked={form.confirmed} onChange={(e) => setForm({ ...form, confirmed: e.target.checked })} />
            <span>Prestation confirmée</span>
          </label>
          <div className="sv-crm-modal-foot is-full">
            <button type="button" className="sv-crm-btn sv-crm-btn--ghost" onClick={onClose}>Annuler</button>
            <button type="submit" className="sv-crm-btn sv-crm-btn--primary">Enregistrer dans l’agenda</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ClientModal: React.FC<{
  initial: CrmPropertyClient | null;
  onClose: () => void;
  onSave: (client: CrmPropertyClient) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<CrmPropertyClient>(
    initial || {
      id: `cl-${Date.now()}`,
      ownerName: '',
      phone: '+33 ',
      email: '',
      villaName: '',
      sector: SECTORS[0],
      formula: 'Intendance 365j',
      lastVisit: todayIso(),
      nextArrival: '',
      notes: '',
    }
  );

  return (
    <div className="sv-crm-modal-backdrop" onClick={onClose}>
      <div className="sv-crm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="sv-crm-modal-head">
          <h3>{initial ? 'Modifier la propriété' : 'Nouvelle propriété / client'}</h3>
          <button type="button" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
          }}
          className="sv-crm-form-grid"
        >
          <label>
            Nom de la villa
            <input required value={form.villaName} onChange={(e) => setForm({ ...form, villaName: e.target.value })} placeholder="Ex. Cortijo El Mirador" />
          </label>
          <label>
            Propriétaire(s)
            <input required value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} placeholder="Prénom & Nom" />
          </label>
          <label>
            Téléphone / WhatsApp
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label>
            Secteur
            <select value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })}>
              {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>
            Formule
            <select value={form.formula} onChange={(e) => setForm({ ...form, formula: e.target.value as CrmPropertyClient['formula'] })}>
              <option value="Intendance 365j">Intendance 365j</option>
              <option value="Location Option 1">Location Option 1</option>
              <option value="Location Option 2">Location Option 2</option>
              <option value="Conciergerie VIP">Conciergerie VIP</option>
            </select>
          </label>
          <label>
            Dernière visite
            <input type="date" value={form.lastVisit} onChange={(e) => setForm({ ...form, lastVisit: e.target.value })} />
          </label>
          <label>
            Prochaine arrivée
            <input type="date" value={form.nextArrival || ''} onChange={(e) => setForm({ ...form, nextArrival: e.target.value })} />
          </label>
          <label className="is-full">
            Notes & préférences maison
            <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Artisans attitrés, fleurs préférées, accès, linge…" />
          </label>
          <div className="sv-crm-modal-foot is-full">
            <button type="button" className="sv-crm-btn sv-crm-btn--ghost" onClick={onClose}>Annuler</button>
            <button type="submit" className="sv-crm-btn sv-crm-btn--primary">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SolveigCrm;
