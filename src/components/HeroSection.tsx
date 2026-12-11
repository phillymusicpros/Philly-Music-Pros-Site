import React from 'react';
import { ArrowRight, Music2 } from 'lucide-react';
import { BRASS_QUINTET_IMAGE, HERO_IMAGE, SINGERS_STAGE_IMAGE } from '../data/musicData';

export function HeroSection() {
  return (
    <section id="top" className="relative bg-[#070606] overflow-hidden border-b border-[#C87D32]/20">
      <div className="violin-wood-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-12 lg:pt-16 lg:pb-16 relative z-10">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-4">
            <p className="text-xs sm:text-sm tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-4">
              Strings · Brass · Classical Voice · Philadelphia
            </p>

            <h1
              className="font-display font-semibold text-[#FAF8F5] tracking-tight leading-[1.06] mb-6"
              style={{ fontSize: 'clamp(2.65rem, 4.6vw, 4.35rem)', textWrap: 'balance' }}
            >
              Momentous Music. For Life’s Defining Moments
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-1 gap-6 items-start mb-8">
              <p className="md:col-span-7 lg:col-span-1 text-base sm:text-lg text-[#C9BEB4] leading-relaxed">
                Classically-trained musicians performing across Philadelphia and the Greater Delaware Valley. From
                radiant string quartets and triumphant brass quintets to lyrical operatic soloists, we bring timeless
                concert artistry to private and corporate events, ceremonies, galas, and more—including mixed-genre jazz,
                musical theatre, and contemporary requests with advance notice.
              </p>

              <div className="md:col-span-5 lg:col-span-1 violin-surface border border-[#C87D32]/25 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3.5">
                <div>
                  <p className="text-[13px] uppercase tracking-[0.12em] text-[#E29B4B] font-semibold">
                    Expansive Tri-State Reach
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1 leading-snug">
                    Center City, Main Line, Bucks County, Princeton &amp; Brandywine Valley
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#C87D32]/20 sm:pl-3.5 md:border-l-0 md:pl-0 md:border-t md:pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-3.5">
                  <p className="text-[13px] uppercase tracking-[0.12em] text-[#E29B4B] font-semibold">
                    Custom &amp; Standard Ensembles
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1 leading-snug">
                    Soloists &amp; piano, quartets, quintets, and custom builds up to 12 players
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070606]"
              >
                Check Availability &amp; Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#ensembles"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#FAF8F5] hover:text-[#E29B4B] border border-[#C87D32]/35 hover:border-[#C87D32]/70 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
              >
                Explore Strings, Brass &amp; Voice
              </a>
            </div>
          </div>

          {/* Right Stage Visual Anchor + Brass & Singers Companion Strip */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden border border-[#C87D32]/30 bg-[#110E0C] flex-1 min-h-[260px] sm:min-h-[320px]">
              <img
                src={HERO_IMAGE}
                alt="Handcrafted wooden violin glowing in warm amber stage spotlight against a dark concert hall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-transparent to-[#070606]/25 pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#FAF8F5]/90">
                <span className="inline-flex items-center gap-2 font-medium">
                  <Music2 className="w-4 h-4 text-[#E29B4B]" aria-hidden="true" />
                  Strings, Brass &amp; Classical Vocal Ensembles
                </span>
                <span className="text-[#C9BEB4] hidden sm:inline tabular-nums">Philadelphia · Est. 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative rounded-lg overflow-hidden border border-[#C87D32]/25 bg-[#110E0C] h-32 sm:h-36">
                <img
                  src={BRASS_QUINTET_IMAGE}
                  alt="Classical brass quintet performing with trumpets, French horn, trombone, and tuba"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-black/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <span className="absolute bottom-2.5 left-3 text-xs font-medium text-[#FAF8F5]">
                  Classical Brass Quintets &amp; Trumpets
                </span>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-[#C87D32]/25 bg-[#110E0C] h-32 sm:h-36">
                <img
                  src={SINGERS_STAGE_IMAGE}
                  alt="Classical soprano and baritone singers performing in formal concert attire"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-black/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <span className="absolute bottom-2.5 left-3 text-xs font-medium text-[#FAF8F5]">
                  Operatic &amp; Sacred Vocalists
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credential Strip */}
        <div className="mt-10 pt-8 border-t border-[#C87D32]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-display text-2xl font-semibold text-[#E29B4B]">Strings, Brass &amp; Voice</p>
            <p className="text-sm text-[#B8ACA2] mt-1">
              Quartets, brass quintets, ceremonial trumpets, soloists, and classical singers
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-[#FAF8F5]">Classically-Trained Musicians</p>
            <p className="text-sm text-[#B8ACA2] mt-1">
              Distinguished orchestral instrumentalists &amp; classically-trained vocal artists
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-[#FAF8F5]">Sacred &amp; Concert Library</p>
            <p className="text-sm text-[#B8ACA2] mt-1">
              Baroque fanfares, chamber masterworks, liturgical arias, and custom transcriptions
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-[#FAF8F5] tabular-nums">24-Hour Quote Turnaround</p>
            <p className="text-sm text-[#B8ACA2] mt-1">
              Direct scheduling, acoustic planning, and seamless cue coordination
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
