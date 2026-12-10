/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnsembleShowcase } from './components/EnsembleShowcase';
import { RepertoireLibrary } from './components/RepertoireLibrary';
import { EventsAndProof } from './components/EventsAndProof';
import { BookingSection } from './components/BookingSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { RosterPage } from './components/RosterPage';
import {
  BookingEnsembleId,
  Discipline,
  ENSEMBLES,
  EnsembleOption,
  MAX_LARGER_VOCAL_SINGERS,
  MIN_LARGER_VOCAL_SINGERS,
  PROGRAM_ENSEMBLES,
  ProgramPathway,
  RepertoirePiece,
  RosterMusician,
} from './data/musicData';
import { classicalAudioPlayer } from './utils/audioPreview';

export interface PrunedNotice {
  ensembleName: string;
  pathwayLabel: string;
  removedTitles: string[];
}

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'roster'>('home');
  const [selectedShowcaseId, setSelectedShowcaseId] = useState<EnsembleOption['id']>('quartet');
  const [programPathway, setProgramPathway] = useState<ProgramPathway | 'custom' | null>(null);
  const [selectedBookingEnsembleId, setSelectedBookingEnsembleId] =
    useState<BookingEnsembleId>('string-quartet');
  const [hasConfirmedEnsemble, setHasConfirmedEnsemble] = useState(false);

  // Larger Unaccompanied Vocal Ensemble (5 to 8 singers added à la carte)
  const [largerVocalSingerCount, setLargerVocalSingerCount] = useState<number>(6);

  const [shortlist, setShortlist] = useState<RepertoirePiece[]>([]);
  const [requestMixedGenre, setRequestMixedGenre] = useState(false);
  const [mixedGenreStyles, setMixedGenreStyles] = useState<string[]>([]);
  const [prunedNotice, setPrunedNotice] = useState<PrunedNotice | null>(null);
  const [requestedMusician, setRequestedMusician] = useState<RosterMusician | null>(null);

  const handleToggleMixedGenre = (enabled: boolean) => {
    setRequestMixedGenre(enabled);
  };

  const handleToggleMixedGenreStyle = (style: string) => {
    setMixedGenreStyles((prev) => {
      const exists = prev.includes(style);
      const next = exists ? prev.filter((s) => s !== style) : [...prev, style];
      if (!exists) {
        setRequestMixedGenre(true);
      }
      return next;
    });
  };

  // Shared real-audio playback state across Ensembles & Repertoire
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [playbackState, setPlaybackState] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [totalSec, setTotalSec] = useState(0);

  useEffect(() => {
    return () => {
      classicalAudioPlayer.stop();
    };
  }, []);

  const handleChangeLargerVocalSingerCount = (nextCount: number) => {
    const clamped = Math.max(MIN_LARGER_VOCAL_SINGERS, Math.min(MAX_LARGER_VOCAL_SINGERS, nextCount));
    setLargerVocalSingerCount(clamped);
  };

  const handlePlayTrack = (trackId: string, audioUrl: string, _discipline: Discipline) => {
    setActiveTrackId(trackId);
    setPlaybackProgress(0);
    setElapsedSec(0);
    setTotalSec(0);

    void classicalAudioPlayer.playTrack(trackId, audioUrl, {
      onStateChange: (state) => {
        if (state === 'stopped') {
          setPlaybackState('idle');
          setActiveTrackId(null);
          setPlaybackProgress(0);
          setElapsedSec(0);
        } else if (state === 'error') {
          setPlaybackState('error');
        } else {
          setPlaybackState(state);
        }
      },
      onProgress: (pct, elapsed, total) => {
        setPlaybackProgress(pct);
        setElapsedSec(elapsed);
        setTotalSec(total);
      },
      onComplete: () => {
        setPlaybackState('idle');
        setActiveTrackId(null);
        setPlaybackProgress(0);
      },
    });
  };

  const handleStopAudio = () => {
    classicalAudioPlayer.stop();
  };

  const handleNavigatePage = (page: 'home' | 'roster', sectionId?: string) => {
    setActivePage(page);
    if (page === 'roster') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pruneShortlistForPathway = (
    nextPathway: ProgramPathway | 'custom',
    ensembleName: string,
    byoComposition?: { hasVocalist: boolean; hasInstrumental: boolean }
  ) => {
    setShortlist((prev) => {
      if (prev.length === 0) return prev;

      const removed: string[] = [];
      const kept = prev.filter((piece) => {
        if (nextPathway === 'instrumental') {
          if (piece.suitability === 'vocal-only') {
            removed.push(piece.title);
            return false;
          }
          return true;
        }
        if (nextPathway === 'vocal') {
          if (piece.suitability === 'instrumental-only') {
            removed.push(piece.title);
            return false;
          }
          return true;
        }
        if (byoComposition) {
          if (byoComposition.hasVocalist && !byoComposition.hasInstrumental && piece.suitability === 'instrumental-only') {
            removed.push(piece.title);
            return false;
          }
          if (!byoComposition.hasVocalist && piece.suitability === 'vocal-only') {
            removed.push(piece.title);
            return false;
          }
        }
        return true;
      });

      if (removed.length > 0) {
        const pathwayLabel =
          nextPathway === 'instrumental'
            ? 'Instrumental Ensemble'
            : nextPathway === 'vocal'
              ? 'Classical Vocal Ensemble'
              : 'Build-Your-Own Ensemble';
        setPrunedNotice({
          ensembleName,
          pathwayLabel,
          removedTitles: removed,
        });
      }

      return kept;
    });
  };

  const handleSelectProgramPathway = (nextPathway: ProgramPathway | null) => {
    if (nextPathway === null) {
      setProgramPathway(null);
      return;
    }

    setProgramPathway(nextPathway);
    setHasConfirmedEnsemble(true);

    const matchingEnsembles = PROGRAM_ENSEMBLES.filter((e) => e.pathway === nextPathway);
    const currentStillMatches = matchingEnsembles.some((e) => e.id === selectedBookingEnsembleId);
    const nextEnsemble = currentStillMatches
      ? PROGRAM_ENSEMBLES.find((e) => e.id === selectedBookingEnsembleId)!
      : matchingEnsembles[0];

    if (nextEnsemble) {
      setSelectedBookingEnsembleId(nextEnsemble.id);
      pruneShortlistForPathway(nextPathway, nextEnsemble.name);
    }
  };

  const handleSelectBookingEnsemble = (
    nextId: BookingEnsembleId,
    byoComposition?: { hasVocalist: boolean; hasInstrumental: boolean }
  ) => {
    const config = PROGRAM_ENSEMBLES.find((e) => e.id === nextId);
    if (!config) return;

    setSelectedBookingEnsembleId(nextId);
    setProgramPathway(config.pathway);
    setHasConfirmedEnsemble(true);

    const matchingShowcase = ENSEMBLES.find((e) => e.bookingId === nextId);
    if (matchingShowcase) {
      setSelectedShowcaseId(matchingShowcase.id);
    }

    pruneShortlistForPathway(config.pathway, config.name, byoComposition);
  };

  const handleSelectFromShowcase = (showcaseId: EnsembleOption['id']) => {
    setSelectedShowcaseId(showcaseId);
    const showcase = ENSEMBLES.find((e) => e.id === showcaseId);
    if (showcase) {
      handleSelectBookingEnsemble(showcase.bookingId);
    }
  };

  const handleToggleShortlist = (piece: RepertoirePiece) => {
    setShortlist((prev) => {
      const exists = prev.some((item) => item.id === piece.id);
      if (exists) {
        return prev.filter((item) => item.id !== piece.id);
      }
      return [...prev, piece];
    });
  };

  const handleRemoveShortlist = (id: string) => {
    setShortlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBookMusician = (musician: RosterMusician) => {
    setRequestedMusician(musician);

    if (musician.discipline === 'Classical Voice') {
      handleSelectBookingEnsemble('vocalist-piano');
    } else if (musician.discipline === 'Brass') {
      handleSelectBookingEnsemble(
        musician.instruments.toLowerCase().includes('trumpet') ? 'brass-woodwind-piano' : 'brass-quintet'
      );
    } else {
      handleSelectBookingEnsemble('string-solo');
    }

    handleNavigatePage('home', 'booking');
  };

  return (
    <div className="min-h-screen bg-[#070606] text-[#FAF8F5]">
      <Navbar
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        shortlistCount={shortlist.length}
      />

      {activePage === 'roster' ? (
        <main>
          <RosterPage
            onBookMusician={handleBookMusician}
            onGoToBooking={() => handleNavigatePage('home', 'booking')}
            onBackHome={() => handleNavigatePage('home', 'top')}
          />
        </main>
      ) : (
        <main>
          <HeroSection />
          <EnsembleShowcase
            selectedEnsembleId={selectedShowcaseId}
            onSelectEnsemble={handleSelectFromShowcase}
            activeTrackId={activeTrackId}
            playbackState={playbackState}
            playbackProgress={playbackProgress}
            elapsedSec={elapsedSec}
            totalSec={totalSec}
            onPlayTrack={handlePlayTrack}
            onStopAudio={handleStopAudio}
          />
          <RepertoireLibrary
            programPathway={programPathway}
            onSelectProgramPathway={handleSelectProgramPathway}
            selectedBookingEnsembleId={selectedBookingEnsembleId}
            onSelectBookingEnsemble={handleSelectBookingEnsemble}
            largerVocalSingerCount={largerVocalSingerCount}
            onChangeLargerVocalSingerCount={handleChangeLargerVocalSingerCount}
            hasConfirmedEnsemble={hasConfirmedEnsemble}
            prunedNotice={prunedNotice}
            onDismissPrunedNotice={() => setPrunedNotice(null)}
            shortlist={shortlist}
            onToggleShortlist={handleToggleShortlist}
            requestMixedGenre={requestMixedGenre}
            onToggleMixedGenre={handleToggleMixedGenre}
            mixedGenreStyles={mixedGenreStyles}
            onToggleMixedGenreStyle={handleToggleMixedGenreStyle}
            activeTrackId={activeTrackId}
            playbackState={playbackState}
            playbackProgress={playbackProgress}
            elapsedSec={elapsedSec}
            totalSec={totalSec}
            onPlayTrack={handlePlayTrack}
            onStopAudio={handleStopAudio}
          />
          <EventsAndProof />
          <BookingSection
            programPathway={programPathway}
            onSelectProgramPathway={handleSelectProgramPathway}
            selectedBookingEnsembleId={selectedBookingEnsembleId}
            onSelectBookingEnsemble={handleSelectBookingEnsemble}
            largerVocalSingerCount={largerVocalSingerCount}
            onChangeLargerVocalSingerCount={handleChangeLargerVocalSingerCount}
            hasConfirmedEnsemble={hasConfirmedEnsemble}
            prunedNotice={prunedNotice}
            onDismissPrunedNotice={() => setPrunedNotice(null)}
            shortlist={shortlist}
            onRemoveShortlist={handleRemoveShortlist}
            requestMixedGenre={requestMixedGenre}
            onToggleMixedGenre={handleToggleMixedGenre}
            mixedGenreStyles={mixedGenreStyles}
            onToggleMixedGenreStyle={handleToggleMixedGenreStyle}
            requestedMusician={requestedMusician}
            onClearRequestedMusician={() => setRequestedMusician(null)}
          />
        </main>
      )}

      <FaqAndFooter onNavigatePage={handleNavigatePage} />
    </div>
  );
}
