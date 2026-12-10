import React, { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, Mail, MapPin, X } from 'lucide-react';
import { FAQS } from '../data/musicData';
import { ViolinScrollAccent } from './ViolinMotifs';

interface FaqAndFooterProps {
  onNavigatePage: (page: 'home' | 'roster', sectionId?: string) => void;
}

export function FaqAndFooter({ onNavigatePage }: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [showFounderModal, setShowFounderModal] = useState(false);

  useEffect(() => {
    if (!showFounderModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowFounderModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showFounderModal]);

  const handleLink = (e: React.MouseEvent, page: 'home' | 'roster', sectionId?: string) => {
    e.preventDefault();
    onNavigatePage(page, sectionId);
  };

  return (
    <>
      <section id="faq" className="py-20 bg-[#070606] border-b border-[#C87D32]/20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
              06. Performance &amp; Venue Logistics
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#C87D32]/20 border-y border-[#C87D32]/20">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#FAF8F5]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E29B4B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-[#B8ACA2] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-[#050404] py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#C87D32]/20">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-3">
                <ViolinScrollAccent className="text-[#E29B4B]" />
                <span className="font-display text-2xl font-semibold text-[#FAF8F5]">Philly Music Pros</span>
              </div>
              <p className="text-sm text-[#B8ACA2] leading-relaxed max-w-md mb-4">
                Momentous Music. For Life’s Defining Moments. Classically-trained string ensembles, brass quintets,
                ceremonial trumpeters, and classical vocalists serving Philadelphia, Central Jersey, and the Greater
                Delaware Valley.
              </p>
              <div className="space-y-1.5 text-sm">
                <a
                  href="mailto:info@phillymusicpros.org"
                  target="_top"
                  className="inline-flex items-center gap-2 text-[#E29B4B] hover:text-[#FAF8F5] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  info@phillymusicpros.org
                </a>
                <p className="flex items-center gap-2 text-[#B8ACA2]">
                  <MapPin className="w-4 h-4 text-[#C87D32]" aria-hidden="true" />
                  Center City Philadelphia · Princeton · Greater Delaware Valley
                </p>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-medium mb-3">Navigation</p>
              <ul className="space-y-2 text-sm text-[#B8ACA2]">
                <li>
                  <a
                    href="#ensembles"
                    onClick={(e) => handleLink(e, 'home', 'ensembles')}
                    className="hover:text-[#FAF8F5] transition-colors"
                  >
                    Strings, Brass &amp; Voice
                  </a>
                </li>
                <li>
                  <a
                    href="#repertoire"
                    onClick={(e) => handleLink(e, 'home', 'repertoire')}
                    className="hover:text-[#FAF8F5] transition-colors"
                  >
                    Classical Repertoire
                  </a>
                </li>
                <li>
                  <a
                    href="#booking"
                    onClick={(e) => handleLink(e, 'home', 'booking')}
                    className="hover:text-[#FAF8F5] transition-colors"
                  >
                    Quote Estimator
                  </a>
                </li>
                <li>
                  <a
                    href="#roster"
                    onClick={(e) => handleLink(e, 'roster')}
                    className="hover:text-[#FAF8F5] transition-colors"
                  >
                    Our Roster
                  </a>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-[#C87D32]/15">
                <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-medium mb-2.5">About</p>
                <ul className="space-y-2 text-sm text-[#B8ACA2]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setShowFounderModal(true)}
                      className="text-left text-[#FAF8F5] hover:text-[#E29B4B] underline underline-offset-4 decoration-[#C87D32]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
                    >
                      Our Founder
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-medium mb-3">Service Areas</p>
              <p className="text-sm text-[#B8ACA2] leading-relaxed">
                Center City Philadelphia · Rittenhouse Square · Old City · Chestnut Hill · The Main Line · Wayne · Bryn
                Mawr · Bucks County · New Hope · Trenton · Princeton · Cherry Hill · Brandywine Valley · Wilmington
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8278]">
            <p>© {new Date().getFullYear()} Philly Music Pros (PhillyMusicPros.org). All rights reserved.</p>
            <p>Classically-Trained Musicians · Strings, Brass &amp; Voice · Philadelphia, PA</p>
          </div>
        </div>
      </footer>

      {/* Our Founder Pop-Up Modal */}
      {showFounderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-modal-title"
          onClick={() => setShowFounderModal(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto violin-surface border border-[#C87D32]/40 rounded-xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C87D32]/25">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#E29B4B] font-semibold mb-1">
                  About Philly Music Pros · Leadership
                </p>
                <h3
                  id="founder-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]"
                >
                  Our Founder
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFounderModal(false)}
                aria-label="Close founder bio pop-up"
                className="p-1.5 rounded-md text-[#B8ACA2] hover:text-[#FAF8F5] hover:bg-[#1A130F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-44 sm:w-52 aspect-[2/3] rounded-lg overflow-hidden border border-[#C87D32]/35 bg-[#090707] shrink-0 mx-auto sm:mx-0">
                <img
                  src="/assets/alize_rozsnyai_headshot.jpg"
                  alt="Alize Rozsnyai, Founder of Philly Music Pros and Classical Soprano"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                <div>
                  <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5] leading-tight">
                    Alize Rozsnyai
                  </h4>
                  <p className="text-sm font-medium text-[#E29B4B] mt-1">
                    Founder · Classical Singer
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1">
                    B.M. and M.M., Curtis Institute of Music in Opera Performance
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#C9BEB4] leading-relaxed">
                  Alize Francheska Rozsnyai is an American-Hungarian operatic coloratura soprano, educator, and creative
                  producer based in Philadelphia. Holding both a Bachelor of Music and a Master of Music in Opera
                  Performance from the Curtis Institute of Music, she has performed with Opera Philadelphia, Carnegie
                  Hall, The Kennedy Center, the Rossini Opera Festival in Pesaro, Italy, Chautauqua Opera, and Den Nye
                  Oper in Norway, earning acclaim from the <em>Philadelphia Inquirer</em> for her “profound imagination
                  and control.”
                </p>

                <p className="text-xs sm:text-sm text-[#C9BEB4] leading-relaxed">
                  In addition to her stage career spanning Baroque masterworks, classical opera, contemporary premieres,
                  and musical theatre, she serves on the voice faculty at Rutgers University–Camden and founded Philly
                  Music Pros to connect celebrations, galas, and private concerts across the Greater Delaware Valley with
                  vetted, conservatory-trained musicians.
                </p>

                <div className="pt-3 border-t border-[#C87D32]/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href="mailto:Alize@phillymusicpros.org"
                      target="_top"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FAF8F5] hover:text-[#E29B4B] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#E29B4B]" aria-hidden="true" />
                      Alize@phillymusicpros.org
                    </a>

                    <a
                      href="https://www.alizesoprano.com"
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-4"
                    >
                      www.AlizeSoprano.com
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowFounderModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
