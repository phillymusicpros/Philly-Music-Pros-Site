import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Film, Music2, UserCheck } from 'lucide-react';
import { Discipline, ROSTER_MUSICIANS, RosterMusician } from '../data/musicData';
import { ViolinFholeDivider } from './ViolinMotifs';

interface RosterPageProps {
  onBookMusician: (musician: RosterMusician) => void;
  onGoToBooking: () => void;
  onBackHome: () => void;
}

const DISCIPLINES: Array<'All' | Discipline> = ['All', 'Strings', 'Brass', 'Classical Voice'];

export function RosterPage({ onBookMusician, onGoToBooking, onBackHome }: RosterPageProps) {
  const [filter, setFilter] = useState<'All' | Discipline>('All');

  const musicians = useMemo(() => {
    if (filter === 'All') return ROSTER_MUSICIANS;
    return ROSTER_MUSICIANS.filter((m) => m.discipline === filter);
  }, [filter]);

  const isEmbedUrl = (url: string) =>
    url.includes('youtube.com/embed') || url.includes('player.vimeo.com');

  const hasProfiles = ROSTER_MUSICIANS.length > 0;

  return (
    <section className="py-16 sm:py-20 bg-[#070606] min-h-[80vh] relative overflow-hidden">
      <div className="violin-wood-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E29B4B] hover:text-[#FAF8F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Main Overview
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
              Our Roster · Philadelphia &amp; Greater Delaware Valley
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Meet Our Featured String, Brass &amp; Vocal Artists
            </h1>
            {hasProfiles ? (
              <p className="text-base text-[#C9BEB4] leading-relaxed">
                Browse individual artist profiles, watch their performance video samples, and request a specific musician
                directly for your ceremony, gala, or private concert.
              </p>
            ) : (
              <p className="text-base text-[#C9BEB4] leading-relaxed">
                Vetted conservatory- and university-trained performers across strings, brass, woodwinds, keyboard, and
                classical voice—hailing from institutions such as the Curtis Institute of Music, Mannes, Peabody
                Conservatory, Yale School of Music, Eastman, Boston Conservatory, Temple University, Rutgers, and
                more—who frequently hold advanced degrees including Master’s and Doctoral degrees.
              </p>
            )}
          </div>

          {hasProfiles && (
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#120E0B] border border-[#C87D32]/25 rounded-lg shrink-0">
              {DISCIPLINES.map((disc) => {
                const active = filter === disc;
                return (
                  <button
                    key={disc}
                    type="button"
                    onClick={() => setFilter(disc)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                      active
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#C9BEB4] hover:text-[#FAF8F5] hover:bg-[#1D1510]'
                    }`}
                  >
                    {disc === 'All' ? 'All Musicians' : disc}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {!hasProfiles ? (
          <div className="violin-surface border border-[#C87D32]/30 rounded-xl p-8 sm:p-12 max-w-4xl">
            <div className="flex items-center gap-2.5 text-[#E29B4B] mb-4">
              <Music2 className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.14em] font-semibold">
                Featured Artist Profiles Coming Soon
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#FAF8F5] leading-snug mb-5">
              Vetted &amp; Degreed Philadelphia Musicians
            </h2>

            <p className="text-base sm:text-lg text-[#C9BEB4] leading-relaxed mb-8">
              All of our artists are vetted and degreed professionals based in the Philadelphia and surrounding areas,
              with years of performance experience. Our roster is currently being finalized, and featured artists will be
              highlighted here on our website by the end of 2026, so you can get to know them and their work.
            </p>

            <div className="pt-6 border-t border-[#C87D32]/20 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGoToBooking}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap"
              >
                Check Availability &amp; Request Musicians
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F5] hover:text-[#E29B4B] border border-[#C87D32]/35 hover:border-[#C87D32]/70 rounded-md transition-colors"
              >
                Listen to Ensemble Samples
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {musicians.map((musician) => (
              <article
                key={musician.id}
                className="violin-surface border border-[#C87D32]/25 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex flex-col sm:flex-row gap-5 items-start mb-6">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-lg overflow-hidden border border-[#C87D32]/30 bg-[#090707] shrink-0">
                      <img
                        src={musician.headshotUrl}
                        alt={musician.headshotAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#E29B4B] font-medium mb-1">
                        {musician.discipline} · {musician.instruments}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5] leading-tight">
                        {musician.name}
                      </h2>
                      <p className="text-sm text-[#FAF8F5]/90 font-medium mt-1">{musician.title}</p>
                      <p className="text-xs text-[#B8ACA2] mt-1.5">{musician.credentials}</p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#C9BEB4] leading-relaxed mb-5">{musician.bio}</p>

                  <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg overflow-hidden mb-4">
                    <div className="px-4 py-2.5 border-b border-[#C87D32]/15 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#E29B4B] font-medium">
                        <Film className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Video Performance Sample
                      </span>
                      <span className="text-[#B8ACA2] truncate">{musician.featuredWork}</span>
                    </div>

                    {musician.videoUrl ? (
                      isEmbedUrl(musician.videoUrl) ? (
                        <div className="aspect-video w-full bg-black">
                          <iframe
                            src={musician.videoUrl}
                            title={`${musician.name} Video Performance Sample`}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <video
                          controls
                          poster={musician.videoPosterUrl}
                          preload="metadata"
                          className="w-full aspect-video bg-black object-cover"
                        >
                          <source src={musician.videoUrl} />
                          Your browser does not support embedded video playback.
                        </video>
                      )
                    ) : null}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C87D32]/20 flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#B8ACA2]">
                    <UserCheck className="w-4 h-4 text-[#E29B4B]" aria-hidden="true" />
                    Available for solo or ensemble bookings
                  </span>

                  <button
                    type="button"
                    onClick={() => onBookMusician(musician)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Book this musician
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <ViolinFholeDivider className="mt-14" />
      </div>
    </section>
  );
}
