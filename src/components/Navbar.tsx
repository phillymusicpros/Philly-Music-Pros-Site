import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activePage: 'home' | 'roster';
  onNavigatePage: (page: 'home' | 'roster', sectionId?: string) => void;
  shortlistCount: number;
}

export function Navbar({ activePage, onNavigatePage, shortlistCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionLink = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigatePage('home', sectionId);
  };

  const handleRosterClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigatePage('roster');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#070606]/95 backdrop-blur-md border-b border-[#C87D32]/20">
      {/* Formal Top Season Announcement */}
      <div className="bg-[#110B09] border-b border-[#C87D32]/25 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
          <span className="hidden sm:inline-block h-px w-10 bg-gradient-to-r from-transparent to-[#C87D32]/65" aria-hidden="true" />
          <p className="font-display text-sm sm:text-base tracking-[0.06em] text-[#FAF8F5] font-medium">
            <span className="text-[#E29B4B]">Now accepting bookings for 2027</span>
            <span className="mx-2.5 text-[#C87D32]/60" aria-hidden="true">·</span>
            <a
              href="#booking"
              onClick={(e) => handleSectionLink(e, 'booking')}
              className="text-xs sm:text-sm font-sans tracking-[0.12em] uppercase text-[#FAF8F5] hover:text-[#E29B4B] underline underline-offset-4 decoration-[#C87D32]/60 transition-colors"
            >
              Reserve Your Date
            </a>
          </p>
          <span className="hidden sm:inline-block h-px w-10 bg-gradient-to-l from-transparent to-[#C87D32]/65" aria-hidden="true" />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-2 flex items-center justify-between gap-3 lg:gap-5">
        {/* Zone 1: Upper-left Larger Official Logo above Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleSectionLink(e, 'top')}
          className="inline-flex flex-col items-center text-center gap-0.5 text-[#FAF8F5] hover:text-[#E29B4B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded py-0.5"
        >
          <span className="h-[72px] w-[144px] xl:h-[78px] xl:w-[154px] overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/assets/aistudio/Philly_Music_Pros_logo_black_background_742652a4.png"
              alt="Philly Music Pros LLC official logo"
              className="w-full h-full object-contain scale-[1.48] mix-blend-lighten"
            />
          </span>
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.04em] leading-none">
            Philly Music Pros
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links (5+ font sizes larger, fitted cleanly across top) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center md:gap-3.5 lg:gap-5 xl:gap-6 2xl:gap-8 text-[18px] lg:text-[22px] xl:text-[26px] 2xl:text-[28px] leading-tight font-medium text-[#B8ACA2]"
        >
          <a
            href="#ensembles"
            onClick={(e) => handleSectionLink(e, 'ensembles')}
            className="hover:text-[#FAF8F5] transition-colors py-1 border-b border-transparent hover:border-[#C87D32]/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          >
            Ensembles
          </a>
          <a
            href="#repertoire"
            onClick={(e) => handleSectionLink(e, 'repertoire')}
            className="hover:text-[#FAF8F5] transition-colors py-1 border-b border-transparent hover:border-[#C87D32]/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          >
            {shortlistCount > 0 ? `Repertoire (${shortlistCount})` : 'Repertoire'}
          </a>
          <a
            href="#roster"
            onClick={handleRosterClick}
            className={`transition-colors py-1 border-b whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded ${
              activePage === 'roster'
                ? 'text-[#E29B4B] border-[#E29B4B]'
                : 'border-transparent hover:text-[#FAF8F5] hover:border-[#C87D32]/60'
            }`}
          >
            Our Roster
          </a>
          <a
            href="#events"
            onClick={(e) => handleSectionLink(e, 'events')}
            className="hover:text-[#FAF8F5] transition-colors py-1 border-b border-transparent hover:border-[#C87D32]/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          >
            Occasions
          </a>
          <a
            href="#faq"
            onClick={(e) => handleSectionLink(e, 'faq')}
            className="hover:text-[#FAF8F5] transition-colors py-1 border-b border-transparent hover:border-[#C87D32]/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            onClick={(e) => handleSectionLink(e, 'booking')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070606]"
          >
            Book Musicians
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF8F5] hover:text-[#E29B4B] rounded-md border border-[#C87D32]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0D0A09] border-t border-[#C87D32]/20 px-6 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            <a
              href="#ensembles"
              onClick={(e) => handleSectionLink(e, 'ensembles')}
              className="py-2.5 text-xl font-medium text-[#FAF8F5] hover:text-[#E29B4B] border-b border-[#C87D32]/10"
            >
              Ensembles
            </a>
            <a
              href="#repertoire"
              onClick={(e) => handleSectionLink(e, 'repertoire')}
              className="py-2.5 text-xl font-medium text-[#FAF8F5] hover:text-[#E29B4B] border-b border-[#C87D32]/10"
            >
              {shortlistCount > 0 ? `Repertoire (${shortlistCount})` : 'Repertoire'}
            </a>
            <a
              href="#roster"
              onClick={handleRosterClick}
              className={`py-2.5 text-xl font-medium border-b border-[#C87D32]/10 ${
                activePage === 'roster' ? 'text-[#E29B4B]' : 'text-[#FAF8F5] hover:text-[#E29B4B]'
              }`}
            >
              Our Roster
            </a>
            <a
              href="#events"
              onClick={(e) => handleSectionLink(e, 'events')}
              className="py-2.5 text-xl font-medium text-[#FAF8F5] hover:text-[#E29B4B] border-b border-[#C87D32]/10"
            >
              Occasions
            </a>
            <a
              href="#faq"
              onClick={(e) => handleSectionLink(e, 'faq')}
              className="py-2.5 text-xl font-medium text-[#FAF8F5] hover:text-[#E29B4B] border-b border-[#C87D32]/10"
            >
              FAQ
            </a>
            <a
              href="#booking"
              onClick={(e) => handleSectionLink(e, 'booking')}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
            >
              Book Musicians
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
