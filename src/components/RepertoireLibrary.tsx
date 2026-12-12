import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ExternalLink,
  Loader2,
  Minus,
  Music2,
  Play,
  Plus,
  Search,
  Square,
  Users,
  X,
} from 'lucide-react';
import {
  BookingEnsembleId,
  BYO_ADDED_HOUR_PER_PLAYER,
  BYO_ADDED_PLAYER_FIRST_HR,
  BYO_FIRST_PLAYER_RATE,
  Discipline,
  MAX_LARGER_VOCAL_SINGERS,
  MIN_LARGER_VOCAL_SINGERS,
  MIXED_GENRE_STATEMENT,
  MIXED_GENRE_STYLES,
  PROGRAM_ENSEMBLES,
  ProgramPathway,
  REPERTOIRE,
  RepertoirePiece,
} from '../data/musicData';
import type { PrunedNotice } from '../App';

interface RepertoireLibraryProps {
  programPathway: ProgramPathway | 'custom' | null;
  onSelectProgramPathway: (pathway: ProgramPathway | null) => void;
  selectedBookingEnsembleId: BookingEnsembleId;
  onSelectBookingEnsemble: (id: BookingEnsembleId) => void;
  largerVocalSingerCount: number;
  onChangeLargerVocalSingerCount: (count: number) => void;
  hasConfirmedEnsemble: boolean;
  prunedNotice: PrunedNotice | null;
  onDismissPrunedNotice: () => void;
  shortlist: RepertoirePiece[];
  onToggleShortlist: (piece: RepertoirePiece) => void;
  requestMixedGenre: boolean;
  onToggleMixedGenre: (enabled: boolean) => void;
  mixedGenreStyles: string[];
  onToggleMixedGenreStyle: (style: string) => void;
  activeTrackId: string | null;
  playbackState: 'idle' | 'loading' | 'playing' | 'error';
  playbackProgress: number;
  elapsedSec: number;
  totalSec: number;
  onPlayTrack: (trackId: string, audioUrl: string, discipline: Discipline) => void;
  onStopAudio: () => void;
}

const DISCIPLINES: Array<'All' | Discipline> = ['All', 'Strings', 'Brass', 'Classical Voice'];

const CATEGORIES: Array<'All' | RepertoirePiece['category']> = [
  'All',
  'Baroque & Ceremonial',
  'Renaissance Sacred & Madrigals',
  'Classical & Romantic Choral / Chamber',
  '20th-Century & Contemporary Choral',
  'Folk, Musical Theatre & Pop Choral',
  'Opera',
];

type VocalQuartetPianoSubFilter = 'all' | 'operatic' | 'choral';
type AccompanimentFilter = 'all' | 'a-cappella' | 'accompanied';

export function RepertoireLibrary({
  programPathway,
  onSelectProgramPathway,
  selectedBookingEnsembleId,
  onSelectBookingEnsemble,
  largerVocalSingerCount,
  onChangeLargerVocalSingerCount,
  hasConfirmedEnsemble,
  prunedNotice,
  onDismissPrunedNotice,
  shortlist,
  onToggleShortlist,
  requestMixedGenre,
  onToggleMixedGenre,
  mixedGenreStyles,
  onToggleMixedGenreStyle,
  activeTrackId,
  playbackState,
  playbackProgress,
  elapsedSec,
  totalSec,
  onPlayTrack,
  onStopAudio,
}: RepertoireLibraryProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<'All' | Discipline>('All');
  const [activeCategory, setActiveCategory] = useState<'All' | RepertoirePiece['category']>('All');
  const [activeScoringFilter, setActiveScoringFilter] = useState<AccompanimentFilter>('all');
  const [vocalQuartetSubFilter, setVocalQuartetSubFilter] = useState<VocalQuartetPianoSubFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllDespitePathway, setShowAllDespitePathway] = useState(false);
  const [openEmbedId, setOpenEmbedId] = useState<string | null>(null);

  const activeEnsembleConfig = useMemo(
    () => PROGRAM_ENSEMBLES.find((e) => e.id === selectedBookingEnsembleId),
    [selectedBookingEnsembleId]
  );

  // Exclude 'larger-vocal-ensemble' from standard row buttons so it sits cleanly inside the dedicated Larger Ensemble prompt card
  const standardPathwayEnsembles = useMemo(() => {
    if (programPathway !== 'instrumental' && programPathway !== 'vocal') return [];
    return PROGRAM_ENSEMBLES.filter(
      (e) => e.pathway === programPathway && e.id !== 'larger-vocal-ensemble'
    );
  }, [programPathway]);

  const filteredPieces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REPERTOIRE.filter((item) => {
      if (!showAllDespitePathway && programPathway && programPathway !== 'custom') {
        if (programPathway === 'instrumental' && item.suitability === 'vocal-only') {
          return false;
        }
        if (programPathway === 'vocal' && item.suitability === 'instrumental-only') {
          return false;
        }
        if (hasConfirmedEnsemble && !item.suitableEnsembles.includes(selectedBookingEnsembleId)) {
          return false;
        }
        if (
          hasConfirmedEnsemble &&
          selectedBookingEnsembleId === 'vocal-quartet-piano' &&
          vocalQuartetSubFilter !== 'all'
        ) {
          if (vocalQuartetSubFilter === 'operatic' && item.vocalFormatTag !== 'Operatic Quartet · Needs Piano') {
            return false;
          }
          if (
            vocalQuartetSubFilter === 'choral' &&
            item.vocalFormatTag === 'Operatic Quartet · Needs Piano'
          ) {
            return false;
          }
        }
      }

      const matchesDiscipline = activeDiscipline === 'All' || item.discipline === activeDiscipline;
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesScoring =
        activeScoringFilter === 'all' ||
        (activeScoringFilter === 'a-cappella' &&
          (item.accompanimentRequirement === 'a-cappella' ||
            item.accompanimentRequirement === 'piano-or-organ-optional')) ||
        (activeScoringFilter === 'accompanied' && item.accompanimentRequirement === 'piano-or-organ-required');
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.composerOrArtist.toLowerCase().includes(q) ||
        item.moment.toLowerCase().includes(q) ||
        item.ensembles.toLowerCase().includes(q) ||
        (item.eraLabel && item.eraLabel.toLowerCase().includes(q)) ||
        (item.vocalFormatTag && item.vocalFormatTag.toLowerCase().includes(q)) ||
        (item.accompanimentNote && item.accompanimentNote.toLowerCase().includes(q)) ||
        (item.voiceCountNote && item.voiceCountNote.toLowerCase().includes(q));
      return matchesDiscipline && matchesCat && matchesScoring && matchesQuery;
    });
  }, [
    activeDiscipline,
    activeCategory,
    activeScoringFilter,
    searchQuery,
    programPathway,
    selectedBookingEnsembleId,
    hasConfirmedEnsemble,
    showAllDespitePathway,
    vocalQuartetSubFilter,
  ]);

  const shortlistIds = useMemo(() => new Set(shortlist.map((p) => p.id)), [shortlist]);

  const formatTime = (sec: number) => {
    const whole = Math.floor(sec);
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const largerVocalFirstHr =
    BYO_FIRST_PLAYER_RATE + Math.max(0, largerVocalSingerCount - 1) * BYO_ADDED_PLAYER_FIRST_HR;
  const largerVocalAddHr = largerVocalSingerCount * BYO_ADDED_HOUR_PER_PLAYER;

  return (
    <section id="repertoire" className="py-20 bg-[#070606] border-b border-[#C87D32]/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
              02. Classical Repertoire Library &amp; Program Pathways
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Masterworks for Strings, Brass &amp; Voice
            </h2>
            <p className="text-base text-[#B8ACA2] leading-relaxed">
              Select your program pathway first—Instrumental Ensemble or Classical Vocal—to see every audio sample
              suitable for your musicians, or browse all selections directly and confirm your ensemble at booking.
            </p>
          </div>

          {shortlist.length > 0 && (
            <div className="bg-[#16100C] border border-[#C87D32]/30 rounded-lg px-4 py-3 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-xs text-[#E29B4B] font-medium">Event Program Shortlist</p>
                <p className="text-sm text-[#FAF8F5] tabular-nums">
                  {shortlist.length} {shortlist.length === 1 ? 'selection' : 'selections'} ready for quote
                </p>
              </div>
              <a
                href="#booking"
                className="px-3.5 py-2 text-xs font-semibold bg-[#B91C1C] hover:bg-[#DC2626] text-white rounded-md transition-colors whitespace-nowrap"
              >
                Continue to Booking
              </a>
            </div>
          )}
        </div>

        {/* Guided Step 1: Choose Instrumental vs Vocal Program Pathway */}
        <div className="violin-surface border border-[#C87D32]/30 rounded-xl p-5 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#E29B4B] font-semibold">
                Step 1 · Select Your Program Pathway First
              </p>
              <p className="text-sm text-[#C9BEB4] mt-1">
                Choose an <strong className="text-[#FAF8F5]">Instrumental Ensemble</strong> or{' '}
                <strong className="text-[#FAF8F5]">Classical Vocal Pathway</strong> below to direct the library to
                repertoire matched to your ensemble. (Solo vocalists always include piano and are never offered
                unaccompanied.)
              </p>
            </div>
            {programPathway && (
              <button
                type="button"
                onClick={() => {
                  onSelectProgramPathway(null);
                  setShowAllDespitePathway(false);
                }}
                className="text-xs font-medium text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-center"
              >
                Reset to Full Unfiltered Library
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setShowAllDespitePathway(false);
                setActiveDiscipline('All');
                onSelectProgramPathway('instrumental');
              }}
              className={`text-left p-4 rounded-lg border transition-colors ${
                programPathway === 'instrumental'
                  ? 'bg-[#1D120E] border-[#DC2626]'
                  : 'bg-[#090707] border-[#C87D32]/25 hover:border-[#E29B4B]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display text-xl font-semibold text-[#FAF8F5]">
                  Instrumental Ensemble Pathway
                </span>
                <span className="text-xs font-medium text-[#E29B4B]">
                  {programPathway === 'instrumental' ? 'Active Pathway' : 'Select Pathway'}
                </span>
              </div>
              <p className="text-xs text-[#B8ACA2] leading-relaxed">
                String Quartet, Brass Quintet, Brass or Woodwind Solo/Piano, Any 2 String Players + Piano, Unaccompanied
                String Combinations, or Solo Strings. Keeps only instrumental-compatible pieces.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowAllDespitePathway(false);
                setActiveDiscipline('All');
                onSelectProgramPathway('vocal');
              }}
              className={`text-left p-4 rounded-lg border transition-colors ${
                programPathway === 'vocal'
                  ? 'bg-[#1D120E] border-[#DC2626]'
                  : 'bg-[#090707] border-[#C87D32]/25 hover:border-[#E29B4B]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display text-xl font-semibold text-[#FAF8F5]">
                  Classical Vocal Pathway
                </span>
                <span className="text-xs font-medium text-[#E29B4B]">
                  {programPathway === 'vocal' ? 'Active Pathway' : 'Select Pathway'}
                </span>
              </div>
              <p className="text-xs text-[#B8ACA2] leading-relaxed">
                Vocalist &amp; Piano, Vocal Duo &amp; Piano, Vocal Quartet &amp; Piano (Operatic Quartets &amp; 4-Part
                Accompanied Choral), Unaccompanied Trio (3 Voices), Strictly 4-Part Unaccompanied Quartet (Zero Splits),
                Unaccompanied Quintet (5 Voices), Larger A Cappella Ensemble (5–8 Singers), or Build-Your-Own Choir.
              </p>
            </button>
          </div>

          {/* Step 2 inside Chosen Pathway: Specific Ensemble Selection */}
          {(programPathway === 'instrumental' || programPathway === 'vocal') && (
            <div className="mt-5 pt-4 border-t border-[#C87D32]/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs uppercase tracking-[0.12em] text-[#E29B4B] font-semibold">
                  Step 2 · Direct Samples to Your Specific{' '}
                  {programPathway === 'instrumental' ? 'Instrumental Ensemble' : 'Vocal Ensemble'}
                </p>
                <label className="inline-flex items-center gap-2 text-xs text-[#B8ACA2] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showAllDespitePathway}
                    onChange={(e) => setShowAllDespitePathway(e.target.checked)}
                    className="accent-[#B91C1C]"
                  />
                  Show full library temporarily
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                {standardPathwayEnsembles.map((ens) => {
                  const isActive = selectedBookingEnsembleId === ens.id && !showAllDespitePathway;
                  return (
                    <button
                      key={ens.id}
                      type="button"
                      onClick={() => {
                        setShowAllDespitePathway(false);
                        setVocalQuartetSubFilter('all');
                        onSelectBookingEnsemble(ens.id);
                      }}
                      className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                          : 'bg-[#090707] border-[#C87D32]/25 text-[#C9BEB4] hover:text-[#FAF8F5] hover:border-[#E29B4B]/60'
                      }`}
                    >
                      {ens.name}
                    </button>
                  );
                })}
              </div>

              {/* Vocal Quartet & Piano Sub-Filter (Operatic Quartets vs Accompanied/Eligible 4-Part Choral) */}
              {programPathway === 'vocal' &&
                selectedBookingEnsembleId === 'vocal-quartet-piano' &&
                !showAllDespitePathway && (
                  <div className="mt-4 pt-3 border-t border-[#C87D32]/15 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#E29B4B] font-medium mr-1">
                      Vocal Quartet &amp; Piano Program Type:
                    </span>
                    {[
                      { id: 'all', label: 'All Quartet & Piano Works (Operatic & 4-Part Choral)' },
                      { id: 'operatic', label: 'Operatic Quartets (Needs Piano)' },
                      { id: 'choral', label: '4-Part Choral & Chamber Works (Accompanied & A Cappella Eligible)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setVocalQuartetSubFilter(opt.id as VocalQuartetPianoSubFilter)}
                        className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${
                          vocalQuartetSubFilter === opt.id
                            ? 'bg-[#1D1510] border-[#E29B4B] text-[#E29B4B]'
                            : 'bg-[#090707] border-[#C87D32]/20 text-[#B8ACA2] hover:text-[#FAF8F5]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

              {/* Larger Vocal Ensemble Question & À La Carte 1-Singer-at-a-Time Selector (Replaces Sextet Button) */}
              {programPathway === 'vocal' && (
                <div
                  className={`mt-4 rounded-lg border p-4 transition-colors ${
                    selectedBookingEnsembleId === 'larger-vocal-ensemble' && !showAllDespitePathway
                      ? 'bg-[#1B110D] border-[#DC2626]'
                      : 'bg-[#090707] border-[#C87D32]/25'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#E29B4B] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        Looking for a Larger Unaccompanied Vocal Ensemble?
                      </p>
                      <p className="text-xs text-[#C9BEB4] mt-1 leading-relaxed">
                        Add singers à la carte—one singer at a time, from{' '}
                        <strong className="text-[#FAF8F5]">5 up to 8 singers maximum</strong>—with unaccompanied choral
                        masterworks that split to a maximum of 8 notes.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {selectedBookingEnsembleId === 'larger-vocal-ensemble' && !showAllDespitePathway ? (
                        <div className="flex items-center gap-2 bg-[#070606] border border-[#C87D32]/35 rounded-md px-3 py-1.5">
                          <button
                            type="button"
                            onClick={() => onChangeLargerVocalSingerCount(largerVocalSingerCount - 1)}
                            disabled={largerVocalSingerCount <= MIN_LARGER_VOCAL_SINGERS}
                            aria-label="Remove one singer"
                            className="w-6 h-6 rounded border border-[#C87D32]/35 flex items-center justify-center text-[#FAF8F5] disabled:opacity-35 hover:border-[#E29B4B]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold text-[#FAF8F5] tabular-nums px-1">
                            {largerVocalSingerCount} Singers (${largerVocalFirstHr.toLocaleString()} 1st hr · +$
                            {largerVocalAddHr}/hr)
                          </span>
                          <button
                            type="button"
                            onClick={() => onChangeLargerVocalSingerCount(largerVocalSingerCount + 1)}
                            disabled={largerVocalSingerCount >= MAX_LARGER_VOCAL_SINGERS}
                            aria-label="Add one singer à la carte"
                            className="w-6 h-6 rounded border border-[#C87D32]/35 flex items-center justify-center text-[#FAF8F5] disabled:opacity-35 hover:border-[#E29B4B] hover:bg-[#B91C1C]/40"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setShowAllDespitePathway(false);
                            onSelectBookingEnsemble('larger-vocal-ensemble');
                          }}
                          className="px-3.5 py-2 text-xs font-semibold bg-[#1D1510] hover:bg-[#B91C1C] text-[#FAF8F5] border border-[#C87D32]/40 rounded-md transition-colors whitespace-nowrap"
                        >
                          Yes — Add Singers À La Carte (5–8 Singers)
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setShowAllDespitePathway(false);
                          setActiveDiscipline('Classical Voice');
                          onSelectBookingEnsemble('build-your-own');
                        }}
                        className="px-3.5 py-2 text-xs font-medium bg-[#0D0A08] hover:bg-[#1D1510] text-[#E29B4B] border border-[#C87D32]/30 rounded-md transition-colors whitespace-nowrap"
                      >
                        9-Voice Allegri, Larger Accompanied &amp; Stage Choir (Build-Your-Own)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeEnsembleConfig && !showAllDespitePathway && (
                <p className="text-xs text-[#B8ACA2] mt-3 flex flex-wrap items-center gap-2">
                  <Music2 className="w-3.5 h-3.5 text-[#E29B4B] shrink-0" aria-hidden="true" />
                  <span>
                    Showing repertoire for <strong className="text-[#FAF8F5]">{activeEnsembleConfig.name}</strong> (
                    {activeEnsembleConfig.instrumentation}). Want a custom instrumental/vocal mix up to 12 musicians?{' '}
                    <a
                      href="#booking"
                      onClick={() => onSelectBookingEnsemble('build-your-own')}
                      className="text-[#E29B4B] hover:underline underline-offset-2"
                    >
                      Configure Build-Your-Own Ensemble
                    </a>
                    .
                  </span>
                </p>
              )}
            </div>
          )}

          {programPathway === 'custom' && (
            <div className="mt-5 pt-4 border-t border-[#C87D32]/20 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#C9BEB4] flex items-center gap-2">
                <Music2 className="w-3.5 h-3.5 text-[#E29B4B] shrink-0" aria-hidden="true" />
                <span>
                  Viewing repertoire compatible with <strong className="text-[#FAF8F5]">Build-Your-Own Custom Ensembles</strong>{' '}
                  (including 9-voice double choir, larger accompanied choral works with organ/piano, and stage/pop SATB + soloists).
                </span>
              </p>
              <a
                href="#booking"
                className="text-xs font-semibold text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-4 whitespace-nowrap"
              >
                Configure Musicians in Booking Form
              </a>
            </div>
          )}
        </div>

        {/* Auto-Pruning Feedback Alert */}
        {prunedNotice && (
          <div className="mb-6 bg-[#18100C] border border-[#DC2626]/55 rounded-lg p-4 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#E29B4B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold">
                  Program Updated for {prunedNotice.ensembleName} ({prunedNotice.pathwayLabel})
                </p>
                <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1">
                  Incompatible selections were automatically removed from your program:{' '}
                  <span className="text-[#E29B4B]">{prunedNotice.removedTitles.join(', ')}</span>.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onDismissPrunedNotice}
              aria-label="Dismiss notice"
              className="text-[#B8ACA2] hover:text-[#FAF8F5] p-1 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Discipline + Category Controls & Search Bar */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#120E0B] border border-[#C87D32]/25 rounded-lg">
              {DISCIPLINES.map((disc) => {
                const isSelected = activeDiscipline === disc;
                return (
                  <button
                    key={disc}
                    type="button"
                    onClick={() => setActiveDiscipline(disc)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                      isSelected
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#C9BEB4] hover:text-[#FAF8F5] hover:bg-[#1D1510]'
                    }`}
                  >
                    {disc === 'All' ? 'All Disciplines' : disc}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#B8ACA2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search composer, aria, or moment..."
                aria-label="Search classical repertoire"
                className="w-full bg-[#120E0B] border border-[#C87D32]/25 focus:border-[#E29B4B] rounded-lg pl-10 pr-9 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#8E8278] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#B8ACA2] hover:text-[#FAF8F5] p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                    isSelected
                      ? 'border-[#E29B4B] bg-[#1F1510] text-[#E29B4B]'
                      : 'border-[#C87D32]/15 bg-[#0D0A08] text-[#B8ACA2] hover:text-[#FAF8F5]'
                  }`}
                >
                  {category === 'All' ? 'All Eras & Styles' : category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#B8ACA2] mr-1 font-medium">Accompaniment Filter:</span>
              {[
                { id: 'all', label: 'All Scoring' },
                { id: 'a-cappella', label: 'A Cappella (Unaccompanied)' },
                { id: 'accompanied', label: 'Needs Piano or Organ' },
              ].map((opt) => {
                const isSelected = activeScoringFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveScoringFilter(opt.id as AccompanimentFilter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                      isSelected
                        ? 'border-[#DC2626] bg-[#1D120E] text-[#FAF8F5]'
                        : 'border-[#C87D32]/15 bg-[#0D0A08] text-[#B8ACA2] hover:text-[#FAF8F5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#B8ACA2] tabular-nums">
              {filteredPieces.length} {filteredPieces.length === 1 ? 'work' : 'works'} shown
            </span>
          </div>
        </div>

        {/* Clean Hairline List Table with Audio Samples */}
        <div className="border border-[#C87D32]/25 rounded-xl overflow-hidden bg-[#0D0A08]">
          {filteredPieces.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-2xl text-[#FAF8F5] mb-2">No matching classical works found</p>
              <p className="text-sm text-[#B8ACA2] mb-4">
                Try clearing your style or accompaniment filter, toggling “Show full library temporarily”, or requesting
                a custom work in your booking quote.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDiscipline('All');
                    setActiveCategory('All');
                    setActiveScoringFilter('all');
                    setVocalQuartetSubFilter('all');
                    setSearchQuery('');
                    setShowAllDespitePathway(true);
                  }}
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#FAF8F5] bg-[#1A130F] border border-[#C87D32]/30 hover:border-[#E29B4B] rounded-md transition-colors"
                >
                  Show All Repertoire
                </button>
                <a
                  href="#booking"
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
                >
                  Request Custom Classical Work
                </a>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#C87D32]/15">
              {filteredPieces.map((piece) => {
                const isAdded = shortlistIds.has(piece.id);
                const trackId = `rep-${piece.id}`;
                const isPlaying =
                  activeTrackId === trackId && (playbackState === 'loading' || playbackState === 'playing');
                const isError = activeTrackId === trackId && playbackState === 'error';
                const isEmbedOpen = openEmbedId === piece.id;

                return (
                  <div
                    key={piece.id}
                    className={`px-5 py-4 transition-colors ${
                      isPlaying || isEmbedOpen ? 'bg-[#18110D]' : 'hover:bg-[#150F0C]'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="text-base font-semibold text-[#FAF8F5]">{piece.title}</h3>
                          <span className="text-sm text-[#E29B4B]">{piece.composerOrArtist}</span>
                          {piece.eraLabel && (
                            <span className="text-xs text-[#C9BEB4]">· {piece.eraLabel}</span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8ACA2] mt-1.5">
                          <span>{piece.discipline}</span>
                          <span aria-hidden="true">·</span>
                          <span>{piece.category}</span>
                          {piece.vocalFormatTag && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#E29B4B] font-medium">{piece.vocalFormatTag}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span>{piece.moment}</span>
                        </div>

                        {(piece.accompanimentNote || piece.voiceCountNote) && (
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            {piece.accompanimentNote && (
                              <span
                                className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${
                                  piece.accompanimentRequirement === 'piano-or-organ-required'
                                    ? 'bg-[#22150D] border-[#C87D32]/50 text-[#F3B363]'
                                    : 'bg-[#14110F] border-[#C87D32]/25 text-[#FAF8F5]'
                                }`}
                              >
                                {piece.accompanimentNote}
                              </span>
                            )}
                            {piece.voiceCountNote && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded border border-[#C87D32]/25 bg-[#120D0A] text-[#E29B4B]">
                                <Users className="w-3 h-3 shrink-0" aria-hidden="true" />
                                {piece.voiceCountNote}
                              </span>
                            )}
                          </div>
                        )}

                        {selectedBookingEnsembleId === 'larger-vocal-ensemble' &&
                          !showAllDespitePathway &&
                          piece.minSingers !== undefined &&
                          largerVocalSingerCount < piece.minSingers && (
                            <div className="mt-2 inline-flex flex-wrap items-center gap-2.5 px-2.5 py-1 rounded border border-[#DC2626]/50 bg-[#1D0F0D] text-xs text-[#FCA5A5]">
                              <span>
                                Requires <strong>{piece.minSingers} singers minimum</strong> (currently set to{' '}
                                {largerVocalSingerCount} singers above).
                              </span>
                              <button
                                type="button"
                                onClick={() => onChangeLargerVocalSingerCount(piece.minSingers!)}
                                className="font-semibold text-[#FAF8F5] underline underline-offset-2 hover:text-[#E29B4B]"
                              >
                                Set to {piece.minSingers} Singers
                              </button>
                            </div>
                          )}

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8278] mt-1.5">
                          <span>{piece.ensembles}</span>
                        </div>
                        {(piece.audioCredit || piece.sourcePageUrl) && (
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8278] mt-1">
                            {piece.audioCredit && <span>Sample: {piece.audioCredit}</span>}
                            {piece.sourcePageUrl && (
                              <a
                                href={piece.sourcePageUrl}
                                target="_top"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#C9BEB4] hover:text-[#E29B4B]"
                                title={`Open public recording source for ${piece.title}`}
                              >
                                Recording Source
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
                        <span className="text-xs text-[#B8ACA2] tabular-nums mr-1">{piece.duration}</span>

                        {piece.audioUrl ? (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenEmbedId(null);
                              if (isPlaying) {
                                onStopAudio();
                              } else {
                                onPlayTrack(trackId, piece.audioUrl, piece.discipline);
                              }
                            }}
                            aria-label={isPlaying ? `Stop ${piece.title} sample` : `Play ${piece.title} sample`}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                              isPlaying
                                ? 'bg-[#DC2626] text-white'
                                : 'bg-[#1D1510] hover:bg-[#2A1D15] text-[#E29B4B] border border-[#C87D32]/35'
                            }`}
                          >
                            {isPlaying ? (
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
                                Play Sample
                              </>
                            )}
                          </button>
                        ) : piece.youtubeEmbedId ? (
                          <button
                            type="button"
                            onClick={() => {
                              onStopAudio();
                              setOpenEmbedId(isEmbedOpen ? null : piece.id);
                            }}
                            aria-label={isEmbedOpen ? `Close ${piece.title} video` : `Play ${piece.title} sample`}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                              isEmbedOpen
                                ? 'bg-[#DC2626] text-white'
                                : 'bg-[#1D1510] hover:bg-[#2A1D15] text-[#E29B4B] border border-[#C87D32]/35'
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
                                Play Sample
                              </>
                            )}
                          </button>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => onToggleShortlist(piece)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                            isAdded
                              ? 'bg-[#B91C1C] text-white'
                              : 'bg-[#1A130F] hover:bg-[#261B15] text-[#FAF8F5] border border-[#C87D32]/30'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              Added
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              Add to Program
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Inline Live Progress Bar or Stream Notice */}
                    {isPlaying && (
                      <div className="mt-3 pt-2.5 border-t border-[#C87D32]/15 flex items-center gap-3">
                        <div className="h-1.5 flex-1 bg-[#221A15] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#C87D32] to-[#DC2626] transition-[width] duration-75"
                            style={{ width: `${playbackProgress}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#E29B4B] tabular-nums shrink-0">
                          {formatTime(elapsedSec)} / {formatTime(totalSec)}
                        </span>
                      </div>
                    )}
                    {piece.youtubeEmbedId && isEmbedOpen && (
                      <div className="mt-3 pt-2.5 border-t border-[#C87D32]/15 max-w-md">
                        <div className="rounded-md overflow-hidden border border-[#C87D32]/30 aspect-video bg-black">
                          <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${piece.youtubeEmbedId}?autoplay=1&rel=0`}
                            title={`${piece.title} — ${piece.composerOrArtist}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}
                    {isError && (
                      <div className="mt-2.5 text-xs text-[#F87171]">
                        Unable to stream inline in this browser — use the Recording Source link above to open the
                        recording directly.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Beyond Classical: Mixed-Genre Program Statement & Request Option */}
        <div className="mt-6 violin-surface border border-[#C87D32]/30 rounded-xl p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs uppercase tracking-[0.14em] text-[#E29B4B] font-semibold">
                Mixed-Genre Programs Available (With Advance Notice)
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                Classical Foundation with Jazz, Musical Theatre &amp; Contemporary Flexibility
              </h3>
              <p className="text-sm text-[#C9BEB4] leading-relaxed">{MIXED_GENRE_STATEMENT}</p>
            </div>

            <div className="lg:w-80 shrink-0 bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 space-y-3">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestMixedGenre}
                  onChange={(e) => onToggleMixedGenre(e.target.checked)}
                  className="mt-0.5 accent-[#B91C1C] w-4 h-4 rounded shrink-0"
                />
                <span className="text-xs sm:text-sm font-medium text-[#FAF8F5]">
                  Request a Mixed-Genre Program
                  <span className="block text-[13px] text-[#B8ACA2] font-normal mt-0.5">
                    Includes classical + additional styles (syncs to booking form)
                  </span>
                </span>
              </label>

              <div className="flex flex-wrap gap-2">
                {MIXED_GENRE_STYLES.map((style) => {
                  const checked = mixedGenreStyles.includes(style);
                  return (
                    <label
                      key={style}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#1D120E] border-[#E29B4B] text-[#FAF8F5]'
                          : 'bg-[#120D0A] border-[#C87D32]/20 text-[#B8ACA2] hover:text-[#FAF8F5]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleMixedGenreStyle(style)}
                        className="accent-[#B91C1C] w-3.5 h-3.5 rounded"
                      />
                      <span>{style}</span>
                    </label>
                  );
                })}
              </div>

              <a
                href="#booking"
                className="inline-flex items-center justify-center w-full px-3.5 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
              >
                Specify Mixed-Genre Selections in Form
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
