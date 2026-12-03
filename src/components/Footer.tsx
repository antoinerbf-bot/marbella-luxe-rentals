import React from 'react';
import { MessageCircle, Phone, Mail, Globe, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenMorocco?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMorocco }) => {
  return (
    <footer className="relative bg-[#e9ddcc] text-[#665344] border-t border-[#d6c3ad] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(214,174,92,0.15),transparent_40%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          {/* Col 1: Brand Info */}
          <div>
            <div className="flex flex-col items-start">
              <span className="font-serif text-3xl sm:text-4xl text-[#49382d] font-semibold tracking-wider">
                Solveig’s
              </span>
              <span className="text-[8px] font-bold tracking-[0.35em] text-[#a9684c] uppercase mt-1">
                PRESTIGE SERVICES
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#756253] max-w-md">
              Gestion de propriété, conciergerie privée et location saisonnière haut de gamme pour les propriétaires exigeants qui recherchent une présence locale de confiance sur la Costa del Sol.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://wa.me/34623626724"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#cbb69e] bg-white/55 hover:bg-white px-3.5 py-2 text-xs text-[#684b39] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+34623626724"
                className="inline-flex items-center gap-2 rounded-full border border-[#cbb69e] bg-white/55 hover:bg-white px-3.5 py-2 text-xs text-[#684b39] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#a9684c]" />
                <span>+34 623 626 724</span>
              </a>

              <a
                href="mailto:solveighybord@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#cbb69e] bg-white/55 hover:bg-white px-3.5 py-2 text-xs text-[#684b39] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#a9684c]" />
                <span>solveighybord@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-3 text-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9684c] mb-4">
              Prestations
            </p>
            <a href="#services" className="block text-[#756253] hover:text-[#49382d] transition-colors">
              Gestion de propriété
            </a>
            <a href="#services" className="block text-[#756253] hover:text-[#49382d] transition-colors">
              Conciergerie privée 7/7
            </a>
            <a href="#services" className="block text-[#756253] hover:text-[#49382d] transition-colors">
              Location saisonnière VIP
            </a>
            <a href="#chef" className="block text-[#756253] hover:text-[#49382d] transition-colors">
              Chef à domicile d’exception
            </a>
            {onOpenMorocco && (
              <button
                onClick={onOpenMorocco}
                className="block text-[#a9684c] hover:text-[#78452f] transition-colors font-semibold flex items-center gap-1.5"
              >
                <span>Univers Marocain</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#a9684c]/10 text-[#8f5038] border border-[#c99575]/40 font-medium">Fin 2027</span>
                <span className="text-xs">🐪 →</span>
              </button>
            )}
            <a href="#services" className="block text-[#756253] hover:text-[#49382d] transition-colors">
              Housekeeping & Intendance
            </a>
          </div>

          {/* Col 3: Zones d'intervention */}
          <div className="space-y-3 text-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9684c] mb-4">
              Zones d'intervention
            </p>
            <p className="text-xs text-[#756253] leading-relaxed">
              Marbella · Puerto Banús · Golden Mile · Nueva Andalucía · Benahavís · Mijas Pueblo · La Cala · Calahonda · Riviera del Sol
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#a9684c]">
              <Globe className="w-4 h-4" />
              <span>Service multilingue : FR · EN · ES · AR</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-14 pt-6 border-t border-[#d4c1ab] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#967f69] tracking-wider">
          <span>© 2026 Solveig’s Prestige Services. Tous droits réservés.</span>
          <span className="mt-2 sm:mt-0">Marbella · Mijas · Costa del Sol</span>
        </div>
      </div>
    </footer>
  );
};
