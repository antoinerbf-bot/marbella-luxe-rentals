import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onOpenMoroccoUniverse: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu, onOpenMoroccoUniverse }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#101b20]/92 backdrop-blur-md shadow-2xl py-3 border-b border-gold-border/20'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-4 sm:py-6'
      }`}
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left Side: Full prestigious brand wordmark on all screen sizes */}
        <div className="flex items-center">
          <a
            href="#hero"
            className="group flex flex-col text-left focus:outline-none"
            aria-label="Solveig's Prestige Services"
          >
            <span className="font-serif text-lg sm:text-2xl font-normal tracking-[0.14em] text-white leading-none group-hover:text-[#f4dfa5] transition-colors">
              SOLVEIG’S
            </span>
            <span className="text-[7.5px] sm:text-[9.5px] font-bold tracking-[0.32em] text-[#edd088] uppercase mt-0.5 group-hover:text-white transition-colors">
              PRESTIGE SERVICES
            </span>
          </a>
        </div>

        {/* Center: Clean 4 Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 text-[12px] font-semibold tracking-[0.2em] uppercase text-white/90">
          <a
            href="#hero"
            className="relative py-1 text-white transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#f1d291]"
          >
            Accueil
          </a>
          <a
            href="#marbella"
            className="hover:text-[#f4dfa5] transition-colors duration-200"
          >
            Marbella & Mijas
          </a>
          <a
            href="#services"
            className="hover:text-[#f4dfa5] transition-colors duration-200"
          >
            Nos Services
          </a>
          <a
            href="#chef"
            className="hover:text-[#f4dfa5] transition-colors duration-200"
          >
            Chef à Domicile
          </a>
          <a
            href="#about"
            className="hover:text-[#f4dfa5] transition-colors duration-200"
          >
            À Propos de Nous
          </a>
        </nav>

        {/* Right Side: Contact Button, Univers Marocain with Camel, Direct Flags & Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
          {/* Distinct Contact Button - desktop only */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#f1d291]/50 bg-black/40 hover:bg-[#f1d291]/15 text-[#f4dfa5] text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 shadow-sm hover:border-[#f1d291] hover:scale-105"
          >
            Contact
          </a>

          {/* Univers Marocain Button with Camel icon 🐪 and no 'MA' */}
          <a
            href="/maroc"
            onClick={event => { if(event.button===0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); onOpenMoroccoUniverse(); } }}
            className="group relative overflow-hidden inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#e5a872]/70 bg-gradient-to-r from-[#873e1c]/85 via-[#a34f24]/80 to-[#732f12]/85 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#fff7e8] shadow-[0_4px_18px_rgba(163,79,36,0.35)] transition-all duration-300 hover:border-[#ffd6aa] hover:scale-[1.02]"
          >
            <span className="text-sm sm:text-base">🐪</span>
            <span className="hidden min-[480px]:inline">Univers Marocain</span>
            <span className="min-[480px]:hidden">Maroc</span>
            <ArrowRight className="w-3 h-3 text-[#f9d7b4] hidden min-[360px]:inline transition-transform duration-300 group-hover:translate-x-0.5" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
          </a>

          {/* Only French content is currently published; do not advertise inactive translations. */}
          <span
            aria-label="Langue du site : français"
            className="inline-flex items-center justify-center min-w-9 h-8 px-2 rounded-full border border-white/20 bg-black/50 text-xs font-semibold tracking-wider text-white/90 backdrop-blur-md"
          >
            FR
          </span>

          {/* Mobile hamburger menu */}
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden flex items-center justify-center w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 rounded-full border border-white/20 bg-black/35 text-white hover:border-[#f1d291] hover:text-[#f1d291] backdrop-blur-md transition-all duration-200"
            aria-label="Ouvrir le menu mobile"
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
