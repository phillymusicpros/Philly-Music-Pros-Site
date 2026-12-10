import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Info,
  Mail,
  Minus,
  Plus,
  UploadCloud,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  clearAccessToken,
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  DriveAuthExpiredError,
  DriveWorkspaceOverview,
  listDriveBookingOverview,
  syncBookingRequestToGoogleDrive,
} from '../services/googleDriveBookings';
import {
  BookingSubmissionRecord,
  loadBookingSubmissions,
  MonthOrganizationMode,
  resolveBookingMonthInfo,
  saveBookingSubmission,
  updateBookingSubmissionSync,
} from '../utils/bookingRecords';
import {
  DriveSyncConfirmModal,
  GoogleDriveSyncPanel,
  GoogleSignInButton,
} from './GoogleDriveSyncPanel';
import {
  AFM_LOCAL_77_WEBSITE_URL,
  AGMA_WEBSITE_URL,
  BookingEnsembleId,
  BRASS_OR_WOODWIND_CHOICES,
  BUILD_YOUR_OWN_INSTRUMENTS,
  BYO_ADDED_HOUR_PER_PLAYER,
  BYO_ADDED_PLAYER_FIRST_HR,
  BYO_FIRST_PLAYER_RATE,
  CARTAGE_POLICY_SUMMARY,
  CLASSICAL_VOCALIST_TYPES,
  evaluateBookingNotice,
  LOCAL_77_CARTAGE_SOURCE_URL,
  MAX_BUILD_YOUR_OWN_PLAYERS,
  MAX_LARGER_VOCAL_SINGERS,
  MIN_LARGER_VOCAL_SINGERS,
  MIXED_GENRE_STATEMENT,
  MIXED_GENRE_STYLES,
  PERFORMANCE_BREAK_SCHEDULES,
  PROGRAM_ENSEMBLES,
  ProgramPathway,
  REGIONS,
  RepertoirePiece,
  RosterMusician,
  STRING_DUO_PIANO_CHOICES,
  STRING_SOLO_CHOICES,
  VOCAL_VOICE_PARTS,
} from '../data/musicData';
import type { PrunedNotice } from '../App';

interface BookingSectionProps {
  programPathway: ProgramPathway | 'custom' | null;
  onSelectProgramPathway: (pathway: ProgramPathway | null) => void;
  selectedBookingEnsembleId: BookingEnsembleId;
  onSelectBookingEnsemble: (
    id: BookingEnsembleId,
    byoComposition?: { hasVocalist: boolean; hasInstrumental: boolean }
  ) => void;
  largerVocalSingerCount: number;
  onChangeLargerVocalSingerCount: (count: number) => void;
  hasConfirmedEnsemble: boolean;
  prunedNotice: PrunedNotice | null;
  onDismissPrunedNotice: () => void;
  shortlist: RepertoirePiece[];
  onRemoveShortlist: (id: string) => void;
  requestMixedGenre: boolean;
  onToggleMixedGenre: (enabled: boolean) => void;
  mixedGenreStyles: string[];
  onToggleMixedGenreStyle: (style: string) => void;
  requestedMusician: RosterMusician | null;
  onClearRequestedMusician: () => void;
}

const EVENT_TYPES = [
  'Wedding Ceremony & Cocktail Hour',
  'Wedding Ceremony Only',
  'Corporate Gala / Museum Reception',
  'Private Party / Anniversary',
  'Proposal / Intimate Concert',
  'Memorial / Sacred Service',
];

const QUARTET_PLAYER_SLOTS = ['Violin I', 'Violin II', 'Viola', 'Cello'] as const;

const DEFAULT_LARGER_VOCAL_SEATS = [
  'Soprano',
  'Soprano',
  'Mezzo-Soprano / Alto',
  'Tenor',
  'Baritone / Bass',
  'Mezzo-Soprano / Alto',
  'Tenor',
  'Baritone / Bass',
];

export function BookingSection({
  onSelectProgramPathway,
  selectedBookingEnsembleId,
  onSelectBookingEnsemble,
  largerVocalSingerCount,
  onChangeLargerVocalSingerCount,
  hasConfirmedEnsemble,
  prunedNotice,
  onDismissPrunedNotice,
  shortlist,
  onRemoveShortlist,
  requestMixedGenre,
  onToggleMixedGenre,
  mixedGenreStyles,
  onToggleMixedGenreStyle,
  requestedMusician,
  onClearRequestedMusician,
}: BookingSectionProps) {
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [hours, setHours] = useState<number>(2);
  const [regionId, setRegionId] = useState<string>(REGIONS[0].id);
  const [outdoorLargeEvent, setOutdoorLargeEvent] = useState(false);

  // Sub-options for specific standard combinations
  const [brassOrWoodwindChoice, setBrassOrWoodwindChoice] = useState(BRASS_OR_WOODWIND_CHOICES[0]);
  const [stringDuoPianoChoice, setStringDuoPianoChoice] = useState(STRING_DUO_PIANO_CHOICES[2]);
  const [stringSoloChoice, setStringSoloChoice] = useState(STRING_SOLO_CHOICES[0]);
  const [unaccompaniedStringPlayers, setUnaccompaniedStringPlayers] = useState<string[]>([
    'Violin I',
    'Cello',
  ]);
  const [soloVocalistVoice, setSoloVocalistVoice] = useState<string>('Soprano');
  const [duoVocalistVoices, setDuoVocalistVoices] = useState<string[]>(['Soprano', 'Tenor']);
  const [trioMaleVoice, setTrioMaleVoice] = useState<'Tenor' | 'Baritone'>('Baritone');
  const [largerVocalSeats, setLargerVocalSeats] = useState<string[]>(DEFAULT_LARGER_VOCAL_SEATS);

  // Build-Your-Own state (default: Violin + Cello = 2 players)
  const [byoCounts, setByoCounts] = useState<Record<string, number>>({
    violin: 1,
    cello: 1,
  });
  const [showUnionCartageGuide, setShowUnionCartageGuide] = useState(false);
  const [activeBreakPopup, setActiveBreakPopup] = useState<'instrumentalists' | 'singers' | null>(null);

  useEffect(() => {
    if (!activeBreakPopup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveBreakPopup(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBreakPopup]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venueName, setVenueName] = useState('');
  const [customSong, setCustomSong] = useState('');
  const [notes, setNotes] = useState('');
  const [additionalComments, setAdditionalComments] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Google Drive & Monthly Spreadsheet Integration State
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isLoadingOverview, setIsLoadingOverview] = useState(false);
  const [organizationMode, setOrganizationMode] = useState<MonthOrganizationMode>('submission');
  const [submissions, setSubmissions] = useState<BookingSubmissionRecord[]>(() => loadBookingSubmissions());
  const [driveOverview, setDriveOverview] = useState<DriveWorkspaceOverview | null>(null);
  const [pendingConfirmRecords, setPendingConfirmRecords] = useState<BookingSubmissionRecord[]>([]);

  const refreshDriveOverview = useCallback(async (explicitToken?: string) => {
    const token = explicitToken || (await getAccessToken());
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsLoadingOverview(true);
    setSyncError(null);
    try {
      const overview = await listDriveBookingOverview(token);
      setDriveOverview(overview);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        clearAccessToken();
        setNeedsAuth(true);
        setAuthError(err.message);
      } else {
        setSyncError(err instanceof Error ? err.message : 'Could not load Google Drive folders.');
      }
    } finally {
      setIsLoadingOverview(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, token) => {
        setDriveUser(authedUser);
        setNeedsAuth(false);
        setAuthError(null);
        void refreshDriveOverview(token);
      },
      (existingUser) => {
        setDriveUser(existingUser);
        setNeedsAuth(true);
      }
    );
    return unsubscribe;
  }, [refreshDriveOverview]);

  const handleGoogleSignIn = async () => {
    setIsLoggingIn(true);
    setAuthError(null);
    setSyncError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setDriveUser(res.user);
        setNeedsAuth(false);
        await refreshDriveOverview(res.accessToken);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleSignOut = async () => {
    await logout();
    setDriveUser(null);
    setNeedsAuth(true);
    setDriveOverview(null);
  };

  const handleConfirmDriveSync = async () => {
    if (pendingConfirmRecords.length === 0) return;
    const token = await getAccessToken();
    if (!token) {
      setPendingConfirmRecords([]);
      setNeedsAuth(true);
      setAuthError('Please sign in with Google to save booking requests to Google Drive.');
      return;
    }

    setIsSyncing(true);
    setSyncError(null);
    try {
      let latestList = submissions;
      for (const rec of pendingConfirmRecords) {
        const driveSync = await syncBookingRequestToGoogleDrive(token, rec, organizationMode);
        latestList = updateBookingSubmissionSync(rec.refCode, driveSync);
      }
      setSubmissions(latestList);
      setPendingConfirmRecords([]);
      await refreshDriveOverview(token);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        clearAccessToken();
        setNeedsAuth(true);
        setAuthError(err.message);
      } else {
        setSyncError(err instanceof Error ? err.message : 'Failed to save booking requests to Google Drive.');
      }
      setPendingConfirmRecords([]);
    } finally {
      setIsSyncing(false);
    }
  };

  const ensembleConfig = useMemo(
    () => PROGRAM_ENSEMBLES.find((e) => e.id === selectedBookingEnsembleId) || PROGRAM_ENSEMBLES[0],
    [selectedBookingEnsembleId]
  );

  const isBuildYourOwn = selectedBookingEnsembleId === 'build-your-own';
  const isLargerVocalEnsemble = selectedBookingEnsembleId === 'larger-vocal-ensemble';

  // Compute Build-Your-Own totals, constraints, and itemized AFM Local 77 cartage fees
  const byoSummary = useMemo(() => {
    let totalPlayers = 0;
    let vocalists = 0;
    let instrumentalists = 0;
    let cartageTotal = 0;
    const selectedLineItems: Array<{
      id: string;
      name: string;
      count: number;
      unitCartage: number;
      lineCartage: number;
      unionRuleLabel: string;
    }> = [];

    for (const inst of BUILD_YOUR_OWN_INSTRUMENTS) {
      const count = byoCounts[inst.id] || 0;
      if (count <= 0) continue;
      totalPlayers += count;
      if (inst.isVocalist) {
        vocalists += count;
      } else {
        instrumentalists += count;
      }
      const lineCartage = count * inst.cartageFee;
      cartageTotal += lineCartage;
      selectedLineItems.push({
        id: inst.id,
        name: inst.name,
        count,
        unitCartage: inst.cartageFee,
        lineCartage,
        unionRuleLabel: inst.unionRuleLabel,
      });
    }

    const soloUnaccompaniedVocalist = vocalists === 1 && instrumentalists === 0;
    const twoUnaccompaniedVocalists = vocalists === 2 && instrumentalists === 0;

    const firstHourRate =
      totalPlayers === 0
        ? 0
        : BYO_FIRST_PLAYER_RATE + Math.max(0, totalPlayers - 1) * BYO_ADDED_PLAYER_FIRST_HR;
    const additionalHourRate = totalPlayers * BYO_ADDED_HOUR_PER_PLAYER;

    return {
      totalPlayers,
      vocalists,
      instrumentalists,
      cartageTotal,
      selectedLineItems,
      soloUnaccompaniedVocalist,
      twoUnaccompaniedVocalists,
      firstHourRate,
      additionalHourRate,
      instrumentationSummary:
        selectedLineItems.length > 0
          ? selectedLineItems.map((i) => (i.count > 1 ? `${i.count}× ${i.name}` : i.name)).join(' · ')
          : 'No musicians selected yet',
    };
  }, [byoCounts]);

  const region = useMemo(
    () => REGIONS.find((r) => r.id === regionId) || REGIONS[0],
    [regionId]
  );

  // Effective musician count & pricing
  const effectiveEnsemblePricing = useMemo(() => {
    if (isBuildYourOwn) {
      return {
        label: `Build Your Own Ensemble (${byoSummary.totalPlayers} ${
          byoSummary.totalPlayers === 1 ? 'Musician' : 'Musicians'
        })`,
        instrumentation: byoSummary.instrumentationSummary,
        baseFirstHour: byoSummary.firstHourRate,
        additionalHour: byoSummary.additionalHourRate,
        cartageFee: byoSummary.cartageTotal,
      };
    }

    if (isLargerVocalEnsemble) {
      const activeSeats = largerVocalSeats.slice(0, largerVocalSingerCount);
      const firstHr =
        BYO_FIRST_PLAYER_RATE + Math.max(0, largerVocalSingerCount - 1) * BYO_ADDED_PLAYER_FIRST_HR;
      const addHr = largerVocalSingerCount * BYO_ADDED_HOUR_PER_PLAYER;
      return {
        label: `Larger Unaccompanied Vocal Ensemble (${largerVocalSingerCount} Singers À La Carte)`,
        instrumentation: `${activeSeats.join(' · ')} (Unaccompanied Choral Works Split to Max 8 Notes)`,
        baseFirstHour: firstHr,
        additionalHour: addHr,
        cartageFee: 0,
      };
    }

    if (selectedBookingEnsembleId === 'string-combo-unaccompanied') {
      const count = Math.max(2, Math.min(3, unaccompaniedStringPlayers.length));
      return {
        label: `${ensembleConfig.name} (${count} Players)`,
        instrumentation: unaccompaniedStringPlayers.join(' · '),
        baseFirstHour: count === 3 ? 760 : 560,
        additionalHour: count === 3 ? 375 : 250,
        cartageFee: 0,
      };
    }

    let subDetail = ensembleConfig.instrumentation;
    if (selectedBookingEnsembleId === 'brass-woodwind-piano') {
      subDetail = `${brassOrWoodwindChoice} · Collaborative Piano`;
    } else if (selectedBookingEnsembleId === 'brass-woodwind-solo') {
      subDetail = `Solo Unaccompanied ${brassOrWoodwindChoice}`;
    } else if (selectedBookingEnsembleId === 'string-duo-piano') {
      subDetail = stringDuoPianoChoice;
    } else if (selectedBookingEnsembleId === 'string-solo') {
      subDetail = stringSoloChoice;
    } else if (selectedBookingEnsembleId === 'vocalist-piano') {
      subDetail = `${soloVocalistVoice} (Classical Vocalist) · Collaborative Pianist / Keyboardist`;
    } else if (selectedBookingEnsembleId === 'vocal-duo-piano') {
      const duoSummary =
        duoVocalistVoices.length === 1
          ? `2× ${duoVocalistVoices[0]}`
          : duoVocalistVoices.join(' & ');
      subDetail = `${duoSummary} · Collaborative Pianist`;
    } else if (selectedBookingEnsembleId === 'unaccompanied-vocal-trio') {
      subDetail = `Soprano · Mezzo-Soprano · ${trioMaleVoice} (Unaccompanied Trio)`;
    }

    return {
      label: ensembleConfig.name,
      instrumentation: subDetail,
      baseFirstHour: ensembleConfig.baseFirstHour,
      additionalHour: ensembleConfig.additionalHour,
      cartageFee: 0,
    };
  }, [
    isBuildYourOwn,
    isLargerVocalEnsemble,
    largerVocalSingerCount,
    largerVocalSeats,
    byoSummary,
    selectedBookingEnsembleId,
    unaccompaniedStringPlayers,
    ensembleConfig,
    brassOrWoodwindChoice,
    stringDuoPianoChoice,
    stringSoloChoice,
    soloVocalistVoice,
    duoVocalistVoices,
    trioMaleVoice,
  ]);

  const estimate = useMemo(() => {
    const base = effectiveEnsemblePricing.baseFirstHour;
    const extraHoursCost = Math.max(0, hours - 1) * effectiveEnsemblePricing.additionalHour;
    const cartage = effectiveEnsemblePricing.cartageFee;
    const travel = region.travelFee;
    const total = base + extraHoursCost + cartage + travel;
    return { base, extraHoursCost, cartage, travel, total };
  }, [effectiveEnsemblePricing, hours, region]);

  const noticeEval = useMemo(
    () => evaluateBookingNotice(eventDate, selectedBookingEnsembleId),
    [eventDate, selectedBookingEnsembleId]
  );

  const activeModeTab: 'instrumental' | 'vocal' | 'custom' =
    ensembleConfig.pathway === 'custom'
      ? 'custom'
      : ensembleConfig.pathway === 'vocal'
        ? 'vocal'
        : 'instrumental';

  const instrumentalOptions = useMemo(
    () => PROGRAM_ENSEMBLES.filter((e) => e.pathway === 'instrumental'),
    []
  );
  const vocalOptions = useMemo(
    () => PROGRAM_ENSEMBLES.filter((e) => e.pathway === 'vocal'),
    []
  );

  const handleToggleUnaccompaniedStringSlot = (slot: string) => {
    setUnaccompaniedStringPlayers((prev) => {
      const exists = prev.includes(slot);
      if (exists) {
        if (prev.length <= 2) return prev;
        return prev.filter((s) => s !== slot);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slot];
      }
      return [...prev, slot];
    });
  };

  const handleToggleDuoVoice = (voice: string) => {
    setDuoVocalistVoices((prev) => {
      if (prev.includes(voice)) {
        if (prev.length <= 1) return prev;
        return prev.filter((v) => v !== voice);
      }
      if (prev.length >= 2) {
        return [prev[1], voice];
      }
      return [...prev, voice];
    });
  };

  const handleToggleByoVocalCheckbox = (instrumentId: string, currentlyChecked: boolean) => {
    handleUpdateByoCount(instrumentId, currentlyChecked ? -100 : 1);
  };

  const handleUpdateSeatVoice = (seatIndex: number, voice: string) => {
    setLargerVocalSeats((prev) => prev.map((v, i) => (i === seatIndex ? voice : v)));
  };

  const handleUpdateByoCount = (instrumentId: string, delta: number) => {
    setByoCounts((prev) => {
      const currentTotal = Object.values(prev).reduce((sum, n) => sum + n, 0);
      const currentVal = prev[instrumentId] || 0;
      const nextVal = Math.max(0, currentVal + delta);

      if (delta > 0 && currentTotal >= MAX_BUILD_YOUR_OWN_PLAYERS) {
        return prev;
      }

      const next = { ...prev, [instrumentId]: nextVal };
      if (nextVal === 0) {
        delete next[instrumentId];
      }

      const nextVocals = BUILD_YOUR_OWN_INSTRUMENTS.filter((i) => i.isVocalist).reduce(
        (sum, i) => sum + (next[i.id] || 0),
        0
      );
      const nextInsts = BUILD_YOUR_OWN_INSTRUMENTS.filter((i) => !i.isVocalist).reduce(
        (sum, i) => sum + (next[i.id] || 0),
        0
      );
      onSelectBookingEnsemble('build-your-own', {
        hasVocalist: nextVocals > 0,
        hasInstrumental: nextInsts > 0,
      });
      if (errors.byoRule) {
        setErrors((e) => ({ ...e, byoRule: '' }));
      }

      return next;
    });
  };

  const handleQuickAddAccompanimentToByo = (instId: 'acoustic-piano' | 'portable-keyboard') => {
    handleUpdateByoCount(instId, 1);
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!eventDate) {
      nextErrors.eventDate = 'Please select your event date.';
    }
    if (isBuildYourOwn) {
      if (byoSummary.totalPlayers === 0) {
        nextErrors.byoRule = 'Please add at least 1 instrument to your Build-Your-Own ensemble.';
      } else if (byoSummary.totalPlayers > MAX_BUILD_YOUR_OWN_PLAYERS) {
        nextErrors.byoRule = `Build-Your-Own ensembles are capped at ${MAX_BUILD_YOUR_OWN_PLAYERS} musicians total.`;
      } else if (byoSummary.soloUnaccompaniedVocalist) {
        nextErrors.byoRule =
          'Solo vocalist is never offered unaccompanied. Please add Piano/Keyboard or another instrument.';
      } else if (byoSummary.twoUnaccompaniedVocalists) {
        nextErrors.byoRule =
          'Vocal duos require Piano/Keyboard or instrumental accompaniment (unaccompanied vocal groups start at 3 voices).';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildInquiryText = (refCode: string) => {
    const songs =
      shortlist.length > 0
        ? shortlist.map((s) => `${s.title} (${s.composerOrArtist})`).join(', ')
        : 'Open to recommendations';

    const byoCartageDetail =
      isBuildYourOwn && byoSummary.cartageTotal > 0
        ? byoSummary.selectedLineItems
            .filter((item) => item.lineCartage > 0)
            .map((item) => `${item.count}× ${item.name} (+$${item.lineCartage} ${item.unionRuleLabel})`)
            .join('; ')
        : 'None ($0)';

    return [
      `Philly Music Pros — Booking Inquiry (${refCode})`,
      ...(requestedMusician
        ? [`Requested Roster Musician: ${requestedMusician.name} (${requestedMusician.instruments})`]
        : []),
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Event Type: ${eventType}`,
      `Date: ${eventDate}`,
      `Timeline Status: ${noticeEval.repertoireModeLabel}`,
      `Venue: ${venueName || 'TBD'} (${region.label})`,
      `Ensemble: ${effectiveEnsemblePricing.label}`,
      `Instrumentation: ${effectiveEnsemblePricing.instrumentation}`,
      `Duration: ${hours} ${hours === 1 ? 'Hour' : 'Hours'}`,
      `AFM Local 77 Cartage Fees: $${estimate.cartage} (${byoCartageDetail})`,
      `Outdoors 100+ Guests Sound Consultation: ${
        outdoorLargeEvent
          ? 'Yes — event is outdoors with 100+ guests (client will discuss during consultation with Philly Music Pros and consult own set-up crew regarding sound system, microphones, PA, etc.)'
          : 'No (Indoor or under 100 guests; acoustic performance)'
      }`,
      `Estimated Investment: $${estimate.total.toLocaleString()}`,
      `Repertoire Selections (${noticeEval.allowCustomProgramSubmission ? 'Custom Program' : 'PMP/Ensemble Curated Reference'}): ${songs}`,
      `Mixed-Genre Program Request: ${
        requestMixedGenre
          ? `Yes (${mixedGenreStyles.length > 0 ? mixedGenreStyles.join(', ') : 'Jazz / Musical Theatre / Contemporary — discuss details'})`
          : 'Classical program only'
      }`,
      `Custom Song Request: ${customSong || 'None'}`,
      `Timing & Logistics Notes: ${notes || 'None'}`,
      `Additional Comments & Requested Attire: ${additionalComments || 'Standard concert black attire'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!hasConfirmedEnsemble) {
      onSelectBookingEnsemble(
        selectedBookingEnsembleId,
        isBuildYourOwn
          ? {
              hasVocalist: byoSummary.vocalists > 0,
              hasInstrumental: byoSummary.instrumentalists > 0,
            }
          : undefined
      );
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const refCode = `PMP-${randomSuffix}`;
    const summaryText = buildInquiryText(refCode);

    const songs =
      shortlist.length > 0
        ? shortlist.map((s) => `${s.title} (${s.composerOrArtist})`).join(', ')
        : 'Open to recommendations';

    const byoCartageDetail =
      isBuildYourOwn && byoSummary.cartageTotal > 0
        ? byoSummary.selectedLineItems
            .filter((item) => item.lineCartage > 0)
            .map((item) => `${item.count}× ${item.name} (+$${item.lineCartage} ${item.unionRuleLabel})`)
            .join('; ')
        : 'None ($0)';

    const record: BookingSubmissionRecord = {
      refCode,
      submittedAtIso: new Date().toISOString(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventType,
      eventDate,
      regionLabel: region.label,
      venueName: venueName.trim(),
      ensembleLabel: effectiveEnsemblePricing.label,
      instrumentation: effectiveEnsemblePricing.instrumentation,
      hours,
      outdoorLargeEvent,
      baseRate: estimate.base,
      extraHoursCost: estimate.extraHoursCost,
      cartageFee: estimate.cartage,
      cartageDetail: byoCartageDetail,
      travelFee: estimate.travel,
      estimatedTotal: estimate.total,
      noticeModeLabel: noticeEval.repertoireModeLabel,
      requestedMusicianText: requestedMusician
        ? `${requestedMusician.name} (${requestedMusician.instruments})`
        : '',
      requestMixedGenre,
      mixedGenreStyles: [...mixedGenreStyles],
      repertoireSelections: songs,
      customSong: customSong.trim(),
      notes: notes.trim(),
      additionalComments: additionalComments.trim(),
      formattedSummary: summaryText,
    };

    const updatedSubmissions = saveBookingSubmission(record);
    setSubmissions(updatedSubmissions);
    setSubmittedRef(refCode);
    setCopiedSummary(false);

    if (!needsAuth) {
      setPendingConfirmRecords([record]);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText(submittedRef));
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const mailtoHref = submittedRef
    ? `mailto:info@phillymusicpros.org?subject=${encodeURIComponent(
        `Booking Inquiry: ${effectiveEnsemblePricing.label} on ${eventDate} (${submittedRef})`
      )}&body=${encodeURIComponent(buildInquiryText(submittedRef))}`
    : '#';

  const submitButtonLabel =
    noticeEval.status === 'case-by-case' || noticeEval.status === 'byo-under-6-weeks'
      ? 'Submit Case-by-Case Inquiry'
      : 'Request Date & Formal Quote';

  return (
    <section id="booking" className="py-20 bg-[#0B0908] border-b border-[#C87D32]/20 relative overflow-hidden">
      <div className="violin-wood-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
            05. Interactive Ensemble Builder, Cartage &amp; Quote Estimator
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            Configure Your Ensemble &amp; Estimate Your Date
          </h2>
          <p className="text-base text-[#B8ACA2] leading-relaxed">
            Choose from our instrumental and vocal ensembles (including à la carte singers up to 8 voices) or build your
            own custom ensemble up to 12 musicians—with Philadelphia Musicians’ Union (AFM Local 77) cartage transparency
            and advance-notice timeline validation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Live Quote & Build-Your-Own Configurator */}
          <div className="lg:col-span-5 violin-surface border border-[#C87D32]/30 rounded-xl p-6 sm:p-7">
            <h3 className="font-display text-2xl font-semibold text-[#FAF8F5] mb-4">
              Live Performance Estimator
            </h3>

            {/* Pathway Mode Switcher */}
            <div className="mb-4">
              <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-2">
                1. Choose Ensemble Pathway
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#090707] border border-[#C87D32]/25 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    if (activeModeTab !== 'instrumental') {
                      onSelectBookingEnsemble(instrumentalOptions[0].id);
                    }
                  }}
                  className={`py-2 px-2 text-xs font-medium rounded-md transition-colors ${
                    activeModeTab === 'instrumental'
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-[#C9BEB4] hover:text-[#FAF8F5]'
                  }`}
                >
                  Instrumental
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (activeModeTab !== 'vocal') {
                      onSelectBookingEnsemble(vocalOptions[0].id);
                    }
                  }}
                  className={`py-2 px-2 text-xs font-medium rounded-md transition-colors ${
                    activeModeTab === 'vocal'
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-[#C9BEB4] hover:text-[#FAF8F5]'
                  }`}
                >
                  Vocal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectBookingEnsemble('build-your-own', {
                      hasVocalist: byoSummary.vocalists > 0,
                      hasInstrumental: byoSummary.instrumentalists > 0,
                    });
                  }}
                  className={`py-2 px-2 text-xs font-medium rounded-md transition-colors ${
                    activeModeTab === 'custom'
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-[#C9BEB4] hover:text-[#FAF8F5]'
                  }`}
                >
                  Build Your Own
                </button>
              </div>
            </div>

            {/* Ensemble Dropdown or Build-Your-Own Controls */}
            {!isBuildYourOwn ? (
              <div className="mb-5 space-y-3">
                <div>
                  <label htmlFor="est-ensemble" className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-2">
                    2. Select Ensemble Configuration
                  </label>
                  <select
                    id="est-ensemble"
                    value={selectedBookingEnsembleId}
                    onChange={(e) => onSelectBookingEnsemble(e.target.value as BookingEnsembleId)}
                    className="w-full bg-[#090707] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                  >
                    {(activeModeTab === 'vocal' ? vocalOptions : instrumentalOptions).map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.id === 'larger-vocal-ensemble'
                          ? `Larger Vocal Ensemble (${largerVocalSingerCount} Singers À La Carte) — $${
                              BYO_FIRST_PLAYER_RATE + (largerVocalSingerCount - 1) * BYO_ADDED_PLAYER_FIRST_HR
                            } 1st hr`
                          : `${item.name} — $${item.baseFirstHour} 1st hr`}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[#E29B4B] mt-1.5">{effectiveEnsemblePricing.instrumentation}</p>
                  {ensembleConfig.requiresAccompanimentNote && (
                    <p className="text-xs text-[#B8ACA2] mt-1">
                      Note: Solo vocalists are never offered unaccompanied and always include piano/keyboard.
                    </p>
                  )}
                </div>

                {/* Quick Larger Vocal Ensemble Question inside Vocal mode */}
                {activeModeTab === 'vocal' && !isLargerVocalEnsemble && (
                  <div className="bg-[#090707] border border-[#C87D32]/20 rounded-lg p-3 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#C9BEB4]">
                      Want a larger unaccompanied vocal ensemble (5–8 singers à la carte)?
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectBookingEnsemble('larger-vocal-ensemble')}
                      className="px-2.5 py-1.5 text-xs font-semibold bg-[#1D1510] hover:bg-[#B91C1C] text-[#E29B4B] hover:text-white border border-[#C87D32]/35 rounded shrink-0 transition-colors"
                    >
                      Add Up to 8
                    </button>
                  </div>
                )}

                {/* Larger Unaccompanied Vocal Ensemble À La Carte Builder (5 to 8 singers, +1 at a time) */}
                {isLargerVocalEnsemble && (
                  <div className="bg-[#090707] border border-[#DC2626]/50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#E29B4B] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        Add Singers À La Carte (5–8 Singers)
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onChangeLargerVocalSingerCount(largerVocalSingerCount - 1)}
                          disabled={largerVocalSingerCount <= MIN_LARGER_VOCAL_SINGERS}
                          aria-label="Remove one singer"
                          className="w-6 h-6 rounded border border-[#C87D32]/35 flex items-center justify-center text-[#FAF8F5] disabled:opacity-30 hover:border-[#E29B4B]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold text-[#FAF8F5] tabular-nums w-16 text-center">
                          {largerVocalSingerCount} / {MAX_LARGER_VOCAL_SINGERS}
                        </span>
                        <button
                          type="button"
                          onClick={() => onChangeLargerVocalSingerCount(largerVocalSingerCount + 1)}
                          disabled={largerVocalSingerCount >= MAX_LARGER_VOCAL_SINGERS}
                          aria-label="Add one singer à la carte"
                          className="w-6 h-6 rounded border border-[#C87D32]/35 flex items-center justify-center text-[#FAF8F5] disabled:opacity-30 hover:border-[#E29B4B] hover:bg-[#B91C1C]/40"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#B8ACA2] leading-relaxed">
                      Each added singer adds +$190 (1st hr) and +$125/hr (additional hours). Repertoire is curated from
                      unaccompanied works splitting to at most 8 parts.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {Array.from({ length: largerVocalSingerCount }).map((_, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-[11px] text-[#8E8278] tabular-nums w-14 shrink-0">
                            Singer {idx + 1}
                          </span>
                          <select
                            value={largerVocalSeats[idx]}
                            onChange={(e) => handleUpdateSeatVoice(idx, e.target.value)}
                            aria-label={`Voice part for singer ${idx + 1}`}
                            className="w-full bg-[#120E0B] border border-[#C87D32]/25 rounded px-2 py-1 text-xs text-[#FAF8F5]"
                          >
                            {VOCAL_VOICE_PARTS.map((vp) => (
                              <option key={vp} value={vp}>
                                {vp}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Classical Vocalists Listed Separately as Checkboxes for Vocalist & Piano */}
                {selectedBookingEnsembleId === 'vocalist-piano' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5">
                      Select Classical Vocalist Voice Type (+ Collaborative Piano)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {CLASSICAL_VOCALIST_TYPES.map((voice) => {
                        const checked = soloVocalistVoice === voice;
                        return (
                          <label
                            key={voice}
                            className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#1D120E] border-[#E29B4B] text-[#FAF8F5]'
                                : 'bg-[#090707] border-[#C87D32]/20 text-[#B8ACA2] hover:text-[#FAF8F5]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => setSoloVocalistVoice(voice)}
                              className="accent-[#B91C1C] w-3.5 h-3.5 rounded"
                            />
                            <span>{voice}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Classical Vocalists Listed Separately as Checkboxes for Vocal Duo & Piano */}
                {selectedBookingEnsembleId === 'vocal-duo-piano' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5">
                      Select Vocalists (+ Collaborative Piano — Pick 2 or 1 for Same-Voice Duo)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {CLASSICAL_VOCALIST_TYPES.map((voice) => {
                        const checked = duoVocalistVoices.includes(voice);
                        return (
                          <label
                            key={voice}
                            className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#1D120E] border-[#E29B4B] text-[#FAF8F5]'
                                : 'bg-[#090707] border-[#C87D32]/20 text-[#B8ACA2] hover:text-[#FAF8F5]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleDuoVoice(voice)}
                              className="accent-[#B91C1C] w-3.5 h-3.5 rounded"
                            />
                            <span>{voice}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Trio Male Voice Choice (Tenor or Baritone) */}
                {selectedBookingEnsembleId === 'unaccompanied-vocal-trio' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5">
                      Male Voice Selection (Soprano · Mezzo · Male Voice)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Tenor', 'Baritone'] as const).map((voice) => (
                        <button
                          key={voice}
                          type="button"
                          onClick={() => setTrioMaleVoice(voice)}
                          className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors ${
                            trioMaleVoice === voice
                              ? 'bg-[#1D120E] border-[#E29B4B] text-[#FAF8F5]'
                              : 'bg-[#090707] border-[#C87D32]/25 text-[#B8ACA2] hover:text-[#FAF8F5]'
                          }`}
                        >
                          Soprano · Mezzo · {voice}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sub-selectors for specific standard instrumental combinations */}
                {ensembleConfig.supportsSoloSubSelect === 'brass-woodwind' && (
                  <div>
                    <label
                      htmlFor="est-bw-instrument"
                      className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5"
                    >
                      Choose Brass or Woodwind Instrument
                    </label>
                    <select
                      id="est-bw-instrument"
                      value={brassOrWoodwindChoice}
                      onChange={(e) => setBrassOrWoodwindChoice(e.target.value)}
                      className="w-full bg-[#090707] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3 py-2 text-xs sm:text-sm text-[#FAF8F5]"
                    >
                      {BRASS_OR_WOODWIND_CHOICES.map((inst) => (
                        <option key={inst} value={inst}>
                          {inst}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {ensembleConfig.supportsSoloSubSelect === 'string-duo-piano' && (
                  <div>
                    <label
                      htmlFor="est-str-duo-piano"
                      className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5"
                    >
                      Choose 2 String Quartet Players + Piano
                    </label>
                    <select
                      id="est-str-duo-piano"
                      value={stringDuoPianoChoice}
                      onChange={(e) => setStringDuoPianoChoice(e.target.value)}
                      className="w-full bg-[#090707] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3 py-2 text-xs sm:text-sm text-[#FAF8F5]"
                    >
                      {STRING_DUO_PIANO_CHOICES.map((combo) => (
                        <option key={combo} value={combo}>
                          {combo}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {ensembleConfig.supportsSoloSubSelect === 'string-solo' && (
                  <div>
                    <label
                      htmlFor="est-str-solo"
                      className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5"
                    >
                      Choose Solo String Instrument
                    </label>
                    <select
                      id="est-str-solo"
                      value={stringSoloChoice}
                      onChange={(e) => setStringSoloChoice(e.target.value)}
                      className="w-full bg-[#090707] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3 py-2 text-xs sm:text-sm text-[#FAF8F5]"
                    >
                      {STRING_SOLO_CHOICES.map((solo) => (
                        <option key={solo} value={solo}>
                          {solo}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {ensembleConfig.supportsSoloSubSelect === 'string-combo-unaccompanied' && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-1.5">
                      Select 2 or 3 Unaccompanied String Quartet Players
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {QUARTET_PLAYER_SLOTS.map((slot) => {
                        const checked = unaccompaniedStringPlayers.includes(slot);
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleToggleUnaccompaniedStringSlot(slot)}
                            className={`px-3 py-2 text-xs font-medium rounded-md border text-left transition-colors ${
                              checked
                                ? 'bg-[#1D120E] border-[#E29B4B] text-[#FAF8F5]'
                                : 'bg-[#090707] border-[#C87D32]/20 text-[#B8ACA2] hover:text-[#FAF8F5]'
                            }`}
                          >
                            {checked ? '✓ ' : '+ '}
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-[#B8ACA2] mt-1.5">
                      Pick 2 players ($560 1st hr) or 3 players ($760 1st hr). For all 4 players, select String Quartet.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Build Your Own Custom Configurator (Max 12 Musicians + AFM Local 77 Cartage) */
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#B8ACA2]">
                    2. Build Your Own Instruments
                  </span>
                  <span className="text-xs font-semibold text-[#E29B4B] tabular-nums">
                    {byoSummary.totalPlayers} / {MAX_BUILD_YOUR_OWN_PLAYERS} Musicians Max
                  </span>
                </div>
                <p className="text-xs text-[#B8ACA2] mb-3 leading-relaxed">
                  Add up to 12 players ($380 1st player + $190 each added player for 1st hr; +$125/hr per player
                  thereafter). Percussion, harp, double bass, cello, and portable keyboard add published Philadelphia
                  Musicians’ Union (AFM Local 77) cartage fees.
                </p>

                {byoSummary.soloUnaccompaniedVocalist && (
                  <div className="mb-3 bg-[#1E1010] border border-[#DC2626] rounded-lg p-3 text-xs">
                    <p className="font-semibold text-[#F87171] mb-1">
                      Solo Vocalist Never Offered Unaccompanied
                    </p>
                    <p className="text-[#FAF8F5]/90 mb-2">
                      A single classical vocalist must be paired with Piano/Keyboard or another accompanying instrument.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAddAccompanimentToByo('acoustic-piano')}
                        className="px-2.5 py-1.5 bg-[#B91C1C] hover:bg-[#DC2626] text-white font-semibold rounded"
                      >
                        + Add Venue Pianist ($0 cartage)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAddAccompanimentToByo('portable-keyboard')}
                        className="px-2.5 py-1.5 bg-[#1D1510] border border-[#C87D32]/40 text-[#E29B4B] font-semibold rounded"
                      >
                        + Add Portable Keyboard (+$50 cartage)
                      </button>
                    </div>
                  </div>
                )}

                {byoSummary.twoUnaccompaniedVocalists && (
                  <div className="mb-3 bg-[#1E1010] border border-[#DC2626]/70 rounded-lg p-3 text-xs">
                    <p className="font-semibold text-[#F87171] mb-1">Vocal Duo Requires Accompaniment</p>
                    <p className="text-[#FAF8F5]/90">
                      Unaccompanied vocal ensembles start at 3 voices (Trio). Please add Piano or a 3rd voice.
                    </p>
                  </div>
                )}

                {errors.byoRule && <p className="text-xs text-[#F87171] mb-2">{errors.byoRule}</p>}

                <div className="max-h-72 overflow-y-auto pr-1 space-y-1.5 border border-[#C87D32]/20 rounded-lg p-2.5 bg-[#090707]">
                  {BUILD_YOUR_OWN_INSTRUMENTS.map((inst) => {
                    const count = byoCounts[inst.id] || 0;
                    const atCap = byoSummary.totalPlayers >= MAX_BUILD_YOUR_OWN_PLAYERS;
                    return (
                      <div
                        key={inst.id}
                        className="flex items-center justify-between gap-2 py-1.5 px-2 rounded hover:bg-[#140F0C] border-b border-[#C87D32]/10 last:border-b-0"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          {inst.isVocalist && (
                            <input
                              id={`byo-voice-${inst.id}`}
                              type="checkbox"
                              checked={count > 0}
                              disabled={count === 0 && atCap}
                              onChange={() => handleToggleByoVocalCheckbox(inst.id, count > 0)}
                              className="mt-0.5 accent-[#B91C1C] w-3.5 h-3.5 rounded shrink-0 cursor-pointer"
                            />
                          )}
                          <div className="min-w-0">
                            {inst.isVocalist ? (
                              <label
                                htmlFor={`byo-voice-${inst.id}`}
                                className="block text-xs font-medium text-[#FAF8F5] truncate cursor-pointer"
                              >
                                {inst.name}
                              </label>
                            ) : (
                              <p className="text-xs font-medium text-[#FAF8F5] truncate">{inst.name}</p>
                            )}
                            <p className="text-[11px] text-[#B8ACA2] truncate">
                              {inst.category}
                              {inst.cartageFee > 0 ? (
                                <span className="text-[#E29B4B] tabular-nums">
                                  {' '}
                                  · +${inst.cartageFee} Local 77 Cartage
                                </span>
                              ) : (
                                ''
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleUpdateByoCount(inst.id, -1)}
                            disabled={count === 0}
                            aria-label={`Remove ${inst.name}`}
                            className="w-6 h-6 rounded border border-[#C87D32]/30 flex items-center justify-center text-[#FAF8F5] disabled:opacity-30 hover:border-[#E29B4B]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold tabular-nums text-[#FAF8F5]">
                            {count}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateByoCount(inst.id, 1)}
                            disabled={atCap}
                            aria-label={`Add ${inst.name}`}
                            className="w-6 h-6 rounded border border-[#C87D32]/30 flex items-center justify-center text-[#FAF8F5] disabled:opacity-30 hover:border-[#E29B4B] hover:bg-[#B91C1C]/40"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Hours Selector + AFM Local 77 & AGMA Break Disclosure */}
            <div className="mb-5">
              <span className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-2">
                Performance Duration
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHours(h)}
                    className={`py-2.5 text-sm font-medium rounded-md transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] ${
                      hours === h
                        ? 'bg-[#B91C1C] text-white'
                        : 'bg-[#090707] text-[#C9BEB4] border border-[#C87D32]/25 hover:text-[#FAF8F5]'
                    }`}
                  >
                    {h} {h === 1 ? 'Hr' : 'Hrs'}
                  </button>
                ))}
              </div>

              <div className="mt-2.5 space-y-2 text-[11px] text-[#B8ACA2] leading-relaxed">
                <p>
                  <strong className="text-[#C9BEB4]">Mandated Performance Breaks:</strong> Breaks are mandated
                  differently for instrumentalists (
                  <a
                    href={AFM_LOCAL_77_WEBSITE_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="text-[#E29B4B] hover:underline underline-offset-2"
                  >
                    Philadelphia Musicians’ Union · AFM Local 77-274
                  </a>
                  ) and classical singers (
                  <a
                    href={AGMA_WEBSITE_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="text-[#E29B4B] hover:underline underline-offset-2"
                  >
                    AGMA · American Guild of Musical Artists
                  </a>
                  ). Click below to view each group’s mandatory breaks by performance length:
                </p>
                <div className="flex flex-col items-start gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveBreakPopup('instrumentalists')}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2 text-left"
                  >
                    <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    View mandated breaks for instrumentalists (AFM Local 77-274)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBreakPopup('singers')}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2 text-left"
                  >
                    <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    View mandated breaks for singers (AGMA)
                  </button>
                </div>
              </div>
            </div>

            {/* Region */}
            <div className="mb-5">
              <label htmlFor="est-region" className="block text-xs uppercase tracking-wider text-[#B8ACA2] mb-2">
                Venue Region
              </label>
              <select
                id="est-region"
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
                className="w-full bg-[#090707] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label} ({r.travelFee === 0 ? 'No Travel Fee' : `+$${r.travelFee} Travel`})
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#B8ACA2] mt-1.5">{region.venuesExample}</p>
            </div>

            {/* Outdoor 100+ Guests Sound Consultation Checkbox (No PMP Amplification Offered) */}
            <div className="mb-5">
              <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-lg bg-[#090707] border border-[#C87D32]/25 hover:border-[#C87D32]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={outdoorLargeEvent}
                  onChange={(e) => setOutdoorLargeEvent(e.target.checked)}
                  className="mt-0.5 accent-[#B91C1C] w-4 h-4 rounded shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#FAF8F5] leading-relaxed">
                  My event is outdoors with 100+ guests
                  <span className="block text-xs text-[#B8ACA2] mt-1">
                    Philly Music Pros is not equipped to offer instrument or vocal amplification. I understand I will
                    need to discuss acoustic projection during my consultation with Philly Music Pros, as well as
                    consult with my own set-up crew regarding whether we are bringing a suitable sound system and
                    microphones, PA, etc.
                  </span>
                </span>
              </label>
            </div>

            {/* Breakdown */}
            <div className="pt-5 border-t border-[#C87D32]/25 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 text-[#C9BEB4]">
                <div>
                  <span>{effectiveEnsemblePricing.label} (First Hour + 30-Min Arrival)</span>
                  {ensembleConfig.rateNote && !isBuildYourOwn && (
                    <span className="block text-xs text-[#E29B4B] mt-0.5">{ensembleConfig.rateNote}</span>
                  )}
                </div>
                <span className="tabular-nums shrink-0">${estimate.base.toLocaleString()}</span>
              </div>

              {hours > 1 && (
                <div className="flex justify-between text-[#C9BEB4]">
                  <span>
                    Additional {hours - 1} {hours - 1 === 1 ? 'Hour' : 'Hours'} (@ $
                    {effectiveEnsemblePricing.additionalHour}/hr)
                  </span>
                  <span className="tabular-nums">${estimate.extraHoursCost.toLocaleString()}</span>
                </div>
              )}

              {estimate.cartage > 0 && (
                <div className="flex justify-between text-[#E29B4B]">
                  <span>AFM Local 77 Union Instrument Cartage</span>
                  <span className="tabular-nums">+${estimate.cartage.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-[#C9BEB4]">
                <span>Regional Travel ({region.label})</span>
                <span className="tabular-nums">{estimate.travel === 0 ? 'Included' : `$${estimate.travel}`}</span>
              </div>

              <div className="pt-3 mt-3 border-t border-[#C87D32]/25 flex items-baseline justify-between">
                <span className="text-base font-semibold text-[#FAF8F5]">Estimated Investment</span>
                <span className="font-display text-4xl font-semibold text-[#E29B4B] tabular-nums">
                  ${estimate.total.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Transparent Union Cartage Schedule Explanation */}
            <div className="mt-5 pt-4 border-t border-[#C87D32]/20">
              <button
                type="button"
                onClick={() => setShowUnionCartageGuide((prev) => !prev)}
                className="flex items-center justify-between w-full text-left text-xs font-semibold text-[#E29B4B] hover:text-[#FAF8F5]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  What are Union Cartage Fees (AFM Local 77) &amp; Why Do They Apply?
                </span>
                <span>{showUnionCartageGuide ? 'Hide' : 'Read Schedule'}</span>
              </button>

              {showUnionCartageGuide && (
                <div className="mt-3 p-3.5 rounded-lg bg-[#090707] border border-[#C87D32]/25 text-xs text-[#C9BEB4] space-y-2 leading-relaxed">
                  <p>{CARTAGE_POLICY_SUMMARY}</p>
                  <div className="grid grid-cols-1 gap-1 pt-1 text-[11px] text-[#E29B4B] tabular-nums">
                    <span>· Concert Harp: +$100</span>
                    <span>· Timpani (First 2 Drums): +$70 (+$20 add’l drum)</span>
                    <span>· Portable Digital Keyboard ($25) + Amplifier ($25): +$50</span>
                    <span>· Drum Set: +$30</span>
                    <span>· Concert Marimba, Vibraphone, Chimes, or Bass Drum: +$25</span>
                    <span>· Double Bass, Cello, or Misc. Hand Percussion: +$15</span>
                  </div>
                  <a
                    href={LOCAL_77_CARTAGE_SOURCE_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FAF8F5] hover:text-[#E29B4B] underline underline-offset-2 pt-1"
                  >
                    View Philadelphia Musicians’ Union Local 77 Wage Scale (Rule 8)
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Booking Inquiry Form or Confirmation Receipt */}
          <div className="lg:col-span-7 bg-[#0E0A08] border border-[#C87D32]/25 rounded-xl p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-[#E29B4B] mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#DC2626] shrink-0" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest font-semibold">
                    Booking Request Prepared · Ref {submittedRef}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F5] mb-3">
                  Thank You, {fullName}
                </h3>
                <p className="text-sm sm:text-base text-[#C9BEB4] leading-relaxed mb-6">
                  Your performance request for{' '}
                  <strong className="text-[#FAF8F5]">
                    {requestedMusician
                      ? `${requestedMusician.name} · ${effectiveEnsemblePricing.label}`
                      : effectiveEnsemblePricing.label}
                  </strong>{' '}
                  on <strong className="text-[#FAF8F5] tabular-nums">{eventDate}</strong> (estimated at{' '}
                  <strong className="text-[#E29B4B] tabular-nums">${estimate.total.toLocaleString()}</strong>) is ready.
                  Click below to send it directly to <span className="text-[#FAF8F5]">info@phillymusicpros.org</span>{' '}
                  or copy your formatted summary.
                </p>

                <pre className="bg-[#070606] border border-[#C87D32]/20 rounded-lg p-4 text-xs text-[#C9BEB4] whitespace-pre-wrap font-sans leading-relaxed mb-6">
                  {buildInquiryText(submittedRef)}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    target="_top"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send to info@phillymusicpros.org
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#FAF8F5] bg-[#1A130F] hover:bg-[#251B16] border border-[#C87D32]/30 rounded-md transition-colors"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {copiedSummary ? 'Copied Summary' : 'Copy Summary'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-3 text-sm font-medium text-[#B8ACA2] hover:text-[#FAF8F5] transition-colors"
                  >
                    Edit Details
                  </button>
                </div>

                {/* Google Drive Folder & Monthly Spreadsheet Status Box */}
                {(() => {
                  const activeRec = submissions.find((s) => s.refCode === submittedRef);
                  if (!activeRec) return null;
                  const targetMonth = resolveBookingMonthInfo(activeRec, organizationMode);
                  return (
                    <div className="mt-6 bg-[#090707] border border-[#C87D32]/30 rounded-lg p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold">
                          Google Drive Archive · Booking Requests / {targetMonth.folderName}
                        </p>
                      </div>

                      {activeRec.driveSync ? (
                        <div className="space-y-2.5">
                          <p className="text-xs text-[#FAF8F5]/90 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-[#E29B4B] shrink-0" aria-hidden="true" />
                            Saved to Google Drive folder <strong>{activeRec.driveSync.monthFolderName}</strong> and
                            added to monthly spreadsheet <strong>{activeRec.driveSync.spreadsheetName}</strong>.
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            <a
                              href={activeRec.driveSync.monthFolderUrl}
                              target="_top"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FAF8F5] bg-[#1A130F] border border-[#C87D32]/35 hover:border-[#E29B4B] rounded-md"
                            >
                              <FolderOpen className="w-3.5 h-3.5 text-[#E29B4B]" aria-hidden="true" />
                              Open Month Folder
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                            <a
                              href={activeRec.driveSync.spreadsheetUrl}
                              target="_top"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md"
                            >
                              <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                              Open Monthly Spreadsheet
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ) : needsAuth ? (
                        <div className="space-y-3">
                          <p className="text-xs text-[#C9BEB4] leading-relaxed">
                            Your booking request is queued for <strong className="text-[#FAF8F5]">{targetMonth.folderName}</strong>.
                            Sign in with Google to save this request to the <strong className="text-[#FAF8F5]">Booking Requests</strong>{' '}
                            Google Drive folder and append it to <strong className="text-[#FAF8F5]">{targetMonth.spreadsheetName}</strong>.
                          </p>
                          <GoogleSignInButton
                            onClick={handleGoogleSignIn}
                            disabled={isLoggingIn}
                            label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                          />
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-xs text-[#C9BEB4] leading-relaxed">
                            Ready to save to Google Drive inside <strong className="text-[#FAF8F5]">Booking Requests / {targetMonth.folderName}</strong>{' '}
                            and populate <strong className="text-[#FAF8F5]">{targetMonth.spreadsheetName}</strong>.
                          </p>
                          <button
                            type="button"
                            disabled={isSyncing}
                            onClick={() => setPendingConfirmRecords([activeRec])}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors disabled:opacity-60"
                          >
                            <UploadCloud className="w-4 h-4" aria-hidden="true" />
                            Save Request to Google Drive &amp; Monthly Sheet
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#C87D32]/20">
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">Event &amp; Program Submission</h3>
                  <span className="text-xs text-[#E29B4B] tabular-nums">
                    {effectiveEnsemblePricing.label} · {hours} {hours === 1 ? 'Hr' : 'Hrs'} · $
                    {estimate.total.toLocaleString()}
                  </span>
                </div>

                {/* Unconfirmed Main-Page Program Pathway Check */}
                {!hasConfirmedEnsemble && shortlist.length > 0 && (
                  <div className="bg-[#18100C] border border-[#E29B4B]/60 rounded-lg p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#E29B4B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold">
                          Confirm Which Sort of Ensemble You Want
                        </p>
                        <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1">
                          You added {shortlist.length}{' '}
                          {shortlist.length === 1 ? 'piece' : 'pieces'} directly from the library. Selecting an{' '}
                          <strong className="text-[#FAF8F5]">Instrumental Ensemble</strong> deletes all strictly vocal
                          pieces from your program, and selecting a{' '}
                          <strong className="text-[#FAF8F5]">Vocalist (Piano &amp; Vocal)</strong> deletes all
                          strictly instrumental pieces.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProgramPathway('instrumental')}
                        className="px-3 py-2 text-xs font-semibold bg-[#B91C1C] hover:bg-[#DC2626] text-white rounded-md transition-colors"
                      >
                        Confirm Instrumental Ensemble
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProgramPathway('vocal')}
                        className="px-3 py-2 text-xs font-semibold bg-[#1D1510] hover:bg-[#2A1D15] text-[#E29B4B] border border-[#C87D32]/40 rounded-md transition-colors"
                      >
                        Switch to Vocalist &amp; Piano Pathway
                      </button>
                    </div>
                  </div>
                )}

                {/* Pruned Pieces Feedback inside Booking Form */}
                {prunedNotice && (
                  <div className="bg-[#18100C] border border-[#DC2626]/55 rounded-lg p-3.5 flex items-start justify-between gap-3">
                    <div className="text-xs text-[#FAF8F5]/90">
                      <span className="font-semibold text-[#E29B4B] uppercase tracking-wider block mb-0.5">
                        Incompatible Selections Removed for {prunedNotice.ensembleName}
                      </span>
                      Removed: <span className="text-[#E29B4B]">{prunedNotice.removedTitles.join(', ')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={onDismissPrunedNotice}
                      aria-label="Dismiss pruned notice"
                      className="text-[#B8ACA2] hover:text-[#FAF8F5] p-1 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Automatically Entered Musician Request Banner */}
                {requestedMusician && (
                  <div className="bg-[#18100C] border border-[#DC2626]/55 rounded-lg p-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <UserCheck className="w-5 h-5 text-[#E29B4B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold">
                          Musician Request Entered: {requestedMusician.name}
                        </p>
                        <p className="text-xs sm:text-sm text-[#FAF8F5]/90 mt-1">
                          {requestedMusician.title} ({requestedMusician.instruments}). Please complete the details
                          about your event below so we can confirm availability.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClearRequestedMusician}
                      aria-label={`Remove ${requestedMusician.name} request`}
                      className="text-[#B8ACA2] hover:text-[#FAF8F5] p-1 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Cartage Disclosure Inside Booking Form */}
                <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4">
                  <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold mb-1">
                    Union Cartage Notice (Philadelphia AFM Local 77-274)
                  </p>
                  <p className="text-xs text-[#C9BEB4] leading-relaxed">
                    {CARTAGE_POLICY_SUMMARY}{' '}
                    {isBuildYourOwn && estimate.cartage > 0 ? (
                      <strong className="text-[#E29B4B] tabular-nums">
                        Current selection cartage: +${estimate.cartage.toLocaleString()} (
                        {byoSummary.selectedLineItems
                          .filter((i) => i.lineCartage > 0)
                          .map((i) => `${i.count}× ${i.name}: +$${i.lineCartage}`)
                          .join(', ')}
                        ).
                      </strong>
                    ) : (
                      <span>
                        Current selection cartage: <strong className="text-[#FAF8F5]">$0</strong>.
                      </span>
                    )}
                  </p>
                </div>

                {/* Shortlisted Repertoire Preview */}
                {shortlist.length > 0 && (
                  <div className="bg-[#090707] border border-[#C87D32]/20 rounded-lg p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <p className="text-xs uppercase tracking-wider text-[#E29B4B]">
                        Attached Program Selections ({shortlist.length})
                      </p>
                      {!noticeEval.allowCustomProgramSubmission && eventDate && (
                        <span className="text-[11px] text-[#E29B4B]">
                          Shared as inspiration · PMP &amp; Ensemble curate final program
                        </span>
                      )}
                    </div>
                    <div className="divide-y divide-[#C87D32]/10">
                      {shortlist.map((song) => (
                        <div key={song.id} className="py-1.5 flex items-center justify-between gap-3 text-xs">
                          <span className="text-[#FAF8F5]">
                            {song.title} <span className="text-[#B8ACA2]">— {song.composerOrArtist}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveShortlist(song.id)}
                            aria-label={`Remove ${song.title} from setlist`}
                            className="text-[#B8ACA2] hover:text-[#DC2626] p-1"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Your Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      placeholder="Jordan & Taylor Reed"
                      className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                    />
                    {errors.fullName && <p className="text-xs text-[#F87171] mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Email Address <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                    />
                    {errors.email && <p className="text-xs text-[#F87171] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-event-type" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Occasion Type
                    </label>
                    <select
                      id="booking-event-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-date" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Event Date <span className="text-[#DC2626]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="booking-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => {
                          setEventDate(e.target.value);
                          if (errors.eventDate) setErrors((prev) => ({ ...prev, eventDate: '' }));
                        }}
                        className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                      />
                    </div>
                    {errors.eventDate && <p className="text-xs text-[#F87171] mt-1">{errors.eventDate}</p>}
                  </div>
                </div>

                {/* Advance Notice Evaluation Panel (4 / 5 / 6-Week Rules) */}
                <div
                  className={`rounded-lg p-3.5 border text-xs leading-relaxed ${
                    noticeEval.status === 'case-by-case' || noticeEval.status === 'byo-under-6-weeks'
                      ? 'bg-[#1D1010] border-[#DC2626]/65 text-[#FAF8F5]/95'
                      : noticeEval.status === 'curated-4-week'
                        ? 'bg-[#18120B] border-[#E29B4B]/60 text-[#FAF8F5]/95'
                        : 'bg-[#090707] border-[#C87D32]/25 text-[#C9BEB4]'
                  }`}
                >
                  <p className="font-semibold text-[#E29B4B] mb-1">{noticeEval.headline}</p>
                  <p>{noticeEval.detail}</p>
                  {noticeEval.status === 'byo-under-6-weeks' && (
                    <button
                      type="button"
                      onClick={() => onSelectBookingEnsemble('string-quartet')}
                      className="mt-2 px-3 py-1.5 bg-[#B91C1C] hover:bg-[#DC2626] text-white font-semibold rounded"
                    >
                      Switch to String Quartet (Honored at 4-Week Notice)
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-venue" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Venue Name &amp; City
                    </label>
                    <input
                      id="booking-venue"
                      type="text"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder="e.g., Kimmel Center / Glen Foerd / Princeton"
                      className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(215) 555-0194"
                      className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                    />
                  </div>
                </div>

                {/* Mixed-Genre Program Statement & Interactive Option */}
                <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 space-y-3">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold mb-1">
                      Mixed-Genre Program Option (Advance Notice)
                    </p>
                    <p className="text-xs text-[#C9BEB4] leading-relaxed">{MIXED_GENRE_STATEMENT}</p>
                  </div>

                  <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={requestMixedGenre}
                      onChange={(e) => onToggleMixedGenre(e.target.checked)}
                      className="mt-0.5 accent-[#B91C1C] w-4 h-4 rounded shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-medium text-[#FAF8F5]">
                      I would like to request a mixed-genre program (subject to advance notice)
                    </span>
                  </label>

                  <div className="flex flex-wrap gap-2 pl-6">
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
                </div>

                <div>
                  <label htmlFor="booking-custom-song" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                    Specific Classical Work, Mixed-Genre Piece, Aria, or Custom Transcription (Optional)
                  </label>
                  <input
                    id="booking-custom-song"
                    type="text"
                    value={customSong}
                    onChange={(e) => setCustomSong(e.target.value)}
                    placeholder="Specific movement, sacred hymn, jazz standard, Broadway tune, or opera aria request"
                    className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                    Ceremony Timing, Indoor/Outdoor Setting, or Questions
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your ceremony start time, venue acoustics, arrival timing (default 30 min prior), or planner contact..."
                    className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-comments" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                    Additional Comments (Including Requested Attire for the Musicians)
                  </label>
                  <textarea
                    id="booking-comments"
                    rows={3}
                    value={additionalComments}
                    onChange={(e) => setAdditionalComments(e.target.value)}
                    placeholder="Standard is concert black attire. Specify here if your event requires more formal or conservative attire for instrumentalists or singers, or share any additional comments..."
                    className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none focus:ring-1 focus:ring-[#E29B4B]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    {submitButtonLabel}
                  </button>

                  <p className="text-xs text-[#B8ACA2]">
                    Direct inquiries also welcome at{' '}
                    <a
                      href="mailto:info@phillymusicpros.org"
                      target="_top"
                      className="text-[#E29B4B] hover:underline underline-offset-2"
                    >
                      info@phillymusicpros.org
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        <GoogleDriveSyncPanel
          user={driveUser}
          needsAuth={needsAuth}
          isLoggingIn={isLoggingIn}
          authError={authError}
          syncError={syncError}
          isSyncing={isSyncing}
          isLoadingOverview={isLoadingOverview}
          organizationMode={organizationMode}
          onChangeOrganizationMode={setOrganizationMode}
          submissions={submissions}
          driveOverview={driveOverview}
          onSignIn={handleGoogleSignIn}
          onSignOut={handleGoogleSignOut}
          onRefreshOverview={() => {
            void refreshDriveOverview();
          }}
          onRequestSync={(records) => setPendingConfirmRecords(records)}
        />
      </div>

      {/* Mandatory Confirmation Dialog Before Mutating Google Drive / Spreadsheets */}
      <DriveSyncConfirmModal
        records={pendingConfirmRecords}
        organizationMode={organizationMode}
        isSyncing={isSyncing}
        onConfirm={() => {
          void handleConfirmDriveSync();
        }}
        onCancel={() => setPendingConfirmRecords([])}
      />

      {/* Pop-Up 1: Mandatory Breaks for Instrumentalists (AFM Local 77-274) */}
      {activeBreakPopup === 'instrumentalists' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="instrumental-breaks-modal-title"
          onClick={() => setActiveBreakPopup(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto violin-surface border border-[#C87D32]/40 rounded-xl p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C87D32]/25">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#E29B4B] font-semibold mb-1">
                  Philadelphia Musicians’ Union (AFM Local 77-274)
                </p>
                <h3
                  id="instrumental-breaks-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]"
                >
                  Mandated Breaks for Instrumentalists
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBreakPopup(null)}
                aria-label="Close instrumentalists breaks pop-up"
                className="p-1.5 rounded-md text-[#B8ACA2] hover:text-[#FAF8F5] hover:bg-[#1A130F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 text-xs sm:text-sm text-[#C9BEB4] leading-relaxed">
                Per the{' '}
                <strong className="text-[#FAF8F5]">Philadelphia Musicians’ Union (AFM Local 77-274)</strong> Wage Scale
                Book governing single engagements, instrumentalists receive{' '}
                <strong className="text-[#E29B4B]">no less than 40 minutes of cumulative break time</strong> per
                standard 4-hour engagement (scaling at ~10 minutes per hour), and{' '}
                <strong className="text-[#FAF8F5]">no continuous performance may exceed 90 minutes</strong> without an
                intermission or break. Break timing is coordinated seamlessly by the ensemble leader around your
                ceremony, prelude, and cocktail transitions.
              </div>

              <div className="space-y-2.5 pt-1">
                {PERFORMANCE_BREAK_SCHEDULES.map((item) => {
                  const isCurrentDuration = item.hours === hours;
                  return (
                    <div
                      key={item.hours}
                      className={`rounded-lg p-4 border transition-colors ${
                        isCurrentDuration
                          ? 'bg-[#18100C] border-[#E29B4B]/70'
                          : 'bg-[#090707] border-[#C87D32]/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-display text-lg font-semibold text-[#FAF8F5]">{item.label}</span>
                        {isCurrentDuration && (
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E29B4B]">
                            Selected Duration
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#FAF8F5]/90 leading-relaxed">
                        {item.afmInstrumentalBreak}
                      </p>
                      <p className="text-[11px] text-[#B8ACA2] mt-2">
                        <strong className="text-[#C9BEB4]">Typical Event Pacing:</strong> {item.typicalPacingExample}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#C87D32]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B8ACA2]">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={AFM_LOCAL_77_WEBSITE_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2"
                  >
                    philamusicians.org (AFM Local 77)
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={LOCAL_77_CARTAGE_SOURCE_URL}
                    target="_top"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2"
                  >
                    Local 77 Wage Scale Book
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBreakPopup(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md self-start sm:self-auto"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pop-Up 2: Mandatory Breaks for Singers (AGMA) */}
      {activeBreakPopup === 'singers' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="singer-breaks-modal-title"
          onClick={() => setActiveBreakPopup(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto violin-surface border border-[#DC2626]/45 rounded-xl p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C87D32]/25">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#F87171] font-semibold mb-1">
                  American Guild of Musical Artists (AGMA)
                </p>
                <h3
                  id="singer-breaks-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]"
                >
                  Mandated Breaks for Singers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBreakPopup(null)}
                aria-label="Close singers breaks pop-up"
                className="p-1.5 rounded-md text-[#B8ACA2] hover:text-[#FAF8F5] hover:bg-[#1A130F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="bg-[#090707] border border-[#DC2626]/30 rounded-lg p-4 text-xs sm:text-sm text-[#C9BEB4] leading-relaxed">
                Per the <strong className="text-[#FAF8F5]">American Guild of Musical Artists (AGMA)</strong>{' '}
                collective bargaining standards for classical vocalists, soloists, and choristers, singers are guaranteed
                an <strong className="text-[#E29B4B]">uninterrupted vocal rest period of 10 minutes per hour</strong>{' '}
                (and a mandatory 15–20 minute rest period no later than 90 accumulated minutes of work). To protect vocal
                health, AGMA rest periods are non-waivable and may be scheduled around spoken readings or staggered
                between soloists and ensemble voices.
              </div>

              <div className="space-y-2.5 pt-1">
                {PERFORMANCE_BREAK_SCHEDULES.map((item) => {
                  const isCurrentDuration = item.hours === hours;
                  return (
                    <div
                      key={item.hours}
                      className={`rounded-lg p-4 border transition-colors ${
                        isCurrentDuration
                          ? 'bg-[#18100C] border-[#E29B4B]/70'
                          : 'bg-[#090707] border-[#C87D32]/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-display text-lg font-semibold text-[#FAF8F5]">{item.label}</span>
                        {isCurrentDuration && (
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E29B4B]">
                            Selected Duration
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#FAF8F5]/90 leading-relaxed">{item.agmaVocalBreak}</p>
                      <p className="text-[11px] text-[#B8ACA2] mt-2">
                        <strong className="text-[#C9BEB4]">Typical Event Pacing:</strong> {item.typicalPacingExample}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#C87D32]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B8ACA2]">
                <a
                  href={AGMA_WEBSITE_URL}
                  target="_top"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2"
                >
                  musicalartists.org (AGMA)
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveBreakPopup(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md self-start sm:self-auto"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
