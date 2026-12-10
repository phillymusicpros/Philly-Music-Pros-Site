import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Loader2, Play, Square, Volume2 } from 'lucide-react';
import { Discipline, ENSEMBLES, EnsembleOption } from '../data/musicData';
import { ViolinFholeDivider } from './ViolinMotifs';

interface EnsembleShowcaseProps {
  selectedEnsembleId: EnsembleOption['id'];
  onSelectEnsemble: (id: EnsembleOption['id']) => void;
  activeTrackId: string | null;
  playbackState: 'idle' | 'loading' | 'playing' | 'error';
  playbackProgress: number;
  elapsedSec: number;
  totalSec: number;
  onPlayTrack: (trackId: string, audioUrl: string, discipline: Discipline) => void;
  onStopAudio: () => void;
}

export function EnsembleShowcase({
  selectedEnsembleId,
  onSelectEnsemble,
  activeTrackId,
  playbackState,
  playbackProgress,
  elapsedSec,
  totalSec,
  onPlayTrack,
  onStopAudio,
}: EnsembleShowcaseProps) {
  const [activeTabId, setActiveTabId] = useState<EnsembleOption['id']>(selectedEnsembleId);
  const [openEmbedId, setOpenEmbedId] = useState<string | null>(null);

  useEffect(() => {
    setActiveTabId(selectedEnsembleId);
    setOpenEmbedId(null);
  }, [selectedEnsembleId]);

  const current = ENSEMBLES.find((e) => e.id === activeTabId) || ENSEMBLES[0];
  const currentTrackId = `ensemble-${current.id}`;
  const isThisPlaying = activeTrackId === currentTrackId && (playbackState === 'loading' || playbackState === 'playing');
  const isThisError = activeTrackId === currentTrackId && playbackState === 'error';

  const formatTime = (sec: number) => {
    const whole = Math.floor(sec);
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const handleChooseForBooking = () => {
    onSelectEnsemble(current.id);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="ensembles" className="py-20 bg-[#0B0908] border-b border-[#C87D32]/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
            01. Strings, Brass &amp; Classical Vocal Ensembles
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Select the Timbre That Commands Your Venue
          </h2>
          <p className="text-base text-[#B8ACA2] leading-relaxed">
            Explore our classically-trained string ensembles, brass quintets, ceremonial trumpeters, and operatic
            vocalists. Listen to recording samples matched to each ensemble’s acoustic character and imagine yourself
            immersed in the music.
          </p>
        </div>

        {/* Interactive Segmented Selector Bar */}
        <div
          role="tablist"
          aria-label="Classical Ensemble Configurations"
          className="flex flex-wrap gap-2 p-1.5 bg-[#140F0C] border border-[#C87D32]/25 rounded-lg mb-8"
        >
          {ENSEMBLES.map((ens) => {
            const isActive = ens.id === activeTabId;
            return (
              <button
                key={ens.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTabId(ens.id);
                  setOpenEmbedId(null);
                  if (activeTrackId && activeTrackId.startsWith('ensemble-') && activeTrackId !== `ensemble-${ens.id}`) {
                    onStopAudio();
                  }
                }}
                className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                  isActive
                    ? 'bg-[#B91C1C] text-white'
                    : 'text-[#C9BEB4] hover:text-[#FAF8F5] hover:bg-[#1E1612]'
                }`}
              >
                {ens.name}
              </button>
            );
          })}
        </div>

        {/* Ensemble Feature Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch violin-surface border border-[#C87D32]/25 rounded-xl p-6 sm:p-8">
          {/* Left: High-Contrast Stage Photography */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden bg-[#070606] border border-[#C87D32]/20 min-h-[280px] sm:min-h-[360px]">
            <img
              src={current.image}
              alt={current.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#070606]/90 via-[#070606]/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF8F5]/90">
              <span>
                {current.discipline} · {current.instrumentation}
              </span>
              <span className="text-[#E29B4B] tabular-nums">
                From ${current.baseFirstHour} first hour
              </span>
            </div>
          </div>

          {/* Right: Details + Real Audio Recording Player */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E29B4B] mb-2">
                <span>{current.discipline}</span>
                <span aria-hidden="true">·</span>
                <span>{current.instrumentation}</span>
                <span aria-hidden="true">·</span>
                <span>{current.guestCapacity}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F5] mb-3">
                {current.name}
              </h3>

              <p className="text-sm sm:text-base text-[#C9BEB4] leading-relaxed mb-6">
                {current.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#C87D32]/20 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#B8ACA2]">Ideal Occasions</p>
                  <p className="text-sm font-medium text-[#FAF8F5] mt-1">{current.idealFor}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#B8ACA2]">Transparent Rate</p>
                  <p className="text-sm font-medium text-[#FAF8F5] mt-1 tabular-nums">
                    ${current.baseFirstHour} 1st hr · +${current.additionalHour}/hr after
                  </p>
                  {current.rateNote && (
                    <p className="text-xs text-[#E29B4B] mt-1">{current.rateNote}</p>
                  )}
                </div>
              </div>

              {/* Public Domain Recording Audio Preview Box */}
              <div
                className={`bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 ${
                  current.extraSamples && current.extraSamples.length > 0 ? 'mb-4' : 'mb-6'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <div className="min-w-0">
                    <p className="text-xs text-[#E29B4B] flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isThisError
                          ? 'Stream blocked in browser — click Source below to listen directly'
                          : current.sampleLabel
                            ? `${current.sampleLabel} — ${current.sonicCharacter}`
                            : `Public Performance Sample — ${current.sonicCharacter}`}
                      </span>
                    </p>
                    <p className="text-sm font-medium text-[#FAF8F5] truncate mt-0.5">
                      {current.sampleTitle}{' '}
                      <span className="text-[#B8ACA2] font-normal">— {current.sampleComposer}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenEmbedId(null);
                      if (isThisPlaying) {
                        onStopAudio();
                      } else {
                        onPlayTrack(currentTrackId, current.sampleAudioUrl, current.discipline);
                      }
                    }}
                    aria-label={isThisPlaying ? `Stop ${current.sampleTitle}` : `Play ${current.sampleTitle}`}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                      isThisPlaying
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#1D1510] hover:bg-[#B91C1C] text-[#FAF8F5] border border-[#C87D32]/35'
                    }`}
                  >
                    {isThisPlaying ? (
                      playbackState === 'loading' ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          Loading
                        </>
                      ) : (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          Stop
                        </>
                      )
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        Listen
                      </>
                    )}
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-1.5 flex-1 bg-[#1E1713] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#C87D32] to-[#DC2626] transition-[width] duration-75"
                      style={{ width: `${isThisPlaying ? playbackProgress : 0}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#B8ACA2] tabular-nums shrink-0">
                    {isThisPlaying ? `${formatTime(elapsedSec)} / ${formatTime(totalSec)}` : '0:00'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-[#8E8278]">
                  <span className="truncate">{current.sampleCredit}</span>
                  <a
                    href={current.samplePageUrl}
                    target="_top"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C9BEB4] hover:text-[#E29B4B] shrink-0"
                  >
                    Source
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Additional Ensemble Samples (e.g., Ave Maria & 4-Part A Cappella Vocal Quartet) */}
              {current.extraSamples && current.extraSamples.length > 0 && (
                <div className="space-y-3 mb-6">
                  {current.extraSamples.map((extra) => {
                    const extraTrackId = `ensemble-${extra.id}`;
                    const isExtraPlaying =
                      activeTrackId === extraTrackId && (playbackState === 'loading' || playbackState === 'playing');
                    const isExtraError = activeTrackId === extraTrackId && playbackState === 'error';
                    const isEmbedOpen = openEmbedId === extra.id;

                    return (
                      <div key={extra.id} className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4">
                        <div className="flex items-center justify-between gap-4 mb-2.5">
                          <div className="min-w-0">
                            <p className="text-xs text-[#E29B4B] flex items-center gap-1.5">
                              <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span className="truncate">
                                {isExtraError
                                  ? 'Stream blocked in browser — click Source below to listen directly'
                                  : extra.label}
                              </span>
                            </p>
                            <p className="text-sm font-medium text-[#FAF8F5] truncate mt-0.5">
                              {extra.title}{' '}
                              <span className="text-[#B8ACA2] font-normal">— {extra.composer}</span>
                            </p>
                          </div>

                          {extra.audioUrl ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenEmbedId(null);
                                if (isExtraPlaying) {
                                  onStopAudio();
                                } else if (extra.audioUrl) {
                                  onPlayTrack(extraTrackId, extra.audioUrl, current.discipline);
                                }
                              }}
                              aria-label={isExtraPlaying ? `Stop ${extra.title}` : `Play ${extra.title}`}
                              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                                isExtraPlaying
                                  ? 'bg-[#DC2626] text-white'
                                  : 'bg-[#1D1510] hover:bg-[#B91C1C] text-[#FAF8F5] border border-[#C87D32]/35'
                              }`}
                            >
                              {isExtraPlaying ? (
                                playbackState === 'loading' ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                                    Loading
                                  </>
                                ) : (
                                  <>
                                    <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                    Stop
                                  </>
                                )
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                  Listen
                                </>
                              )}
                            </button>
                          ) : extra.youtubeEmbedId ? (
                            <button
                              type="button"
                              onClick={() => {
                                onStopAudio();
                                setOpenEmbedId(isEmbedOpen ? null : extra.id);
                              }}
                              aria-label={isEmbedOpen ? `Close ${extra.title}` : `Play ${extra.title}`}
                              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                                isEmbedOpen
                                  ? 'bg-[#DC2626] text-white'
                                  : 'bg-[#1D1510] hover:bg-[#B91C1C] text-[#FAF8F5] border border-[#C87D32]/35'
                              }`}
                            >
                              {isEmbedOpen ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                  Close
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                                  Listen
                                </>
                              )}
                            </button>
                          ) : null}
                        </div>

                        {extra.audioUrl && (
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-1.5 flex-1 bg-[#1E1713] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#C87D32] to-[#DC2626] transition-[width] duration-75"
                                style={{ width: `${isExtraPlaying ? playbackProgress : 0}%` }}
                              />
                            </div>
                            <span className="text-xs text-[#B8ACA2] tabular-nums shrink-0">
                              {isExtraPlaying ? `${formatTime(elapsedSec)} / ${formatTime(totalSec)}` : '0:00'}
                            </span>
                          </div>
                        )}

                        {extra.youtubeEmbedId && isEmbedOpen && (
                          <div className="mb-3 rounded-md overflow-hidden border border-[#C87D32]/30 aspect-video bg-black">
                            <iframe
                              className="w-full h-full"
                              src={`https://www.youtube.com/embed/${extra.youtubeEmbedId}?autoplay=1&rel=0`}
                              title={`${extra.title} — ${extra.composer}`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 text-xs text-[#8E8278]">
                          <span className="truncate">{extra.credit}</span>
                          <a
                            href={extra.sourcePageUrl}
                            target="_top"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#C9BEB4] hover:text-[#E29B4B] shrink-0"
                          >
                            Source
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleChooseForBooking}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Estimate Price for {current.name}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#repertoire"
                className="text-sm font-medium text-[#E29B4B] hover:text-[#FAF8F5] transition-colors underline underline-offset-4"
              >
                Browse classical repertoire
              </a>
            </div>
          </div>
        </div>

        <ViolinFholeDivider className="mt-14" />
      </div>
    </section>
  );
}
