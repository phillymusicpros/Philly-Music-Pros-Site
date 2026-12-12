export type Discipline = 'Strings' | 'Brass' | 'Classical Voice';

export type ProgramPathway = 'instrumental' | 'vocal';

export type PieceSuitability = 'instrumental-only' | 'vocal-only' | 'both';

export type BookingEnsembleId =
  | 'string-quartet'
  | 'brass-quintet'
  | 'brass-woodwind-piano'
  | 'brass-woodwind-solo'
  | 'string-duo-piano'
  | 'string-combo-unaccompanied'
  | 'string-solo'
  | 'vocalist-piano'
  | 'vocal-duo-piano'
  | 'vocal-quartet-piano'
  | 'unaccompanied-vocal-trio'
  | 'unaccompanied-vocal-quartet'
  | 'unaccompanied-vocal-quintet'
  | 'larger-vocal-ensemble'
  | 'build-your-own';

export interface ProgramEnsembleConfig {
  id: BookingEnsembleId;
  pathway: ProgramPathway | 'custom';
  name: string;
  shortLabel: string;
  instrumentation: string;
  musicianCount: number;
  baseFirstHour: number;
  additionalHour: number;
  rateNote?: string;
  isFeaturedStandard: boolean;
  requiresAccompanimentNote?: boolean;
  supportsSoloSubSelect?: 'brass-woodwind' | 'string-solo' | 'string-duo-piano' | 'string-combo-unaccompanied';
}

export interface CartageInstrumentOption {
  id: string;
  name: string;
  category: 'Strings' | 'Brass & Woodwinds' | 'Harp & Keyboard' | 'Percussion' | 'Classical Voice';
  cartageFee: number;
  unionRuleLabel: string;
  isVocalist?: boolean;
  isAccompaniment?: boolean;
}

export interface EnsembleExtraSample {
  id: string;
  label: string;
  title: string;
  composer: string;
  audioUrl?: string;
  youtubeEmbedId?: string;
  credit: string;
  sourcePageUrl: string;
}

export interface EnsembleOption {
  id: 'quartet' | 'brass-quintet' | 'classical-singers' | 'trumpet-organ' | 'duo' | 'soloist';
  bookingId: BookingEnsembleId;
  pathway: ProgramPathway;
  discipline: Discipline;
  name: string;
  instrumentation: string;
  idealFor: string;
  guestCapacity: string;
  baseFirstHour: number;
  additionalHour: number;
  rateNote?: string;
  summary: string;
  sonicCharacter: string;
  sampleLabel?: string;
  sampleTitle: string;
  sampleComposer: string;
  sampleAudioUrl: string;
  sampleCredit: string;
  samplePageUrl: string;
  extraSamples?: EnsembleExtraSample[];
  image: string;
  imageAlt: string;
}

export type AccompanimentRequirement =
  | 'a-cappella'
  | 'piano-or-organ-required'
  | 'piano-or-organ-optional'
  | 'instrumental';

export type RepertoireCategory =
  | 'Baroque & Ceremonial'
  | 'Renaissance Sacred & Madrigals'
  | 'Classical & Romantic Choral / Chamber'
  | '20th-Century & Contemporary Choral'
  | 'Folk, Musical Theatre & Pop Choral'
  | 'Opera';

export type RepertoireVocalFormatTag =
  | 'Operatic Quartet · Needs Piano'
  | '4-Part Choral / Ensemble · Needs Piano or Organ'
  | 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)'
  | 'Unaccompanied Trio · 3 Voices'
  | '5-Voice A Cappella (Quintet · Split or Solo Over Choir)'
  | '6–8 Voice A Cappella (Up to 8 Notes Max)'
  | '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)'
  | '9-Voice A Cappella Double Choir (Build-Your-Own)'
  | 'Larger Accompanied Choral (5+ Singers + Piano/Organ)'
  | 'Mixed-Genre Stage / Pop Choral (SATB + Piano & Soloists)'
  | 'Vocal Solo / Duo · Needs Piano or Organ';

export interface RepertoirePiece {
  id: string;
  title: string;
  composerOrArtist: string;
  discipline: Discipline;
  suitability: PieceSuitability;
  suitableEnsembles: BookingEnsembleId[];
  vocalFormatTag?: RepertoireVocalFormatTag;
  accompanimentRequirement?: AccompanimentRequirement;
  accompanimentNote?: string;
  minSingers?: number;
  voiceCountNote?: string;
  eraLabel?: string;
  category: RepertoireCategory;
  moment: string;
  duration: string;
  ensembles: string;
  audioUrl: string;
  youtubeEmbedId?: string;
  audioCredit: string;
  sourcePageUrl: string;
}

export interface EventOccasion {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface GeneralReflectionItem {
  id: string;
  quote: string;
  hostContext: string;
  eventSetting: string;
  disciplineFocus: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RegionOption {
  id: string;
  label: string;
  travelFee: number;
  venuesExample: string;
}

export interface RosterMusician {
  id: string;
  name: string;
  title: string;
  discipline: Discipline;
  instruments: string;
  credentials: string;
  bio: string;
  headshotUrl: string;
  headshotAlt: string;
  videoUrl: string;
  videoPosterUrl: string;
  featuredWork: string;
  isTemplateSlot?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_violin_stage_1795630046910.jpg';
export const CELLO_BW_IMAGE = '/src/assets/images/bw_cello_dramatic_1795630046823.jpg';
export const QUARTET_IMAGE = '/src/assets/images/quartet_warm_wood_1795630047855.jpg';
export const DUO_IMAGE = '/src/assets/images/violin_cello_duo_1795630047927.jpg';
export const BRASS_QUINTET_IMAGE = '/src/assets/images/brass_quintet_stage_1795630501725.jpg';
export const SINGERS_STAGE_IMAGE = '/src/assets/images/classical_singers_stage_1795630501502.jpg';
export const BRASS_BW_IMAGE = '/src/assets/images/bw_brass_dramatic_1795630501910.jpg';

export const ROSTER_VIOLIN_HEADSHOT = '/src/assets/images/roster_violinist_headshot_1795631435366.jpg';
export const ROSTER_TRUMPET_HEADSHOT = '/src/assets/images/roster_trumpeter_headshot_1795631436015.jpg';
export const ROSTER_SOPRANO_HEADSHOT = '/src/assets/images/roster_soprano_headshot_1795631436700.jpg';

export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Philly+Music+Pros+Philadelphia+reviews';

export const MAX_BUILD_YOUR_OWN_PLAYERS = 12;
export const MAX_LARGER_VOCAL_SINGERS = 8;
export const MIN_LARGER_VOCAL_SINGERS = 5;
export const BYO_FIRST_PLAYER_RATE = 380;
export const BYO_ADDED_PLAYER_FIRST_HR = 190;
export const BYO_ADDED_HOUR_PER_PLAYER = 125;

// Published Philadelphia Musicians' Union (AFM Local 77-274) Rule 8 Cartage Reference
export const LOCAL_77_CARTAGE_SOURCE_URL =
  'https://philamusicians.org/wp-content/uploads/2024/11/Wage-Scale-Book-2024-2025-11.25.24.pdf';
export const AFM_LOCAL_77_WEBSITE_URL = 'https://philamusicians.org/';
export const AGMA_WEBSITE_URL = 'https://www.musicalartists.org/';

export interface PerformanceBreakRule {
  hours: number;
  label: string;
  afmInstrumentalBreak: string;
  agmaVocalBreak: string;
  typicalPacingExample: string;
}

export const PERFORMANCE_BREAK_SCHEDULES: PerformanceBreakRule[] = [
  {
    hours: 1,
    label: '1-Hour Engagement (60 Min)',
    afmInstrumentalBreak:
      '0–10 min break guideline (within AFM Local 77’s 90-minute maximum continuous play limit; 10 min/hr pro-rated).',
    agmaVocalBreak:
      '10 minutes of uninterrupted vocal rest within the hour (may occur between ceremony vows/readings or as a mid-hour pause).',
    typicalPacingExample: 'Single continuous 50–60 min concert/ceremony block, or two 25-min sets with a 10-min pause.',
  },
  {
    hours: 2,
    label: '2-Hour Engagement (120 Min)',
    afmInstrumentalBreak:
      'Minimum 20 minutes cumulative break time (10 min/hr); a break is required before reaching 90 consecutive minutes of playing.',
    agmaVocalBreak:
      '20 minutes total uninterrupted vocal rest (two 10-min hourly rests, or one 15–20 min rest no later than the 90-minute mark).',
    typicalPacingExample: 'Two 50-min sets with a 20-min break (or one 60-min ceremony/prelude + 20-min pause + 40-min cocktail set).',
  },
  {
    hours: 3,
    label: '3-Hour Engagement (180 Min)',
    afmInstrumentalBreak:
      'Minimum 30 minutes cumulative break time (10 min/hr), distributed by the ensemble leader across transitions; max 90 min continuous.',
    agmaVocalBreak:
      '30 minutes total uninterrupted vocal rest (10 min per hour, or staggered solo/chorus rests ensuring no continuous singing over 90 min).',
    typicalPacingExample: 'Three 50-min sets with two 15-min breaks, or two 75-min blocks separated by a 30-min intermission.',
  },
  {
    hours: 4,
    label: '4-Hour Engagement (240 Min)',
    afmInstrumentalBreak:
      'No less than 40 minutes of cumulative break time per 4-hour single engagement (AFM Local 77 Wage Scale Book), never exceeding 90 min without a break.',
    agmaVocalBreak:
      '40 minutes total uninterrupted vocal rest (10 min per hour, e.g., two 20-min intermissions or four 10-min rests; non-waivable under AGMA).',
    typicalPacingExample: 'Four 50-min sets with three 13–15 min breaks, or three musical blocks separated by two 20-min intermissions.',
  },
];

export const CARTAGE_POLICY_SUMMARY =
  'Under the published Rule 8 Cartage & Equipment Schedule of the Philadelphia Musicians’ Union (AFM Local 77-274), cartage fees reimburse musicians for safely transporting, loading, and moving heavy, oversized, or fragile concert instruments (such as a concert harp, timpani, percussion rigs, double bass, cello, or portable electronic keyboard/amplifier) to and from your venue. We list these exact union-published rates transparently with zero markup.';

export const CLASSICAL_VOCALIST_TYPES = ['Soprano', 'Mezzo-Soprano', 'Tenor', 'Baritone'] as const;

export const BUILD_YOUR_OWN_INSTRUMENTS: CartageInstrumentOption[] = [
  { id: 'violin', name: 'Violin', category: 'Strings', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'viola', name: 'Viola', category: 'Strings', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'cello', name: 'Cello', category: 'Strings', cartageFee: 15, unionRuleLabel: 'AFM Local 77 Rule 8 Cello Cartage (+$15)', isAccompaniment: true },
  { id: 'double-bass', name: 'Double Bass (String Bass)', category: 'Strings', cartageFee: 15, unionRuleLabel: 'AFM Local 77 Rule 8 String Bass Cartage (+$15)', isAccompaniment: true },
  { id: 'trumpet', name: 'Trumpet / Piccolo Trumpet', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'french-horn', name: 'French Horn', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'trombone', name: 'Trombone', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'tuba', name: 'Tuba', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'flute', name: 'Flute', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'oboe', name: 'Oboe / English Horn', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'clarinet', name: 'Clarinet', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'bassoon', name: 'Bassoon', category: 'Brass & Woodwinds', cartageFee: 0, unionRuleLabel: 'Standard carry-in ($0)', isAccompaniment: true },
  { id: 'acoustic-piano', name: 'Pianist (Venue Acoustic Piano)', category: 'Harp & Keyboard', cartageFee: 0, unionRuleLabel: 'Using venue grand/upright piano ($0)', isAccompaniment: true },
  { id: 'portable-keyboard', name: 'Keyboardist (Portable Digital Piano + Amp)', category: 'Harp & Keyboard', cartageFee: 50, unionRuleLabel: 'AFM Local 77 Portable Key ($25) + Amp ($25)', isAccompaniment: true },
  { id: 'harp', name: 'Harpist (Concert Pedal Harp)', category: 'Harp & Keyboard', cartageFee: 100, unionRuleLabel: 'AFM Local 77 Rule 8 Harp Cartage (+$100)', isAccompaniment: true },
  { id: 'percussion-misc', name: 'Percussionist (Misc. Hand / Orchestral Percussion)', category: 'Percussion', cartageFee: 15, unionRuleLabel: 'AFM Local 77 Misc. Percussion (+$15)', isAccompaniment: true },
  { id: 'percussion-mallet', name: 'Percussionist (Concert Marimba / Vibraphone / Chimes / Bass Drum)', category: 'Percussion', cartageFee: 25, unionRuleLabel: 'AFM Local 77 Concert Mallet/Chimes (+$25)', isAccompaniment: true },
  { id: 'percussion-drumset', name: 'Percussionist (Acoustic Drum Set)', category: 'Percussion', cartageFee: 30, unionRuleLabel: 'AFM Local 77 Drum Set Cartage (+$30)', isAccompaniment: true },
  { id: 'percussion-timpani', name: 'Percussionist (Timpani — Pair of 2 Drums)', category: 'Percussion', cartageFee: 70, unionRuleLabel: 'AFM Local 77 Timpani Cartage (+$70)', isAccompaniment: true },
  { id: 'vocalist-soprano', name: 'Soprano (Classical Vocalist)', category: 'Classical Voice', cartageFee: 0, unionRuleLabel: 'Solo voice must pair with Piano or Instrument', isVocalist: true },
  { id: 'vocalist-mezzo', name: 'Mezzo-Soprano (Classical Vocalist)', category: 'Classical Voice', cartageFee: 0, unionRuleLabel: 'Solo voice must pair with Piano or Instrument', isVocalist: true },
  { id: 'vocalist-tenor', name: 'Tenor (Classical Vocalist)', category: 'Classical Voice', cartageFee: 0, unionRuleLabel: 'Solo voice must pair with Piano or Instrument', isVocalist: true },
  { id: 'vocalist-baritone', name: 'Baritone (Classical Vocalist)', category: 'Classical Voice', cartageFee: 0, unionRuleLabel: 'Solo voice must pair with Piano or Instrument', isVocalist: true },
];

export const BRASS_OR_WOODWIND_CHOICES = [
  'Trumpet / Piccolo Trumpet',
  'French Horn',
  'Trombone',
  'Tuba',
  'Flute',
  'Oboe',
  'Clarinet',
  'Bassoon',
];

export const STRING_DUO_PIANO_CHOICES = [
  'Violin I & Violin II + Piano',
  'Violin & Viola + Piano',
  'Violin & Cello + Piano',
  'Viola & Cello + Piano',
  '2 Cellos + Piano',
];

export const STRING_SOLO_CHOICES = ['Solo Violin', 'Solo Viola', 'Solo Cello'];

export const VOCAL_VOICE_PARTS = ['Soprano', 'Mezzo-Soprano / Alto', 'Tenor', 'Baritone / Bass'] as const;

export const PROGRAM_ENSEMBLES: ProgramEnsembleConfig[] = [
  // Instrumental Pathway
  {
    id: 'string-quartet',
    pathway: 'instrumental',
    name: 'String Quartet',
    shortLabel: 'String Quartet (4)',
    instrumentation: '2 Violins · Viola · Cello',
    musicianCount: 4,
    baseFirstHour: 950,
    additionalHour: 500,
    isFeaturedStandard: true,
  },
  {
    id: 'brass-quintet',
    pathway: 'instrumental',
    name: 'Brass Quintet',
    shortLabel: 'Brass Quintet (5)',
    instrumentation: '2 Trumpets · French Horn · Trombone · Tuba',
    musicianCount: 5,
    baseFirstHour: 1150,
    additionalHour: 625,
    isFeaturedStandard: true,
  },
  {
    id: 'brass-woodwind-piano',
    pathway: 'instrumental',
    name: 'Single Brass or Woodwind Instrument & Piano',
    shortLabel: 'Brass/Woodwind + Piano (2)',
    instrumentation: '1 Brass or Woodwind Instrumentalist · Collaborative Piano',
    musicianCount: 2,
    baseFirstHour: 580,
    additionalHour: 250,
    isFeaturedStandard: false,
    supportsSoloSubSelect: 'brass-woodwind',
  },
  {
    id: 'brass-woodwind-solo',
    pathway: 'instrumental',
    name: 'Single Brass or Woodwind Instrument Unaccompanied',
    shortLabel: 'Brass/Woodwind Solo (1)',
    instrumentation: 'Solo Unaccompanied Brass or Woodwind Instrumentalist',
    musicianCount: 1,
    baseFirstHour: 380,
    additionalHour: 125,
    isFeaturedStandard: false,
    supportsSoloSubSelect: 'brass-woodwind',
  },
  {
    id: 'string-duo-piano',
    pathway: 'instrumental',
    name: 'Any 2 String Quartet Players & Piano',
    shortLabel: '2 Strings + Piano (3)',
    instrumentation: 'Any 2 of (Violin, Viola, Cello) · Collaborative Piano',
    musicianCount: 3,
    baseFirstHour: 760,
    additionalHour: 375,
    isFeaturedStandard: false,
    supportsSoloSubSelect: 'string-duo-piano',
  },
  {
    id: 'string-combo-unaccompanied',
    pathway: 'instrumental',
    name: 'Any Combination of String Quartet Players Unaccompanied',
    shortLabel: 'String Combo Unaccompanied (2–3)',
    instrumentation: 'Choose 2 or 3 Players from the String Quartet (Violin, Viola, Cello)',
    musicianCount: 2,
    baseFirstHour: 560,
    additionalHour: 250,
    isFeaturedStandard: false,
    supportsSoloSubSelect: 'string-combo-unaccompanied',
  },
  {
    id: 'string-solo',
    pathway: 'instrumental',
    name: 'Solo Instrument from String Quartet',
    shortLabel: 'Solo Violin / Viola / Cello (1)',
    instrumentation: 'Solo Unaccompanied Violin, Viola, or Cello',
    musicianCount: 1,
    baseFirstHour: 380,
    additionalHour: 125,
    isFeaturedStandard: false,
    supportsSoloSubSelect: 'string-solo',
  },

  // Classical Vocal Pathway (Vocal Trio & Piano removed; Sextet button replaced with Larger Vocal Ensemble up to 8 à la carte)
  {
    id: 'vocalist-piano',
    pathway: 'vocal',
    name: 'Vocalist & Piano',
    shortLabel: 'Vocalist + Piano (2)',
    instrumentation: '1 Classical Vocalist + Collaborative Pianist / Keyboardist',
    musicianCount: 2,
    baseFirstHour: 480,
    additionalHour: 250,
    rateNote: 'Solo vocalist always includes piano/keyboard accompaniment (never offered unaccompanied)',
    isFeaturedStandard: true,
    requiresAccompanimentNote: true,
  },
  {
    id: 'vocal-duo-piano',
    pathway: 'vocal',
    name: 'Vocal Duo & Piano',
    shortLabel: 'Vocal Duo + Piano (3)',
    instrumentation: '2 Classical Vocalists · Collaborative Pianist',
    musicianCount: 3,
    baseFirstHour: 760,
    additionalHour: 375,
    isFeaturedStandard: false,
  },
  {
    id: 'vocal-quartet-piano',
    pathway: 'vocal',
    name: 'Vocal Quartet & Piano',
    shortLabel: 'Vocal Quartet + Piano (5)',
    instrumentation: '4 Vocalists (SATB) + Piano · 6 Operatic Quartets & Strictly 4-Part Accompanied Choral Works',
    musicianCount: 5,
    baseFirstHour: 1140,
    additionalHour: 625,
    isFeaturedStandard: true,
  },
  {
    id: 'unaccompanied-vocal-trio',
    pathway: 'vocal',
    name: 'Unaccompanied Vocal Trio',
    shortLabel: 'A Cappella Trio (3)',
    instrumentation: 'Soprano · Mezzo-Soprano · 1 Male Voice (Tenor or Baritone) — Early Polyphony & Chamber Adaptations',
    musicianCount: 3,
    baseFirstHour: 760,
    additionalHour: 375,
    isFeaturedStandard: false,
  },
  {
    id: 'unaccompanied-vocal-quartet',
    pathway: 'vocal',
    name: 'Unaccompanied Vocal Quartet',
    shortLabel: 'A Cappella Quartet (4)',
    instrumentation: '4 Unaccompanied Vocalists (Strictly 4-Part SATB Only — Zero Larger Splits, Zero Simultaneous Solo Overlaps)',
    musicianCount: 4,
    baseFirstHour: 950,
    additionalHour: 500,
    isFeaturedStandard: true,
  },
  {
    id: 'unaccompanied-vocal-quintet',
    pathway: 'vocal',
    name: 'Unaccompanied Vocal Quintet',
    shortLabel: 'A Cappella Quintet (5)',
    instrumentation: '5 Unaccompanied Classical Vocalists (5-Part Madrigals/Partsongs or 4-Part SATB + Extra Soloist)',
    musicianCount: 5,
    baseFirstHour: 1140,
    additionalHour: 625,
    isFeaturedStandard: false,
  },
  {
    id: 'larger-vocal-ensemble',
    pathway: 'vocal',
    name: 'Larger Vocal Ensemble (5–8 Singers À La Carte)',
    shortLabel: 'Larger Vocal Ensemble (Up to 8)',
    instrumentation: 'Add 1 Singer at a Time up to 8 Singers · Unaccompanied Choral Works Split to Max 8 Notes',
    musicianCount: 6,
    baseFirstHour: 1330,
    additionalHour: 750,
    rateNote: 'Add singers à la carte (+$190 1st hr & +$125/hr after per added singer, up to 8 singers)',
    isFeaturedStandard: false,
  },

  // Build Your Own Custom Ensemble
  {
    id: 'build-your-own',
    pathway: 'custom',
    name: 'Build Your Own Custom Ensemble',
    shortLabel: 'Build Your Own (Up to 12)',
    instrumentation: 'Custom Combination up to 12 Musicians (Incremental Per-Player Rate + Union Cartage)',
    musicianCount: 0,
    baseFirstHour: 380,
    additionalHour: 125,
    rateNote: 'Max 12 musicians · Solo vocalist never offered unaccompanied · 6+ weeks advance notice for custom programs',
    isFeaturedStandard: false,
  },
];

export const ENSEMBLES: EnsembleOption[] = [
  {
    id: 'quartet',
    bookingId: 'string-quartet',
    pathway: 'instrumental',
    discipline: 'Strings',
    name: 'String Quartet',
    instrumentation: '2 Violins · Viola · Cello',
    idealFor: 'Grand Weddings · Historic Ballrooms · Chamber Concerts',
    guestCapacity: '75–300+ guests acoustic',
    baseFirstHour: 950,
    additionalHour: 500,
    summary:
      'Our flagship four-piece string ensemble delivers complete symphonic balance—soaring first violin melodies, warm inner viola voicings, and a resonant cello foundation built to carry historic stone sanctuaries and grand ballrooms.',
    sonicCharacter: 'Full 4-part classical string harmony',
    sampleTitle: 'Canon in D Major',
    sampleComposer: 'Johann Pachelbel',
    sampleAudioUrl:
      'https://archive.org/download/Selections_Fall_2011-10450/Chamber_Music_Society_of_Lincoln_Center_-_Canon_and_Gigue_in_D_Major_for_3_violins_and_continuo_Pachelbel.mp3',
    sampleCredit: 'Chamber Music Society of Lincoln Center (Strings) · Internet Archive',
    samplePageUrl: 'https://archive.org/details/Selections_Fall_2011-10450',
    image: QUARTET_IMAGE,
    imageAlt: 'String quartet performing beneath warm amber stage lighting in a historic Philadelphia hall',
  },
  {
    id: 'brass-quintet',
    bookingId: 'brass-quintet',
    pathway: 'instrumental',
    discipline: 'Brass',
    name: 'Brass Quintet',
    instrumentation: '2 Trumpets · French Horn · Trombone · Tuba',
    idealFor: 'Cathedral Ceremonies · Civic Galas · Grand Recessionals',
    guestCapacity: '100–500+ guests acoustic',
    baseFirstHour: 1150,
    additionalHour: 625,
    summary:
      'Commanding, radiant, and unmistakable. Our five-piece classical brass quintet fills vaulted naves, grand staircases, and outdoor historic courtyards with regal Baroque fanfares, Gabrieli antiphons, and noble brass chorales.',
    sonicCharacter: 'Regal 5-part symphonic brass',
    sampleTitle: 'Rondeau (Sinfonies de Fanfares)',
    sampleComposer: 'Jean-Joseph Mouret',
    sampleAudioUrl:
      'https://static1.squarespace.com/static/5d6e8f5a7e7c7d0001070d8e/t/5d6fe25cc39727000135cc3a/1567613535587/Rondo%2C+Mouret.mp3',
    sampleCredit: 'The Denver Brass Quintet (5 Brass Instruments Only)',
    samplePageUrl: 'https://denverbrass.org/wedding-music',
    image: BRASS_QUINTET_IMAGE,
    imageAlt: 'Classical brass quintet with trumpets, French horn, trombone, and tuba under warm amber concert hall lighting',
  },
  {
    id: 'classical-singers',
    bookingId: 'vocalist-piano',
    pathway: 'vocal',
    discipline: 'Classical Voice',
    name: 'Classical Singers & Vocalists',
    instrumentation: '1 Vocalist + Keyboardist Included (Duo, Quartet & Piano, and 3–8 Voice A Cappella Ensembles)',
    idealFor: 'Liturgical Masses · Opera Galas · Ceremony Arias',
    guestCapacity: 'Any venue with piano, organ, or keyboard setup',
    baseFirstHour: 480,
    additionalHour: 250,
    rateNote: 'Includes one vocalist and one keyboardist for the quoted price (solo vocalist is never unaccompanied)',
    summary:
      'Lyrical sopranos, radiant tenors, and resonant baritones trained in classical bel canto, sacred cantata, and opera repertoire. Our standard rate pairs one classical vocalist with a collaborative keyboardist—and expands to vocal duos, operatic/choral quartets with piano, or 3–8 voice unaccompanied ensembles.',
    sonicCharacter: 'Lyrical classical vocal resonance',
    sampleLabel: 'Operatic Duo',
    sampleTitle: 'Libiamo ne’ lieti calici (La Traviata)',
    sampleComposer: 'Giuseppe Verdi',
    sampleAudioUrl:
      'https://archive.org/download/VerdiLaTraviataActILibiamopavarottiSutherland/1-03LibiamoNeLietiCalici.mp3',
    sampleCredit: 'Operatic Duo · Joan Sutherland & Luciano Pavarotti · Internet Archive',
    samplePageUrl: 'https://archive.org/details/VerdiLaTraviataActILibiamopavarottiSutherland',
    extraSamples: [
      {
        id: 'classical-singers-ave-maria',
        label: 'Classical Vocal Solo — Sacred Ceremony',
        title: 'Ave Maria (Ellens dritter Gesang)',
        composer: 'Franz Schubert',
        audioUrl: 'https://archive.org/download/schubert-ave-maria-4/Schubert%20-%20Ave%20Maria%204.mp3',
        credit: 'Classical Voice · Schubert Ave Maria · Internet Archive',
        sourcePageUrl: 'https://archive.org/details/schubert-ave-maria-4',
      },
      {
        id: 'classical-singers-set-me-as-a-seal',
        label: 'Classical Vocal A Cappella Quartet · Strictly 4-Part Vocal Quartet',
        title: 'Set Me as a Seal',
        composer: 'Dominic McGonigal',
        youtubeEmbedId: 'zVfuP_LjJEo',
        credit: 'Recordare Chamber Choir · Live Vocal Recording (Dominic McGonigal)',
        sourcePageUrl: 'https://www.youtube.com/shorts/zVfuP_LjJEo',
      },
    ],
    image: SINGERS_STAGE_IMAGE,
    imageAlt: 'Classical soprano and baritone opera singers performing in formal black concert attire on stage',
  },
  {
    id: 'trumpet-organ',
    bookingId: 'brass-woodwind-piano',
    pathway: 'instrumental',
    discipline: 'Brass',
    name: 'Ceremonial Trumpet & Keyboard / Strings',
    instrumentation: 'Solo Herald or Piccolo Trumpet · Organ, Piano, or String Trio',
    idealFor: 'Bridal Processionals · Cathedral Weddings · Academic Commencements',
    guestCapacity: '75–400 guests acoustic',
    baseFirstHour: 580,
    additionalHour: 250,
    summary:
      'Nothing announces a grand entrance like a classically-trained solo trumpeter paired with pipe organ or piano. Crisp Baroque piccolo-trumpet brilliance for Clarke, Purcell, and Handel alongside rich harmonic support.',
    sonicCharacter: 'Clarion solo trumpet & warm accompaniment',
    sampleTitle: 'The Prince of Denmark’s March (Trumpet Voluntary)',
    sampleComposer: 'Jeremiah Clarke',
    sampleAudioUrl:
      'https://archive.org/download/01.-trumpet-voluntary-highcliffe-brass-quintet-1/01._trumpet_voluntary_-_highcliffe_brass_quintet%20(1).mp3',
    sampleCredit: 'Highcliffe Brass Quintet · Internet Archive',
    samplePageUrl: 'https://archive.org/details/01.-trumpet-voluntary-highcliffe-brass-quintet-1',
    image: BRASS_BW_IMAGE,
    imageAlt: 'Black and white chiaroscuro close-up of classical French horn and trumpet performed under stage lighting',
  },
  {
    id: 'duo',
    bookingId: 'string-combo-unaccompanied',
    pathway: 'instrumental',
    discipline: 'Strings',
    name: 'Violin & Cello Duo',
    instrumentation: 'Violin · Cello (or Custom Unaccompanied String Combination)',
    idealFor: 'Intimate Ceremonies · Historic Parlors · Candlelit Dinners',
    guestCapacity: '15–90 guests acoustic',
    baseFirstHour: 560,
    additionalHour: 250,
    summary:
      'The expressive dialogue between lyrical violin soprano and deep cello bass creates remarkable warmth with an intimate spatial footprint—ideal for chamber duets by Bach, Handel, Mozart, and Debussy.',
    sonicCharacter: 'Lyrical soprano & warm bass strings',
    sampleTitle: 'Spring (La Primavera) — The Four Seasons',
    sampleComposer: 'Antonio Vivaldi',
    sampleAudioUrl:
      'https://archive.org/download/07AntonioVivaldiFourSeasonsSpring1723/07%20Antonio%20Vivaldi%20-%20Four%20Seasons%20Spring%2C1723.mp3',
    sampleCredit: 'Chamber Strings · Internet Archive',
    samplePageUrl: 'https://archive.org/details/07AntonioVivaldiFourSeasonsSpring1723',
    image: DUO_IMAGE,
    imageAlt: 'Glowing amber violin and cello resting side by side in warm stage spotlight against crimson velvet',
  },
  {
    id: 'soloist',
    bookingId: 'string-solo',
    pathway: 'instrumental',
    discipline: 'Strings',
    name: 'Solo Violin, Cello, or French Horn',
    instrumentation: 'Solo Classical Instrumentalist',
    idealFor: 'Private Proposals · Sacred Meditations · Chamber Recitals',
    guestCapacity: 'Up to 75 guests acoustic',
    baseFirstHour: 380,
    additionalHour: 125,
    summary:
      'Focused, luminous, and expressive artistry from a single master musician. Whether performing unaccompanied Bach Cello Suites, solo Violin Partitas, or lyrical French Horn cantilenas, every note commands the room.',
    sonicCharacter: 'Pure unaccompanied classical line',
    sampleTitle: 'Cello Suite No. 1 in G Major — I. Prélude',
    sampleComposer: 'J.S. Bach',
    sampleAudioUrl: 'https://archive.org/download/ming_ozu_01p/01p.mp3',
    sampleCredit: 'Solo Cello · Internet Archive',
    samplePageUrl: 'https://archive.org/details/ming_ozu_01p',
    image: CELLO_BW_IMAGE,
    imageAlt: 'High-contrast black and white portrait of a classical cellist performing under dramatic stage lighting',
  },
];

export const REPERTOIRE: RepertoirePiece[] = [
  // ================= INSTRUMENTAL REPERTOIRE =================
  {
    id: 'canon-d',
    title: 'Canon in D Major',
    composerOrArtist: 'Johann Pachelbel',
    discipline: 'Strings',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'string-quartet',
      'string-duo-piano',
      'string-combo-unaccompanied',
      'string-solo',
      'brass-quintet',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Bridal Processional',
    duration: '06:32',
    ensembles: 'String Quartet · String Duo + Piano · Unaccompanied String Combo',
    audioUrl:
      'https://archive.org/download/Selections_Fall_2011-10450/Chamber_Music_Society_of_Lincoln_Center_-_Canon_and_Gigue_in_D_Major_for_3_violins_and_continuo_Pachelbel.mp3',
    audioCredit: 'Chamber Music Society of Lincoln Center — Strings (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/Selections_Fall_2011-10450',
  },
  {
    id: 'spring-vivaldi',
    title: 'Spring (La Primavera) — The Four Seasons',
    composerOrArtist: 'Antonio Vivaldi',
    discipline: 'Strings',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'string-quartet',
      'string-duo-piano',
      'string-combo-unaccompanied',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Recessional',
    duration: '03:25',
    ensembles: 'String Quartet · String Duo + Piano · Unaccompanied String Combo',
    audioUrl:
      'https://archive.org/download/07AntonioVivaldiFourSeasonsSpring1723/07%20Antonio%20Vivaldi%20-%20Four%20Seasons%20Spring%2C1723.mp3',
    audioCredit: 'Vivaldi Four Seasons — Spring (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/07AntonioVivaldiFourSeasonsSpring1723',
  },
  {
    id: 'bach-air',
    title: 'Air on the G String (Orchestral Suite No. 3)',
    composerOrArtist: 'J.S. Bach',
    discipline: 'Strings',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'string-quartet',
      'string-duo-piano',
      'string-combo-unaccompanied',
      'brass-quintet',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Processional / Prelude',
    duration: '04:05',
    ensembles: 'String Quartet · String Combo · Brass/Woodwind + Piano',
    audioUrl:
      'https://archive.org/download/11BachOrchestralSuite3InDBWV1068AirOnTheGString/11%20Bach_%20Orchestral%20Suite%20%233%20In%20D%2C%20BWV%201068%20-%20Air%20On%20The%20G%20String.mp3',
    audioCredit: 'Bach BWV 1068 Air on the G String (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/11BachOrchestralSuite3InDBWV1068AirOnTheGString',
  },
  {
    id: 'bach-cello-suite',
    title: 'Cello Suite No. 1 in G Major (I. Prélude)',
    composerOrArtist: 'J.S. Bach',
    discipline: 'Strings',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'string-solo',
      'string-combo-unaccompanied',
      'string-duo-piano',
      'brass-woodwind-solo',
      'build-your-own',
    ],
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Processional / Solo Feature',
    duration: '02:50',
    ensembles: 'Solo String (Cello / Viola / Violin) · String Combo · Unaccompanied Wind/Brass',
    audioUrl: 'https://archive.org/download/ming_ozu_01p/01p.mp3',
    audioCredit: 'Bach BWV 1007 Solo Cello Prélude (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/ming_ozu_01p',
  },
  {
    id: 'clair-de-lune',
    title: 'Clair de Lune (Suite bergamasque)',
    composerOrArtist: 'Claude Debussy',
    discipline: 'Strings',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'string-quartet',
      'string-duo-piano',
      'string-combo-unaccompanied',
      'string-solo',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Prelude / Candlelight',
    duration: '03:51',
    ensembles: 'String Quartet · Strings + Piano · Solo String · Woodwind + Piano',
    audioUrl: 'https://archive.org/download/nonebutlonelyhea00ster/08_Clair_de_lune___Debussy.mp3',
    audioCredit: 'Isaac Stern, Violin & Columbia Symphony Orchestra (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/nonebutlonelyhea00ster',
  },
  {
    id: 'mouret-rondeau',
    title: 'Rondeau (Sinfonies de Fanfares)',
    composerOrArtist: 'Jean-Joseph Mouret',
    discipline: 'Brass',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'brass-quintet',
      'string-quartet',
      'brass-woodwind-piano',
      'string-duo-piano',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Grand Processional / Recessional',
    duration: '00:42',
    ensembles: 'Brass Quintet · String Quartet (also performed by String Quartet) · Trumpet + Piano',
    audioUrl:
      'https://static1.squarespace.com/static/5d6e8f5a7e7c7d0001070d8e/t/5d6fe25cc39727000135cc3a/1567613535587/Rondo%2C+Mouret.mp3',
    audioCredit: 'The Denver Brass Quintet (5 Brass Only)',
    sourcePageUrl: 'https://denverbrass.org/wedding-music',
  },
  {
    id: 'clarke-trumpet-voluntary',
    title: 'The Prince of Denmark’s March (Trumpet Voluntary)',
    composerOrArtist: 'Jeremiah Clarke',
    discipline: 'Brass',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'brass-quintet',
      'brass-woodwind-piano',
      'brass-woodwind-solo',
      'string-quartet',
      'string-duo-piano',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Bridal Processional',
    duration: '03:10',
    ensembles: 'Brass Quintet · Brass/Woodwind + Piano · String Quartet',
    audioUrl:
      'https://archive.org/download/01.-trumpet-voluntary-highcliffe-brass-quintet-1/01._trumpet_voluntary_-_highcliffe_brass_quintet%20(1).mp3',
    audioCredit: 'Highcliffe Brass Quintet (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/01.-trumpet-voluntary-highcliffe-brass-quintet-1',
  },
  {
    id: 'mendelssohn-wedding-march',
    title: 'Wedding March (A Midsummer Night’s Dream)',
    composerOrArtist: 'Felix Mendelssohn',
    discipline: 'Brass',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'brass-quintet',
      'string-quartet',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Grand Recessional',
    duration: '01:10',
    ensembles: 'Brass Quintet · String Quartet · Brass/Woodwind + Piano',
    audioUrl:
      'https://static1.squarespace.com/static/5d6e8f5a7e7c7d0001070d8e/t/5d6fe335fc9a340001e8c52c/1567613754950/Wedding+March%2C+Mendelssohn.mp3',
    audioCredit: 'The Denver Brass Quintet (5 Brass Only)',
    sourcePageUrl: 'https://denverbrass.org/wedding-music',
  },
  {
    id: 'handel-water-music',
    title: 'Water Music Suite (Alla Hornpipe)',
    composerOrArtist: 'George Frideric Handel',
    discipline: 'Brass',
    suitability: 'instrumental-only',
    suitableEnsembles: [
      'brass-quintet',
      'string-quartet',
      'brass-woodwind-piano',
      'brass-woodwind-solo',
      'build-your-own',
    ],
    category: 'Baroque & Ceremonial',
    moment: 'Gala Fanfare / Recessional',
    duration: '01:21',
    ensembles: 'Brass Quintet · String Quartet · Brass/Woodwind + Piano',
    audioUrl:
      'https://static1.squarespace.com/static/5d6e8f5a7e7c7d0001070d8e/t/5d6fe2c6c8b5590001460a8f/1567613643048/Suite+from+Water+Music%2C+Hornpipe%2C+Handel.mp3',
    audioCredit: 'The Denver Brass Quintet (5 Brass Only)',
    sourcePageUrl: 'https://denverbrass.org/wedding-music',
  },

  // ================= VOCAL SOLO / DUO WITH PIANO OR ORGAN =================
  {
    id: 'ave-maria-schubert',
    title: 'Ave Maria (Ellens dritter Gesang, D. 839)',
    composerOrArtist: 'Franz Schubert',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocalist-piano', 'vocal-duo-piano', 'build-your-own'],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano or Organ Accompaniment (Not Offered Unaccompanied)',
    minSingers: 1,
    voiceCountNote: '1 Classical Vocalist + Pianist/Organist',
    eraLabel: 'Romantic (1825)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Unity / Sacred Solo',
    duration: '04:30',
    ensembles: 'Vocalist & Piano (Accompanied — Solo vocalist never offered unaccompanied)',
    audioUrl: 'https://archive.org/download/schubert-ave-maria-4/Schubert%20-%20Ave%20Maria%204.mp3',
    audioCredit: 'Schubert Ave Maria (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/schubert-ave-maria-4',
  },
  {
    id: 'laudate-dominum',
    title: 'Laudate Dominum (Vesperae solennes de Dominica, K. 321 / Concert Reduction)',
    composerOrArtist: 'Wolfgang Amadeus Mozart',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocalist-piano', 'vocal-duo-piano', 'build-your-own'],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano or Organ Accompaniment (Orig. Strings & Organ Continuo)',
    minSingers: 1,
    voiceCountNote: '1 Soprano Solo + Piano/Organ (Full Vespers K. 321 / K. 339 adds 4-Part SATB Chorus = 5 Singers + Organ)',
    eraLabel: 'Classical (1779)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Ceremony Meditation',
    duration: '04:20',
    ensembles: 'Vocalist & Piano (Concert Reduction) · Build-Your-Own (+ SATB Chorus & Organ)',
    audioUrl:
      'https://archive.org/download/lp_elly-ameling-sings-mozart-exsultate-jubila_elly-ameling-english-chamber-orchestra-ray/disc1/01.03.%20Laudate%20Dominum%20(Ps.%20116)%20(From%20%22Vesperae%20De%20Dominica%2C%22%20K.%20321).mp3',
    audioCredit: 'Elly Ameling & English Chamber Orchestra (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_elly-ameling-sings-mozart-exsultate-jubila_elly-ameling-english-chamber-orchestra-ray',
  },
  {
    id: 'purcell-if-music-solo',
    title: 'If Music Be the Food of Love, Z. 379 (Original Solo Song & Continuo)',
    composerOrArtist: 'Henry Purcell',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocalist-piano', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano, Harpsichord, or Organ Continuo Accompaniment (for Original Solo Setting; see Renaissance/Baroque Choral for 4-Part SATB Adaptation)',
    minSingers: 1,
    voiceCountNote: '1 Solo Vocalist + Keyboard (or 4-Part SATB + Piano in choral setting)',
    eraLabel: 'Baroque (1692)',
    category: 'Baroque & Ceremonial',
    moment: 'Recital / Ceremony Solo or Accompanied Quartet',
    duration: '03:15',
    ensembles: 'Vocalist & Piano (Original Solo + Continuo) · Vocal Quartet & Piano (Choral Setting)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'o-mio-babbino',
    title: 'O Mio Babbino Caro (Gianni Schicchi)',
    composerOrArtist: 'Giacomo Puccini',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocalist-piano', 'vocal-duo-piano', 'build-your-own'],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment (Orig. Orchestra)',
    minSingers: 1,
    voiceCountNote: '1 Soprano + Pianist',
    eraLabel: 'Opera (1918)',
    category: 'Opera',
    moment: 'Gala Showcase / Recital',
    duration: '02:45',
    ensembles: 'Vocalist & Piano (Accompanied)',
    audioUrl: 'https://archive.org/download/O_Mio_Babbino_Caro/OMioBabbinoCaroCaitlynGlennon.mp3',
    audioCredit: 'Caitlyn Glennon, Soprano (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/O_Mio_Babbino_Caro',
  },
  {
    id: 'verdi-brindisi',
    title: 'Libiamo ne’ lieti calici — Operatic Duo (La Traviata)',
    composerOrArtist: 'Giuseppe Verdi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-duo-piano', 'vocalist-piano', 'build-your-own'],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment (Concert Duo Reduction)',
    minSingers: 2,
    voiceCountNote: '2 Vocalists (Soprano & Tenor) + Pianist (full opera adds SATB chorus)',
    eraLabel: 'Opera (1853)',
    category: 'Opera',
    moment: 'Operatic Duo · Dinner Toast / Gala Finale',
    duration: '03:10',
    ensembles: 'Vocal Duo & Piano (Soprano & Tenor, Accompanied)',
    audioUrl:
      'https://archive.org/download/VerdiLaTraviataActILibiamopavarottiSutherland/1-03LibiamoNeLietiCalici.mp3',
    audioCredit: 'Operatic Duo · Joan Sutherland & Luciano Pavarotti (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/VerdiLaTraviataActILibiamopavarottiSutherland',
  },
  {
    id: 'ombra-mai-fu',
    title: 'Ombra Mai Fu (Largo from Serse / Xerxes)',
    composerOrArtist: 'George Frideric Handel',
    discipline: 'Classical Voice',
    suitability: 'both',
    suitableEnsembles: [
      'vocalist-piano',
      'vocal-duo-piano',
      'brass-quintet',
      'string-quartet',
      'brass-woodwind-piano',
      'build-your-own',
    ],
    vocalFormatTag: 'Vocal Solo / Duo · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano or Organ Accompaniment (for Vocal Solo)',
    minSingers: 1,
    voiceCountNote: '1 Vocalist + Pianist/Organist (or Instrumental Ensemble)',
    eraLabel: 'Baroque (1738)',
    category: 'Opera',
    moment: 'Processional / Sacred Solo',
    duration: '03:20',
    ensembles: 'Vocalist & Piano · Brass Quintet · String Quartet · Brass/Woodwind + Piano',
    audioUrl:
      'https://archive.org/download/67250-schlusnus-ombra-mai-fu/67250%20Schlusnus%20-%20%20Ombra%20mai%20fu.mp3',
    audioCredit: 'Heinrich Schlusnus, Baritone (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/67250-schlusnus-ombra-mai-fu',
  },

  // ================= VOCAL QUARTET & PIANO: 6 POPULAR OPERATIC QUARTETS (ACCOMPANIED) =================
  {
    id: 'rigoletto-quartet',
    title: 'Bella figlia dell’amore (Quartet from Rigoletto)',
    composerOrArtist: 'Giuseppe Verdi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (Soprano, Mezzo, Tenor, Baritone) + Pianist',
    eraLabel: 'Opera (1851)',
    category: 'Opera',
    moment: 'Operatic Quartet 01 · Gala Showcase',
    duration: '04:20',
    ensembles: 'Vocal Quartet & Piano · Accompanied (Soprano, Mezzo, Tenor, Baritone)',
    audioUrl:
      'https://archive.org/download/lp_rigoletto-highlights_giuseppe-verdi-cornell-macneil-reri-grist/disc1/02.05.%20Quartet%3A%20Bella%20Figlia%20Dell%27amore.mp3',
    audioCredit: 'Reri Grist, Nicolai Gedda, Cornell MacNeil · Teatro dell’Opera di Roma (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_rigoletto-highlights_giuseppe-verdi-cornell-macneil-reri-grist',
  },
  {
    id: 'boheme-quartet',
    title: 'Addio, dolce svegliare (Quartet from La Bohème, Act III)',
    composerOrArtist: 'Giacomo Puccini',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (2 Sopranos, Tenor, Baritone) + Pianist',
    eraLabel: 'Opera (1896)',
    category: 'Opera',
    moment: 'Operatic Quartet 02 · Lyric Ensemble Showcase',
    duration: '03:54',
    ensembles: 'Vocal Quartet & Piano · Accompanied (2 Sopranos, Tenor, Baritone)',
    audioUrl:
      'https://archive.org/download/78_addio-dolce-svegliare-farewell-sweet-love_farrar-viafora-caruso-scotti-puccini_gbia0565970a/Addio%2C%20dolce%20svegliare%22%20%28Farewell%2C%20Sweet%20Love.mp3',
    audioCredit: 'Geraldine Farrar, Gina Viafora, Enrico Caruso, Antonio Scotti (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/78_addio-dolce-svegliare-farewell-sweet-love_farrar-viafora-caruso-scotti-puccini_gbia0565970a',
  },
  {
    id: 'fidelio-quartet',
    title: 'Mir ist so wunderbar (Canon Quartet from Fidelio)',
    composerOrArtist: 'Ludwig van Beethoven',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (2 Sopranos, Tenor, Bass) + Pianist',
    eraLabel: 'Opera (1805)',
    category: 'Opera',
    moment: 'Operatic Quartet 03 · Dramatic Canon Feature',
    duration: '04:12',
    ensembles: 'Vocal Quartet & Piano · Accompanied (2 Sopranos, Tenor, Bass)',
    audioUrl:
      'https://archive.org/download/mir-ist-so-wunderbar-bernstein-1978/mir%20ist%20so%20wunderbar%20%28bernstein%201978%29.mp3',
    audioCredit: 'Gundula Janowitz, Lucia Popp, René Kollo, Manfred Jungwirth · Bernstein (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/mir-ist-so-wunderbar-bernstein-1978',
  },
  {
    id: 'don-giovanni-quartet',
    title: 'Non ti fidar, o misera (Quartet from Don Giovanni, K. 527)',
    composerOrArtist: 'Wolfgang Amadeus Mozart',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (2 Sopranos, Tenor, Baritone) + Pianist',
    eraLabel: 'Opera (1787)',
    category: 'Opera',
    moment: 'Operatic Quartet 04 · Classical Opera Gala',
    duration: '03:28',
    ensembles: 'Vocal Quartet & Piano · Accompanied (2 Sopranos, Tenor, Baritone)',
    audioUrl:
      'https://archive.org/download/MozartDonGiovanniNonTiFidarOMiseramaazel-cbs/1-18Mozart_DonGiovanniK527-Act1_NonTiFidarOMisera.mp3',
    audioCredit: 'Ruggero Raimondi, Edda Moser, Kiri Te Kanawa, Kenneth Riegel · Maazel (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/MozartDonGiovanniNonTiFidarOMiseramaazel-cbs',
  },
  {
    id: 'faust-quartet',
    title: 'Seigneur Dieu, que vois-je! (Garden Quartet from Faust)',
    composerOrArtist: 'Charles Gounod',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (Soprano, Mezzo, Tenor, Bass) + Pianist',
    eraLabel: 'Opera (1859)',
    category: 'Opera',
    moment: 'Operatic Quartet 05 · French Grand Opera Feature',
    duration: '03:45',
    ensembles: 'Vocal Quartet & Piano · Accompanied (Soprano, Mezzo, Tenor, Bass)',
    audioUrl:
      'https://archive.org/download/78_faust-seigneur-dieu-lord-god_caruso-farrar-gilibert-and-journet-gounod_gbia0299658a/Faust%20%28Seigneur%20die%20-%20Caruso%2C%20Farrar%2C%20Gilibert%20and%20Journet.mp3',
    audioCredit: 'Geraldine Farrar, Enrico Caruso, Charles Gilibert, Marcel Journet (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/78_faust-seigneur-dieu-lord-god_caruso-farrar-gilibert-and-journet-gounod_gbia0299658a',
  },
  {
    id: 'martha-quartet',
    title: 'Dormi pur, ma il mio riposo (Goodnight Quartet from Martha)',
    composerOrArtist: 'Friedrich von Flotow',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Operatic Quartet · Needs Piano',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Solo Singers (Soprano, Mezzo, Tenor, Bass) + Pianist',
    eraLabel: 'Opera (1847)',
    category: 'Opera',
    moment: 'Operatic Quartet 06 · Evening Gala Nocturne',
    duration: '04:08',
    ensembles: 'Vocal Quartet & Piano · Accompanied (Soprano, Mezzo, Tenor, Bass)',
    audioUrl:
      'https://archive.org/download/complete-caruso-vol.-7/13%20-%20Complete%20CARUSO%20Vol.%207%20-%20Scenes%20from%20Martha%20%28Flotow%29%204%20-%20T%20%27ho%20raggiunta%2C%20sciagurata%21%20...%20Dormi%20pur%20%2BALDA%20%2BJACOBY%20%2BJOURNET%20-%20Mx.%20C-11440-1%20%287.I.1912%29.mp3',
    audioCredit: 'Frances Alda, Josephine Jacoby, Enrico Caruso, Marcel Journet (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/complete-caruso-vol.-7',
  },

  // ================= 4-PART CHORAL / ENSEMBLE WORKS REQUIRING PIANO OR ORGAN ACCOMPANIMENT =================
  {
    id: 'handel-hallelujah-chorus',
    title: 'Hallelujah Chorus (from Messiah, HWV 56)',
    composerOrArtist: 'George Frideric Handel',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Only Suitable With Organ or Piano Accompaniment (Not Unaccompanied)',
    minSingers: 4,
    voiceCountNote: '4 Singers (Strictly 4-Part SATB) + Organ or Piano (5 Musicians Total)',
    eraLabel: 'Baroque Sacred Oratorio (1741)',
    category: 'Baroque & Ceremonial',
    moment: 'Grand Recessional / Celebratory Climax',
    duration: '03:45',
    ensembles: 'Vocal Quartet & Piano/Organ (Only suitable with Organ or Piano accompaniment)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bach-jesu-joy-accompanied',
    title: 'Jesu, bleibet meine Freude (Jesu, Joy of Man’s Desiring, Cantata BWV 147)',
    composerOrArtist: 'Johann Sebastian Bach (chorale melody by Johann Schop)',
    discipline: 'Classical Voice',
    suitability: 'both',
    suitableEnsembles: ['vocal-quartet-piano', 'string-quartet', 'brass-quintet', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment (for the full Cantata movement with rolling 9/8 obbligato; 4-part Chorale Harmonization alone may be sung a cappella)',
    minSingers: 4,
    voiceCountNote: '4 Singers (4-Part SATB Voices) + Organ or Piano (5 Musicians Total)',
    eraLabel: 'Baroque Cantata (1723)',
    category: 'Baroque & Ceremonial',
    moment: 'Processional / Sacred Cantata Chorale',
    duration: '03:25',
    ensembles: 'Vocal Quartet & Piano/Organ (4-Part Voices + Organ or Piano) · String Quartet · Brass Quintet',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bach-wachet-auf-accompanied',
    title: 'Wachet auf, ruft uns die Stimme (Sleepers, Awake — Cantata BWV 140, Mvt. 1)',
    composerOrArtist: 'Johann Sebastian Bach (chorale tune by Philipp Nicolai)',
    discipline: 'Classical Voice',
    suitability: 'both',
    suitableEnsembles: ['vocal-quartet-piano', 'string-quartet', 'brass-quintet', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment (Cantata Fantasia Mvt. 1 requires keyboard reduction of orchestral figures; Closing Chorale Mvt. 7 can be performed a cappella)',
    minSingers: 4,
    voiceCountNote: '4 Singers (4-Part SATB) + Organ or Piano (5 Musicians Total)',
    eraLabel: 'Baroque Cantata (1731)',
    category: 'Baroque & Ceremonial',
    moment: 'Ceremony Entrance / Cantata Movement',
    duration: '04:30',
    ensembles: 'Vocal Quartet & Piano/Organ (Accompanied) · String Quartet · Brass Quintet',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'mozart-ave-verum',
    title: 'Ave Verum Corpus, K. 618',
    composerOrArtist: 'Wolfgang Amadeus Mozart',
    discipline: 'Classical Voice',
    suitability: 'both',
    suitableEnsembles: ['vocal-quartet-piano', 'string-quartet', 'brass-quintet', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment (Originally Strings & Organ Continuo)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits) + Organ or Piano (5 Musicians Total)',
    eraLabel: 'Classical Motet (1791)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part Sacred Motet · Accompanied (SATB + Organ/Piano)',
    duration: '03:15',
    ensembles: 'Vocal Quartet & Piano/Organ (Accompanied · Strictly 4 Parts SATB) · String Quartet · Brass Quintet',
    audioUrl:
      'https://archive.org/download/lp_mozart-coronation-mass-in-c-major-k-317_das-norddeutsche-symphonieorchester-ndr/disc1/02.02.%20Ave%20Verum%20Corpus%20K.%20618.mp3',
    audioCredit: 'NDR Chor & Norddeutsche Symphonieorchester (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_mozart-coronation-mass-in-c-major-k-317_das-norddeutsche-symphonieorchester-ndr',
  },
  {
    id: 'faure-cantique',
    title: 'Cantique de Jean Racine, Op. 11',
    composerOrArtist: 'Gabriel Fauré',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB) + Organ or Piano (5 Musicians Total)',
    eraLabel: 'Romantic (1865)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part Work · Accompanied (Strictly 4-Part SATB + Piano/Organ)',
    duration: '05:18',
    ensembles: 'Vocal Quartet & Piano/Organ (Accompanied · Strictly 4 Parts, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/pandacd-9770-salve/03%20-%20Les%20Petits%20Chanteurs%20de%20Passy%20-%20Cantique%20de%20Jean%20Racine%20%28Gabriel%20Faur_%29.mp3',
    audioCredit: 'Les Petits Chanteurs de Passy (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/pandacd-9770-salve',
  },
  {
    id: 'elgar-ave-verum',
    title: 'Ave Verum Corpus, Op. 2 No. 1',
    composerOrArtist: 'Sir Edward Elgar',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Singers (SATB) + Organ/Piano — Soprano solo alternates with SATB (zero simultaneous overlap)',
    eraLabel: 'Late Romantic (1887 / rev. 1902)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part Work · Accompanied (SATB + Organ/Piano)',
    duration: '03:02',
    ensembles: 'Vocal Quartet & Piano/Organ (Accompanied · Strictly 4 Parts, Alternating Solo)',
    audioUrl: 'https://archive.org/download/AveVerumelgar/5-78AveVerumCorpusOp.2No.1.mp3',
    audioCredit: 'Westminster Cathedral Choir · Elgar Ave Verum (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/AveVerumelgar',
  },
  {
    id: 'saint-saens-ave-maria',
    title: 'Ave Maria, Op. 145 (4-Part Public Domain Setting)',
    composerOrArtist: 'Camille Saint-Saëns',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment',
    minSingers: 4,
    voiceCountNote: '4 Singers (Strictly 4-Part SATB) + Organ or Piano (5 Musicians Total; universally public domain)',
    eraLabel: 'Late Romantic (1914)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part Sacred Motet · Accompanied (SATB + Organ/Piano)',
    duration: '03:10',
    ensembles: 'Vocal Quartet & Piano/Organ (Accompanied · Strictly 4-Part SATB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'brahms-liebeslieder',
    title: 'Am Gesteine rauscht die Flut (Liebeslieder Walzer, Op. 52 No. 2)',
    composerOrArtist: 'Johannes Brahms',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: '4-Part Choral / Ensemble · Needs Piano or Organ',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment (Originally Piano 4-Hands)',
    minSingers: 4,
    voiceCountNote: '4 Solo Voices (SATB) + Piano',
    eraLabel: 'Romantic (1869)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part Work · Accompanied (4-Part Vocal Quartet + Piano)',
    duration: '01:02',
    ensembles: 'Vocal Quartet & Piano (Accompanied · Strictly 4 Solo Voices, Zero Split)',
    audioUrl: 'https://archive.org/download/Brahms_Liebeslieder-Walzer/02_Am_Gesteine_rauscht_die_Flut.mp3',
    audioCredit: 'Brahms Liebeslieder Walzer Quartet (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/Brahms_Liebeslieder-Walzer',
  },

  // ================= STRICTLY 4-PART UNACCOMPANIED VOCAL QUARTETS (ZERO SPLITS, ZERO SOLO OVERLAPS) =================
  {
    id: 'tallis-if-ye-love-me',
    title: 'If Ye Love Me',
    composerOrArtist: 'Thomas Tallis',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'English Renaissance (c. 1549)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Renaissance Anthem',
    duration: '02:20',
    ensembles: 'Unaccompanied Vocal Quartet (4 Singers Total, Zero Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'byrd-ave-verum',
    title: 'Ave Verum Corpus (4-Part Motet)',
    composerOrArtist: 'William Byrd',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'English Renaissance (1605)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '04:05',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/lp_motets_william-byrd-the-renaissance-singers-micha/disc1/02.04.%20Ave%20Verum%20Corpus.mp3',
    audioCredit: 'The Renaissance Singers · Michael Howard (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/lp_motets_william-byrd-the-renaissance-singers-micha',
  },
  {
    id: 'palestrina-sicut-cervus',
    title: 'Sicut Cervus (Motet for 4 Voices)',
    composerOrArtist: 'Giovanni Pierluigi da Palestrina',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'Italian Renaissance (1604)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '03:18',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/10PalestrinaMotetsSicutCervus_201310/10%20Palestrina%3A%20Motets%20-%20Sicut%20Cervus.mp3',
    audioCredit: 'Palestrina Motets · Sicut Cervus (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/10PalestrinaMotetsSicutCervus_201310',
  },
  {
    id: 'victoria-o-magnum',
    title: 'O Magnum Mysterium (4-Part Motet)',
    composerOrArtist: 'Tomás Luis de Victoria',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'Spanish Renaissance (1572)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '03:58',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: 'https://archive.org/download/09VictoriaOMagnumMysterium/09%20Victoria_%20O%20Magnum%20Mysterium.mp3',
    audioCredit: 'Victoria O Magnum Mysterium (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/09VictoriaOMagnumMysterium',
  },
  {
    id: 'ford-since-first-i-saw-your-face',
    title: 'Since First I Saw Your Face',
    composerOrArtist: 'Thomas Ford',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (Homophonic 4-Part SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'English Renaissance (1607)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · English Lute Song / Madrigal',
    duration: '02:35',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, One-to-a-Part)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'dowland-come-again',
    title: 'Come Again, Sweet Love',
    composerOrArtist: 'John Dowland',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists Required)',
    eraLabel: 'English Renaissance (1597)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · English Renaissance Ayre',
    duration: '02:25',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Soloists or Splits)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'purcell-if-music-satb',
    title: 'If Music Be the Food of Love, Z. 379 (4-Part Choral SATB Adaptation)',
    composerOrArtist: 'Henry Purcell (SATB Choral Adaptation)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella SATB Adaptation (or Optional Piano/Continuo; original was solo song + continuo)',
    minSingers: 4,
    voiceCountNote: '4 Singers (SATB Choral Adaptation · Zero Splits)',
    eraLabel: 'English Baroque (1692)',
    category: 'Baroque & Ceremonial',
    moment: '4-Part A Cappella Adaptation · Lyric Chamber Setting',
    duration: '02:50',
    ensembles: 'Unaccompanied Vocal Quartet (4-Part SATB Adaptation) · Vocal Quartet & Piano',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'farmer-fair-phyllis',
    title: 'Fair Phyllis (Fair Phyllis I Saw Sitting All Alone)',
    composerOrArtist: 'John Farmer',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (Authentic 4-Part SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'English Renaissance (1599)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Lively English Madrigal',
    duration: '01:40',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'arcadelt-bianco-cigno',
    title: 'Il Bianco e Dolce Cigno',
    composerOrArtist: 'Jacques Arcadelt',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'Italian Renaissance (1539)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Early Italian Madrigal',
    duration: '02:30',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'attaingnant-tourdion',
    title: 'Tourdion (Quand je bois du vin clairet)',
    composerOrArtist: 'Pierre Attaingnant (Publisher; Anonymous French Renaissance)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'French Renaissance (pub. 1530)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Festive Reception Chanson',
    duration: '01:55',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'hassler-dixit-maria',
    title: 'Dixit Maria ad Angelum',
    composerOrArtist: 'Hans Leo Hassler',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'German Renaissance (1596)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '02:32',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/78_motet-dixit-maria-ad-angelum_hans-leo-hassler-the-danish-state-broadcasting-madriga_gbia0551517b/MOTET%20%22DIXIT%20MARIA%20AD%20ANGELUM%22%20-%20HANS%20LEO%20HASSLER.mp3',
    audioCredit: 'Danish State Broadcasting Madrigal Choir · Mogens Wöldike (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/78_motet-dixit-maria-ad-angelum_hans-leo-hassler-the-danish-state-broadcasting-madriga_gbia0551517b',
  },
  {
    id: 'lasso-matona-mia-cara',
    title: 'Matona mia cara (4-Part Renaissance Madrigal)',
    composerOrArtist: 'Orlando di Lasso',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Renaissance (1581)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '02:55',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/78_matona-mia-cara_madrigalisti-citta-di-milano-roland-de-lassus-maestro-luigi-castell_gbia0552935a/MATONA%20MIA%20CARA%20-%20MADRIGALISTI%20%22CITTA%20di%20MILANO.mp3',
    audioCredit: 'Madrigalisti Città di Milano (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/78_matona-mia-cara_madrigalisti-citta-di-milano-roland-de-lassus-maestro-luigi-castell_gbia0552935a',
  },
  {
    id: 'bach-jesu-joy-chorale-acappella',
    title: 'Jesu, Joy of Man’s Desiring (4-Part Chorale Harmonization Only, from BWV 147)',
    composerOrArtist: 'Johann Sebastian Bach (chorale melody by Johann Schop)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Chorale Harmonization Only, without 9/8 instrumental obbligato; for the famous triplet cantata setting, see Organ/Piano Accompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB Hymn Chorale · Zero Splits)',
    eraLabel: 'Baroque Chorale (1723)',
    category: 'Baroque & Ceremonial',
    moment: '4-Part A Cappella Chorale · Strictly 4 Singers (SATB)',
    duration: '02:15',
    ensembles: 'Unaccompanied Vocal Quartet (Chorale Harmonization Only · Strictly 4-Part SATB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bach-o-sacred-head',
    title: 'O Sacred Head, Now Wounded (Chorale from St. Matthew Passion, BWV 244)',
    composerOrArtist: 'Johann Sebastian Bach (melody by Hans Leo Hassler)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Chorale Harmonization; originally colla parte in Passion)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB Chorale · Zero Splits)',
    eraLabel: 'Baroque Chorale (1727)',
    category: 'Baroque & Ceremonial',
    moment: '4-Part A Cappella Chorale · Sacred / Lenten Tribute',
    duration: '02:10',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bach-wachet-auf-chorale-acappella',
    title: 'Wachet auf, ruft uns die Stimme — Closing Chorale “Gloria sei dir gesungen” (BWV 140, Mvt. 7)',
    composerOrArtist: 'Johann Sebastian Bach (tune by Philipp Nicolai)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Closing 4-Part Chorale Harmonization; Mvt. 1 Fantasia requires Organ or Piano)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Baroque Chorale (1731)',
    category: 'Baroque & Ceremonial',
    moment: '4-Part A Cappella Chorale · Closing Praise',
    duration: '01:50',
    ensembles: 'Unaccompanied Vocal Quartet (Closing Chorale Only · Strictly 4-Part SATB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bruckner-locus-iste',
    title: 'Locus Iste, WAB 23',
    composerOrArtist: 'Anton Bruckner',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Romantic (1869)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '03:14',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4 Singers Total, Zero Split)',
    audioUrl:
      'https://archive.org/download/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c/disc1/01.01.%20Graduale%20%22Locus%20Iste%22.mp3',
    audioCredit: 'Chor des Bayerischen Rundfunks · Eugen Jochum (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c',
  },
  {
    id: 'stainer-god-so-loved',
    title: 'God So Loved the World (from The Crucifixion)',
    composerOrArtist: 'Sir John Stainer',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits, Zero Soloists)',
    eraLabel: 'Victorian Romantic (1887)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part A Cappella · Sacred Service Anthem',
    duration: '03:45',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'brahms-o-heiland',
    title: 'O Heiland, reiß die Himmel auf, Op. 74 No. 2',
    composerOrArtist: 'Johannes Brahms',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Romantic (1878)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '04:55',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/lp_warum-ist-das-licht-gegeben-o-heiland-re_anton-bruckner-johannes-brahms-der-suddeut/disc1/01.02.%20O%20Heiland%2C%20Reiss%20Die%20Himmel%20Auf.mp3',
    audioCredit: 'Der Süddeutsche Madrigalchor Stuttgart (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_warum-ist-das-licht-gegeben-o-heiland-re_anton-bruckner-johannes-brahms-der-suddeut',
  },
  {
    id: 'brahms-ach-arme-welt',
    title: 'Ach, arme Welt, du trügest mich, Op. 110 No. 2',
    composerOrArtist: 'Johannes Brahms',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Romantic (1889)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '02:48',
    ensembles: 'Unaccompanied Vocal Quartet (Strictly 4-Part SATB, Zero Larger Split)',
    audioUrl:
      'https://archive.org/download/lp_warum-ist-das-licht-gegeben-o-heiland-re_anton-bruckner-johannes-brahms-der-suddeut/disc1/01.03.%20Ach%20Arme%20Welt.mp3',
    audioCredit: 'Der Süddeutsche Madrigalchor Stuttgart (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_warum-ist-das-licht-gegeben-o-heiland-re_anton-bruckner-johannes-brahms-der-suddeut',
  },
  {
    id: 'set-me-as-a-seal',
    title: 'Set Me as a Seal (Strictly 4-Part Vocal Quartet)',
    composerOrArtist: 'Dominic McGonigal',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella (or Optional Organ)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (SATB · Zero Splits)',
    eraLabel: 'Contemporary',
    category: '20th-Century & Contemporary Choral',
    moment: '4-Part A Cappella · Strictly 4 Singers Total (SATB)',
    duration: '00:58',
    ensembles: 'Unaccompanied Vocal Quartet (4 Singers Total, Zero Split) · Vocal Quartet & Piano',
    audioUrl: '',
    youtubeEmbedId: 'zVfuP_LjJEo',
    audioCredit: 'Recordare Chamber Choir · Live Vocal Recording',
    sourcePageUrl: 'https://www.youtube.com/shorts/zVfuP_LjJEo',
  },
  {
    id: 'shenandoah-satb-4part',
    title: 'Shenandoah (Standard 4-Part Folk Harmonization)',
    composerOrArtist: 'Traditional American Folk Song',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quartet', 'vocal-quartet-piano', 'build-your-own'],
    vocalFormatTag: 'Strictly 4-Part A Cappella (4 Singers, Zero Splits)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Standard 4-Part SATB Setting; James Erb’s famous arrangement requires 8 voices SSAATTBB)',
    minSingers: 4,
    voiceCountNote: 'Strictly 4 Singers (4-Part Harmony SATB · Zero Splits)',
    eraLabel: 'American Folk Standard',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: '4-Part A Cappella · American Folk Standard',
    duration: '03:30',
    ensembles: 'Unaccompanied Vocal Quartet (4-Part Folk Setting) · Larger Ensemble for 8-Part Erb Arr.',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },

  // ================= UNACCOMPANIED VOCAL TRIO (3 VOICES) =================
  {
    id: 'cornysh-ah-robin',
    title: 'Ah, Robin, Gentle Robin (3-Part Unaccompanied Trio)',
    composerOrArtist: 'William Cornysh',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-trio', 'build-your-own'],
    vocalFormatTag: 'Unaccompanied Trio · 3 Voices',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 3,
    voiceCountNote: '3 Singers (Soprano, Mezzo & Tenor/Baritone)',
    eraLabel: 'Early Polyphony (c. 1510)',
    category: 'Renaissance Sacred & Madrigals',
    moment: 'Early Trio · Soprano, Mezzo & Tenor/Baritone',
    duration: '02:18',
    ensembles: 'Unaccompanied Vocal Trio (Soprano · Mezzo · Tenor or Baritone)',
    audioUrl:
      'https://archive.org/download/lp_to-entertain-a-king-music-for-henry-viii_musica-reservata-michael-morrow-the-purcel/disc1/01.04.%20Ah%20Robin.mp3',
    audioCredit: 'Musica Reservata & The Purcell Consort of Voices (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_to-entertain-a-king-music-for-henry-viii_musica-reservata-michael-morrow-the-purcel',
  },
  {
    id: 'monteverdi-damigella',
    title: 'Damigella tutta bella (Scherzi Musicali, 3 Voices)',
    composerOrArtist: 'Claudio Monteverdi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-trio', 'build-your-own'],
    vocalFormatTag: 'Unaccompanied Trio · 3 Voices',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella (or Optional Basso Continuo)',
    minSingers: 3,
    voiceCountNote: '3 Singers (2 High Voices & Bass/Baritone — adapted for Soprano, Mezzo & Male Voice)',
    eraLabel: 'Early Baroque (1607)',
    category: 'Baroque & Ceremonial',
    moment: 'Baroque Trio · Soprano, Mezzo & Baritone/Tenor',
    duration: '01:55',
    ensembles: 'Unaccompanied Vocal Trio (Soprano · Mezzo · Tenor or Baritone)',
    audioUrl:
      'https://archive.org/download/lp_mantua-music-for-the-dance-at-the-palace-o_claudio-monteverdi-nuovo-concerto-italiano/disc1/01.01.%20Scherzi%20Musicali%3A%20Damigella%20Tutta%20Bella.mp3',
    audioCredit: 'Nuovo Concerto Italiano · Monteverdi Scherzi Musicali (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_mantua-music-for-the-dance-at-the-palace-o_claudio-monteverdi-nuovo-concerto-italiano',
  },
  {
    id: 'monteverdi-pastorella',
    title: 'La pastorella mia spietata (Scherzi Musicali, 3 Voices)',
    composerOrArtist: 'Claudio Monteverdi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-trio', 'build-your-own'],
    vocalFormatTag: 'Unaccompanied Trio · 3 Voices',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella (or Optional Basso Continuo)',
    minSingers: 3,
    voiceCountNote: '3 Singers (Soprano, Mezzo & Tenor/Baritone)',
    eraLabel: 'Early Baroque (1607)',
    category: 'Baroque & Ceremonial',
    moment: 'Baroque Trio · Soprano, Mezzo & Baritone/Tenor',
    duration: '02:04',
    ensembles: 'Unaccompanied Vocal Trio (Soprano · Mezzo · Tenor or Baritone)',
    audioUrl:
      'https://archive.org/download/lp_mantua-music-for-the-dance-at-the-palace-o_claudio-monteverdi-nuovo-concerto-italiano/disc1/01.02.%20Scherzi%20Musicali%3A%20La%20Pastorella%20Mia%20Spietata.mp3',
    audioCredit: 'Nuovo Concerto Italiano · Monteverdi Scherzi Musicali (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_mantua-music-for-the-dance-at-the-palace-o_claudio-monteverdi-nuovo-concerto-italiano',
  },
  {
    id: 'mozart-soave-sia-il-vento',
    title: 'Soave sia il vento (Così fan tutte — Trio)',
    composerOrArtist: 'Wolfgang Amadeus Mozart',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-trio', 'build-your-own'],
    vocalFormatTag: 'Unaccompanied Trio · 3 Voices',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'Originally Orchestra/Piano Accompanied (offered as A Cappella Chamber Adaptation or with Piano)',
    minSingers: 3,
    voiceCountNote: '3 Singers (2 Sopranos & Baritone/Bass, or Soprano, Mezzo & Baritone)',
    eraLabel: 'Classical Opera (1790)',
    category: 'Opera',
    moment: 'Classical Trio · Soprano, Mezzo & Baritone',
    duration: '03:02',
    ensembles: 'Unaccompanied Vocal Trio (A Cappella Adaptation) · Build-Your-Own (+ Piano)',
    audioUrl:
      'https://archive.org/download/OperaGold100GreatTracksFromDeccaTheOperaCompanyDecca2016/Opera%20Gold%EF%BC%9A100%20Great%20Tracks%20from%20Decca%2C%20The%20Opera%20Company%20%5BDecca%2C%202016%5D/04%20-%20Cosi%20fan%20tutte%20Trio%20Soave%20sia%20il%20vento.mp3',
    audioCredit: 'Decca Opera Ensemble · Così fan tutte Trio (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/OperaGold100GreatTracksFromDeccaTheOperaCompanyDecca2016',
  },
  {
    id: 'verdi-lombardi-trio',
    title: 'Qui, posa il fianco (I Lombardi, Act III — Trio)',
    composerOrArtist: 'Giuseppe Verdi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-trio', 'build-your-own'],
    vocalFormatTag: 'Unaccompanied Trio · 3 Voices',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'Originally Orchestra/Piano Accompanied (Concert A Cappella Adaptation or with Piano)',
    minSingers: 3,
    voiceCountNote: '3 Singers (Soprano, Tenor & Bass)',
    eraLabel: 'Romantic Opera (1843)',
    category: 'Opera',
    moment: 'Romantic Trio · Soprano, Tenor & Bass',
    duration: '04:40',
    ensembles: 'Unaccompanied Vocal Trio (Chamber Adaptation) · Build-Your-Own (+ Piano)',
    audioUrl:
      'https://archive.org/download/lp_rigoletto-luisa-miller-i-lombardi_giuseppe-verdi-arturo-toscanini/disc1/01.01.%20I%20Lombardi%3A%20Act%20III%3A%20Trio%3A%20Qui%2C%20Posa%20Il%20Fianco.mp3',
    audioCredit: 'Toscanini · NBC Symphony Soloists (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/lp_rigoletto-luisa-miller-i-lombardi_giuseppe-verdi-arturo-toscanini',
  },

  // ================= 5-VOICE UNACCOMPANIED VOCAL QUINTET (SPLIT PARTS OR SOLO OVER 4-PART CHOIR) =================
  {
    id: 'stanford-blue-bird',
    title: 'The Blue Bird, Op. 119, No. 3',
    composerOrArtist: 'Charles Villiers Stanford',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quintet', 'larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '5-Voice A Cappella (Quintet · Split or Solo Over Choir)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 5,
    voiceCountNote: 'Requires 5 Voices Minimum with 2 Sopranos (SAATB — Soprano Solo floats simultaneously over occupied 4-Part Soprano II, Alto, Tenor, Bass Choir)',
    eraLabel: 'English Late Romantic (1910)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '5-Voice A Cappella · Poetic English Partsong',
    duration: '03:50',
    ensembles: 'Unaccompanied Vocal Quintet (5 Singers: 2 Sopranos, Alto, Tenor, Bass) · Larger Ensemble',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'gibbons-silver-swan',
    title: 'The Silver Swan',
    composerOrArtist: 'Orlando Gibbons',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quintet', 'larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '5-Voice A Cappella (Quintet · Split or Solo Over Choir)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 5,
    voiceCountNote: 'Requires 5 Voices (SSATB) in authentic original scoring (use Farmer’s “Fair Phyllis” for strict 4-part SATB)',
    eraLabel: 'English Renaissance (1612)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '5-Voice A Cappella · Quintessential Madrigal',
    duration: '01:55',
    ensembles: 'Unaccompanied Vocal Quintet (5 Singers: SSATB) · Larger Ensemble',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'gjeilo-ubi-caritas',
    title: 'Ubi Caritas',
    composerOrArtist: 'Ola Gjeilo',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quintet', 'larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '5-Voice A Cappella (Quintet · Split or Solo Over Choir)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 5,
    voiceCountNote: '5 Singers Recommended (SATB with brief Soprano divisi SSATB to cover split chords cleanly)',
    eraLabel: 'Contemporary (2005)',
    category: '20th-Century & Contemporary Choral',
    moment: '5-Voice A Cappella · Luminous Contemporary Motet',
    duration: '03:20',
    ensembles: 'Unaccompanied Vocal Quintet (5 Singers: SSATB) · Larger Vocal Ensemble (5–8 Singers)',
    audioUrl: 'https://archive.org/download/StBarnabasOttawaEvensongFeb102019/11motet-ubi-caritas-gjeilo.mp3',
    audioCredit: 'St. Barnabas Choir Ottawa · Ola Gjeilo (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/StBarnabasOttawaEvensongFeb102019',
  },
  {
    id: 'down-to-the-river-to-pray',
    title: 'Down to the River to Pray (Choral Setting with Soloist)',
    composerOrArtist: 'Traditional American Spiritual / Appalachian Hymn',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quintet', 'larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '5-Voice A Cappella (Quintet · Split or Solo Over Choir)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 5,
    voiceCountNote: 'Requires 5 Singers Minimum (4-Part SATB Backing + 1 Extra Soprano/Alto Soloist, since the soloist sings over occupied SATB backing)',
    eraLabel: 'Traditional Folk / Spiritual',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: '5-Voice A Cappella · Reflective Folk Spiritual',
    duration: '03:15',
    ensembles: 'Unaccompanied Vocal Quintet (5 Singers: SATB + Extra Soloist) · Larger Ensemble',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'vaughan-williams-loch-lomond',
    title: 'Loch Lomond (1921 Folk Arrangement)',
    composerOrArtist: 'Traditional Scottish (Arr. Ralph Vaughan Williams)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['unaccompanied-vocal-quintet', 'larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '5-Voice A Cappella (Quintet · Split or Solo Over Choir)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 5,
    voiceCountNote: 'Requires 5–6+ Voices (RVW 1921 is Baritone Solo + 4-Part TTBB Male Chorus with divisi; SATB + Baritone/Tenor Solo adaptations also require +1 extra Baritone/Tenor above the 4 chorus lines)',
    eraLabel: 'English Folk Setting (1921 · US Public Domain)',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: '5+ Voice A Cappella · Baritone Solo & Humming Chorus',
    duration: '04:05',
    ensembles: 'Unaccompanied Vocal Quintet / Larger Ensemble (Baritone Solo + 4-Part Chorus)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },

  // ================= LARGER UNACCOMPANIED VOCAL ENSEMBLE (6–8 SINGERS MAX — SPLIT UP TO 8 NOTES) =================
  {
    id: 'bruckner-christus-factus-est',
    title: 'Christus Factus Est, WAB 11',
    composerOrArtist: 'Anton Bruckner',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '6–8 Voice A Cappella (Up to 8 Notes Max)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 6,
    voiceCountNote: 'Requires 6 Singers Minimum (SATB dividing up to 6-part SAATBB at climaxes)',
    eraLabel: 'Romantic (1884)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '6-Part Max A Cappella · Romantic Motet',
    duration: '05:24',
    ensembles: 'Larger Vocal Ensemble (6–8 Singers À La Carte · Divides to SAATBB)',
    audioUrl:
      'https://archive.org/download/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c/disc1/02.03.%20Graduale%20%22Christus%20Factus%20Est%20Pro%20Nobis%22.mp3',
    audioCredit: 'Chor des Bayerischen Rundfunks · Eugen Jochum (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c',
  },
  {
    id: 'durufle-ubi-caritas',
    title: 'Ubi Caritas (from Quatre Motets sur des Thèmes Grégoriens, Op. 10)',
    composerOrArtist: 'Maurice Duruflé',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '6–8 Voice A Cappella (Up to 8 Notes Max)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied; note: under copyright in most jurisdictions — see Elgar or Bruckner for public domain)',
    minSingers: 6,
    voiceCountNote: 'Requires 6–8 Singers (SATB expanding into SATTBB / SSAATTBB divisi)',
    eraLabel: '20th-Century French (1960)',
    category: '20th-Century & Contemporary Choral',
    moment: '6–8 Part A Cappella · Gregorian Motet',
    duration: '02:35',
    ensembles: 'Larger Vocal Ensemble (6–8 Singers À La Carte · Divides to SATTBB/SSAATTBB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'biebl-ave-maria',
    title: 'Ave Maria (Angelus Domini)',
    composerOrArtist: 'Franz Biebl',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '6–8 Voice A Cappella (Up to 8 Notes Max)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 7,
    voiceCountNote: 'Requires 7–8 Voices Minimum (7-Part Antiphonal Double Choir: 3-Voice Solo Trio TTB/SAT + 4-Part Main Choir TTBB/ATTB or SAATTBB)',
    eraLabel: '20th-Century Sacred (1964 · US Public Domain)',
    category: '20th-Century & Contemporary Choral',
    moment: '7-Part Antiphonal A Cappella · Layered Sacred Setting',
    duration: '06:20',
    ensembles: 'Larger Vocal Ensemble (7–8 Singers À La Carte · Antiphonal Trio + 4-Part Choir)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bruckner-ave-maria-7',
    title: 'Ave Maria, WAB 6 (7-Part Motet: SAATTBB)',
    composerOrArtist: 'Anton Bruckner',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '6–8 Voice A Cappella (Up to 8 Notes Max)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied; note: Bruckner’s 1856 WAB 5 setting is 4-part SATB + Organ & Soloists)',
    minSingers: 7,
    voiceCountNote: 'Requires 7 Singers Minimum (7-Part SAATTBB — 1 Soprano, 2 Altos, 2 Tenors, 2 Basses)',
    eraLabel: 'Romantic (1861)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '7-Part A Cappella · Cathedral Sacred Motet',
    duration: '03:52',
    ensembles: 'Larger Vocal Ensemble (7–8 Singers À La Carte · SAATTBB)',
    audioUrl:
      'https://archive.org/download/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c/disc1/01.02.%20%22Ave%20Maria%22.mp3',
    audioCredit: 'Chor des Bayerischen Rundfunks · Eugen Jochum (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/lp_8-motetten-150-psalm_anton-bruckner-eugen-jochum-maria-stader-c',
  },
  {
    id: 'whitacre-lux-aurumque',
    title: 'Lux Aurumque',
    composerOrArtist: 'Eric Whitacre',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 8,
    voiceCountNote: 'For 8 Voices and No Fewer (SSAATTBB); add +1 Extra Soprano (9 Singers Total) if Soprano Soloist does not double Soprano I',
    eraLabel: 'Contemporary (2000)',
    category: '20th-Century & Contemporary Choral',
    moment: '8 Voices Minimum (No Fewer) · Radiant Modern A Cappella',
    duration: '04:15',
    ensembles: 'Larger Vocal Ensemble (8 Singers Minimum & No Fewer · SSAATTBB; 9 with separate Soprano Solo)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'grieg-ave-maris-stella',
    title: 'Ave Maris Stella, EG 150 (8-Voice Choral Setting)',
    composerOrArtist: 'Edvard Grieg',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Choral Arrangement; originally solo voice & piano)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SSAATTBB)',
    eraLabel: 'Romantic (1893)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '8 Voices Minimum · Nordic Sacred Hymn',
    duration: '03:20',
    ensembles: 'Larger Vocal Ensemble (8 Singers Minimum · SSAATTBB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bruckner-os-justi',
    title: 'Os Justi, WAB 30 (Lydian Mode Motet)',
    composerOrArtist: 'Anton Bruckner',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella (with Optional Organ on closing unison plainchant “Inveni David”)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SSAATTBB throughout core choral motet)',
    eraLabel: 'Romantic (1879)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '8-Voice A Cappella · Meditative Lydian Polyphony',
    duration: '04:45',
    ensembles: 'Larger Vocal Ensemble (8 Singers Minimum · SSAATTBB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'rachmaninoff-bogoroditse',
    title: 'Bogoroditse Devo (Rejoice, O Virgin — All-Night Vigil, Op. 37 No. 6)',
    composerOrArtist: 'Sergei Rachmaninoff',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Singers for Full Scored SSAATTBB Divisi Climaxes',
    eraLabel: 'Russian Romantic (1915)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: '8-Part Divisi A Cappella · Russian Orthodox Vespers',
    duration: '02:56',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SSAATTBB Divisi)',
    audioUrl:
      'https://archive.org/download/vespers-op.-37-388050/06%20-%20Vespers%2C%20Op.%2037%20-%206.%20Rejoice%2C%20Virgin%20%28Ave%20Maria%29%20-%20Vespers%20%28The%20Saint%20Petersburg%20Cappella%2C%20choirmaster-%20Vladislav%20Chern.mp3',
    audioCredit: 'The Saint Petersburg Cappella · Vladislav Chernushenko (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/vespers-op.-37-388050',
  },
  {
    id: 'shenandoah-erb-8part',
    title: 'Shenandoah (8-Part Concert Arrangement)',
    composerOrArtist: 'Traditional American Folk Song (Arr. James Erb)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied; for 4 singers use Standard 4-Part SATB Folk Setting)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SSAATTBB 8-Part Divisi)',
    eraLabel: '20th-Century Folk Arrangement',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: '8-Part A Cappella · Lush Concert Folk Arrangement',
    duration: '04:05',
    ensembles: 'Larger Vocal Ensemble (8 Singers Minimum · SSAATTBB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'lotti-crucifixus-8',
    title: 'Crucifixus à 8 (8-Part Double Choir)',
    composerOrArtist: 'Antonio Lotti',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SSAATTBB)',
    eraLabel: 'Baroque (c. 1717)',
    category: 'Baroque & Ceremonial',
    moment: '8-Part A Cappella · Baroque Suspension Classic',
    duration: '03:35',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SSAATTBB)',
    audioUrl: 'https://archive.org/download/71LottiCrucifixusFor8Voices/71_Lotti%20-%20Crucifixus%20for%208%20voices.mp3',
    audioCredit: 'Lotti Crucifixus for 8 Voices (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/71LottiCrucifixusFor8Voices',
  },
  {
    id: 'bach-komm-jesu-komm',
    title: 'Komm, Jesu, komm, BWV 229 (8-Part Double Choir)',
    composerOrArtist: 'Johann Sebastian Bach',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied; optional continuo colla parte)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SATB + SATB Double Choir)',
    eraLabel: 'Baroque (1724)',
    category: 'Baroque & Ceremonial',
    moment: '8-Part A Cappella · Double Chorus Motet',
    duration: '08:45',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SATB + SATB)',
    audioUrl:
      'https://archive.org/download/lp_motets-jesu-meine-freude-komm-jesu-komm_johann-sebastian-bach-wiener-akademie-kamm/disc1/02.01.%20Motet%20%22Komm%2C%20Jesu%2C%20Komm%22.mp3',
    audioCredit: 'Wiener Akademie Kammerchor (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_motets-jesu-meine-freude-komm-jesu-komm_johann-sebastian-bach-wiener-akademie-kamm',
  },
  {
    id: 'lauridsen-o-magnum',
    title: 'O Magnum Mysterium (8-Part SATB Divisi)',
    composerOrArtist: 'Morten Lauridsen',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SATB expanding to 8-part SSAATTBB at climaxes)',
    eraLabel: 'Contemporary (1994)',
    category: '20th-Century & Contemporary Choral',
    moment: '8-Part A Cappella · Radiant Contemporary Classic',
    duration: '06:14',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SSAATTBB)',
    audioUrl:
      'https://archive.org/download/04-o-magnum-mysterium-lauridsen/O%20Magnum%20Mysterium%20%5BCD-R%2C%20Printed%5D/04%20O%20Magnum%20Mysterium%20%28Lauridsen%29.mp3',
    audioCredit: 'Lauridsen O Magnum Mysterium (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/04-o-magnum-mysterium-lauridsen',
  },
  {
    id: 'barber-agnus-dei',
    title: 'Agnus Dei (Choral Setting of Adagio for Strings)',
    composerOrArtist: 'Samuel Barber',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'piano-or-organ-optional',
    accompanimentNote: 'A Cappella (with Optional Organ/Piano Reduction)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices Minimum (SSAATTBB · add 1 Extra Soprano [9 total] if high Soprano I peak is sung as an independent solo)',
    eraLabel: '20th-Century American (1967)',
    category: '20th-Century & Contemporary Choral',
    moment: '8-Part A Cappella · Memorial & Concert Pinnacle',
    duration: '07:45',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SSAATTBB)',
    audioUrl:
      'https://archive.org/download/BarberAgnusDeiChoirOfNewCollegeOxford/Barber%20Agnus%20Dei%20Choir%20of%20New%20College%20Oxford.mp3',
    audioCredit: 'Choir of New College Oxford (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/BarberAgnusDeiChoirOfNewCollegeOxford',
  },
  {
    id: 'part-bogoroditse',
    title: 'Bogoróditse Djévo',
    composerOrArtist: 'Arvo Pärt',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['larger-vocal-ensemble', 'build-your-own'],
    vocalFormatTag: '8 Voices Minimum A Cappella (No Fewer · SSAATTBB)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied)',
    minSingers: 8,
    voiceCountNote: 'Requires 8 Voices (SATB expanding to 8-part SSAATTBB cluster chords at peaks)',
    eraLabel: 'Contemporary (1990)',
    category: '20th-Century & Contemporary Choral',
    moment: '8-Part A Cappella · Contemporary Liturgical Jewel',
    duration: '01:18',
    ensembles: 'Larger Vocal Ensemble (8 Singers À La Carte · SSAATTBB)',
    audioUrl:
      'https://archive.org/download/kammerchor-braunschweig/Kammerchor%20Braunschweig%20-%20Grandi%20Voci%20%282013%29/08%20Bogor%C3%B3ditse%20Dj%C3%A9vo%20-%20Kammerchor%20Braunschweig.mp3',
    audioCredit: 'Kammerchor Braunschweig (Internet Archive)',
    sourcePageUrl: 'https://archive.org/details/kammerchor-braunschweig',
  },

  // ================= 9-VOICE & LARGER ACCOMPANIED / STAGE / POP CHORAL (BUILD-YOUR-OWN CUSTOM ENSEMBLE) =================
  {
    id: 'allegri-miserere',
    title: 'Miserere mei, Deus (9-Voice Double Choir)',
    composerOrArtist: 'Gregorio Allegri',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: '9-Voice A Cappella Double Choir (Build-Your-Own)',
    accompanimentRequirement: 'a-cappella',
    accompanimentNote: 'A Cappella (Unaccompanied Double Choir)',
    minSingers: 9,
    voiceCountNote: 'Requires 9 Voices Minimum (5-Part Main Choir SATTB + 4-Part Remote Solo Quartet SSAB [2 Sopranos, Alto, Bass] uniting in 9-part finale)',
    eraLabel: 'Late Renaissance / Early Baroque (c. 1638)',
    category: 'Renaissance Sacred & Madrigals',
    moment: '9-Voice A Cappella · Sistine Chapel Masterwork',
    duration: '12:30',
    ensembles: 'Build-Your-Own Custom Ensemble (9 Singers Minimum: SATTB + SSAB)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'vivaldi-gloria-rv589',
    title: 'Gloria in D Major, RV 589',
    composerOrArtist: 'Antonio Vivaldi',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Larger Accompanied Choral (5+ Singers + Piano/Organ)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ or Piano Accompaniment (Keyboard Reduction of Strings, Trumpet, Oboe & Continuo)',
    minSingers: 6,
    voiceCountNote: 'Requires 6 Singers Minimum + Organ/Piano (4-Part SATB Choir + Additional Soprano II & Alto Soloists, e.g. Soprano I & II duet simultaneously in “Laudamus te”)',
    eraLabel: 'Baroque Sacred Masterwork (c. 1715)',
    category: 'Baroque & Ceremonial',
    moment: 'Festive Choral Masterwork · Accompanied',
    duration: '28:00',
    ensembles: 'Build-Your-Own Custom Ensemble (4-Part SATB + Extra Soloists + Organ/Piano)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'bruckner-ave-maria-wab5',
    title: 'Ave Maria, WAB 5 (1856 Setting with Soloists & Organ)',
    composerOrArtist: 'Anton Bruckner',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own', 'vocal-quartet-piano'],
    vocalFormatTag: 'Larger Accompanied Choral (5+ Singers + Piano/Organ)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Organ (or Piano/Cello) Accompaniment',
    minSingers: 6,
    voiceCountNote: '4-Part SATB Choir + Soprano & Alto Soloists (6 Singers recommended if soloists sing alongside full choir) + Organ',
    eraLabel: 'Romantic (1856)',
    category: 'Classical & Romantic Choral / Chamber',
    moment: 'Accompanied Sacred Motet · SATB + Organ',
    duration: '03:40',
    ensembles: 'Build-Your-Own (SATB + S/A Soloists + Organ) · Vocal Quartet & Piano',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'lauridsen-sure-on-this-shining-night',
    title: 'Sure on This Shining Night (from Nocturnes)',
    composerOrArtist: 'Morten Lauridsen',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Larger Accompanied Choral (5+ Singers + Piano/Organ)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment (Integral Piano Part Throughout)',
    minSingers: 6,
    voiceCountNote: 'Requires 6–8 Singers + Pianist (SATB expands into 6–8 part cluster divisi in “High summer holds the earth”)',
    eraLabel: 'Contemporary (2005)',
    category: '20th-Century & Contemporary Choral',
    moment: 'Accompanied Contemporary Nocturne · Concert / Evening Gala',
    duration: '04:45',
    ensembles: 'Build-Your-Own Custom Ensemble (6–8 Singers + Pianist)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'britten-there-is-no-rose',
    title: 'There Is No Rose (from A Ceremony of Carols, Op. 28)',
    composerOrArtist: 'Benjamin Britten',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Larger Accompanied Choral (5+ Singers + Piano/Organ)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Harp or Piano Accompaniment (Originally Treble Choir SSA + Harp)',
    minSingers: 3,
    voiceCountNote: '3 Treble Voices (SSA — 2 Sopranos & Alto) + Harp or Piano',
    eraLabel: '20th-Century Modern (1942)',
    category: '20th-Century & Contemporary Choral',
    moment: 'Winter Ceremony / Sacred Recital (SSA + Harp/Piano)',
    duration: '02:35',
    ensembles: 'Build-Your-Own Custom Ensemble (2 Sopranos · Alto · Harp or Piano)',
    audioUrl:
      'https://archive.org/download/lp_christmas-cantata-a-ceremony-of-carols_arthur-honegger-benjamin-britten-czech-phi/disc1/01.03.%20There%20Is%20No%20Rose.mp3',
    audioCredit: 'Prague Symphony Chorus · Britten (Internet Archive)',
    sourcePageUrl:
      'https://archive.org/details/lp_christmas-cantata-a-ceremony-of-carols_arthur-honegger-benjamin-britten-czech-phi',
  },
  {
    id: 'beatles-all-you-need-is-love',
    title: 'All You Need Is Love (SATB Choral Arrangement)',
    composerOrArtist: 'The Beatles (John Lennon & Paul McCartney)',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Mixed-Genre Stage / Pop Choral (SATB + Piano & Soloists)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano (or Rhythm Combo) Accompaniment',
    minSingers: 5,
    voiceCountNote: 'Requires 5 Singers Minimum + Piano (4-Part SATB Backing + 1 Extra Featured Lead Soloist for overlapping solo/countermelody outro)',
    eraLabel: 'Classic Pop / Mixed-Genre (1967)',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: 'Mixed-Genre Recessional / Celebration Finale',
    duration: '03:20',
    ensembles: 'Build-Your-Own Custom Ensemble (5+ Singers + Piano / Optional Rhythm)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'pasek-paul-you-will-be-found',
    title: 'You Will Be Found (from Dear Evan Hansen)',
    composerOrArtist: 'Benj Pasek & Justin Paul',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Mixed-Genre Stage / Pop Choral (SATB + Piano & Soloists)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano Accompaniment',
    minSingers: 6,
    voiceCountNote: 'Requires 6 Singers Minimum + Piano (4-Part SATB Choir + 2 Extra Featured Soloists, since solo lines soar simultaneously over occupied SATB backing)',
    eraLabel: 'Contemporary Musical Theatre (2016)',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: 'Mixed-Genre Gala Feature / Modern Stage Ballad',
    duration: '04:15',
    ensembles: 'Build-Your-Own Custom Ensemble (4-Part SATB + 2 Extra Soloists + Piano)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
  {
    id: 'larson-seasons-of-love',
    title: 'Seasons of Love (from Rent)',
    composerOrArtist: 'Jonathan Larson',
    discipline: 'Classical Voice',
    suitability: 'vocal-only',
    suitableEnsembles: ['build-your-own'],
    vocalFormatTag: 'Mixed-Genre Stage / Pop Choral (SATB + Piano & Soloists)',
    accompanimentRequirement: 'piano-or-organ-required',
    accompanimentNote: 'Needs Piano (or Rhythm) Accompaniment',
    minSingers: 6,
    voiceCountNote: 'Requires 6 Singers Minimum + Piano (4-Part SATB Choir + 2 Extra Featured Female & Male Soloists belting simultaneously over the SATB choir vamp)',
    eraLabel: 'Musical Theatre (1996)',
    category: 'Folk, Musical Theatre & Pop Choral',
    moment: 'Mixed-Genre Reception / Celebration Showstopper',
    duration: '03:00',
    ensembles: 'Build-Your-Own Custom Ensemble (4-Part SATB + 2 Extra Soloists + Piano)',
    audioUrl: '',
    audioCredit: '',
    sourcePageUrl: '',
  },
];

export type NoticeEvaluationStatus =
  | 'unselected'
  | 'custom-eligible'
  | 'curated-4-week'
  | 'byo-under-6-weeks'
  | 'case-by-case';

export interface NoticeEvaluation {
  status: NoticeEvaluationStatus;
  daysUntilEvent: number | null;
  weeksUntilEvent: number | null;
  headline: string;
  detail: string;
  repertoireModeLabel: string;
  allowCustomProgramSubmission: boolean;
}

export function evaluateBookingNotice(
  eventDateStr: string,
  ensembleId: BookingEnsembleId
): NoticeEvaluation {
  if (!eventDateStr) {
    if (ensembleId === 'build-your-own') {
      return {
        status: 'unselected',
        daysUntilEvent: null,
        weeksUntilEvent: null,
        headline: '6-Week Advance Notice Required for Build-Your-Own Programs',
        detail:
          'Custom Build-Your-Own ensemble programs must be submitted at least 6 weeks in advance. Requests inside 4 weeks are considered on a case-by-case basis.',
        repertoireModeLabel: 'Select an event date to confirm program timeline',
        allowCustomProgramSubmission: true,
      };
    }

    return {
      status: 'unselected',
      daysUntilEvent: null,
      weeksUntilEvent: null,
      headline: 'Advance Notice Policy: 5 Weeks Custom · 4 Weeks PMP-Curated · < 4 Weeks Case-by-Case',
      detail:
        'Full custom repertoire programs for String Quartet, Brass Quintet, Vocalist & Piano, and Vocal Quartet require at least 5 weeks advance notice. At 4 weeks, requests are honored with repertoire crafted by the ensemble and PMP in consultation with you.',
      repertoireModeLabel: 'Select an event date to confirm program timeline',
      allowCustomProgramSubmission: true,
    };
  }

  const parsed = new Date(`${eventDateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return {
      status: 'unselected',
      daysUntilEvent: null,
      weeksUntilEvent: null,
      headline: 'Enter a valid event date',
      detail: 'Please select a valid calendar date so we can check your booking timeline.',
      repertoireModeLabel: 'Pending date verification',
      allowCustomProgramSubmission: true,
    };
  }

  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = parsed.getTime() - todayMidnight.getTime();
  const daysUntilEvent = Math.round(diffMs / (1000 * 60 * 60 * 24));
  const weeksUntilEvent = Math.floor(daysUntilEvent / 7);

  if (daysUntilEvent < 28) {
    return {
      status: 'case-by-case',
      daysUntilEvent,
      weeksUntilEvent,
      headline: `Less Than 4 Weeks Notice (${Math.max(0, daysUntilEvent)} days away) — Case-by-Case Basis Only`,
      detail:
        'Requests submitted less than 4 weeks prior to an event are considered strictly on a case-by-case basis depending on musician and score availability. You may still submit this inquiry and our artistic director will respond promptly.',
      repertoireModeLabel: 'Case-by-Case Availability Review (< 4 Weeks Notice)',
      allowCustomProgramSubmission: false,
    };
  }

  if (ensembleId === 'build-your-own') {
    if (daysUntilEvent >= 42) {
      return {
        status: 'custom-eligible',
        daysUntilEvent,
        weeksUntilEvent,
        headline: `6+ Weeks Advance Notice Met (${weeksUntilEvent} weeks away)`,
        detail:
          'Your Build-Your-Own ensemble qualifies for full custom program submission and personalized instrumentation scoring.',
        repertoireModeLabel: 'Full Custom Program (6+ Weeks Build-Your-Own Window)',
        allowCustomProgramSubmission: true,
      };
    }

    return {
      status: 'byo-under-6-weeks',
      daysUntilEvent,
      weeksUntilEvent,
      headline: `Build-Your-Own Requires 6+ Weeks Notice (Your date is ${daysUntilEvent} days away)`,
      detail:
        'Custom Build-Your-Own ensemble programs require at least 6 weeks advance notice. Because your date is 4–6 weeks away, you may either switch to a featured standard ensemble (String Quartet, Brass Quintet, Vocalist & Piano, or Vocal Quartet) under our 4-week PMP-curated option, or submit your Build-Your-Own request for case-by-case review.',
      repertoireModeLabel: 'Build-Your-Own Under 6 Weeks (Case-by-Case Review or Switch to Standard Ensemble)',
      allowCustomProgramSubmission: false,
    };
  }

  if (daysUntilEvent >= 35) {
    return {
      status: 'custom-eligible',
      daysUntilEvent,
      weeksUntilEvent,
      headline: `5+ Weeks Advance Notice Met (${weeksUntilEvent} weeks away)`,
      detail:
        'Your date qualifies for full custom repertoire selection—attach pieces directly from our library and list custom works below.',
      repertoireModeLabel: 'Client-Selected Custom Program (5+ Weeks Advance Notice)',
      allowCustomProgramSubmission: true,
    };
  }

  return {
    status: 'curated-4-week',
    daysUntilEvent,
    weeksUntilEvent,
    headline: `4-Week Notice Window (${daysUntilEvent} days away) — PMP & Ensemble Curated Repertoire`,
    detail:
      'Because your date is between 4 and 5 weeks away, we can honor String Quartet, Brass Quintet, Vocalist & Piano, Vocal Quartet, and standard ensemble bookings, with the repertoire chosen by the ensemble and crafted with guidance from Philly Music Pros based on your event—in direct consultation with you.',
    repertoireModeLabel: 'Ensemble & PMP Curated Repertoire (4-Week Window, Client Consultation)',
    allowCustomProgramSubmission: false,
  };
}

export const OCCASIONS: EventOccasion[] = [
  {
    index: '01',
    title: 'Weddings & Cathedral Ceremonies',
    subtitle: 'String Quartets · Ceremonial Trumpets · Classical Soloists · Brass Quintets',
    description:
      'Every cue timed to the exact step down the aisle. Our classically-trained string players, trumpeters, brass ensembles, and vocalists coordinate seamlessly with your officiant, organist, and planner across Philadelphia, the Main Line, and Central Jersey.',
    highlights: [
      '30 minutes of guest-seating prelude included',
      'String, brass, or vocal pairings for sacred & civil vows',
      'Custom cue timing for processional, liturgy, and recessional',
    ],
  },
  {
    index: '02',
    title: 'Civic Galas, Museums & Historic Halls',
    subtitle: 'Donor Dinners · Cultural Receptions · Commencement Ceremonies',
    description:
      'Timeless acoustic presence engineered for Philadelphia’s landmark architecture—from stone-and-glass galleries on the Parkway to historic Center City ballrooms and university chapels.',
    highlights: [
      'Seamless venue arrival and acoustic setup coordination',
      'Fanfare brass entrances & refined chamber cocktail sets',
      'Concert black attire matched to your dress code',
    ],
  },
  {
    index: '03',
    title: 'Opera Recitals, Soirées & Private Concerts',
    subtitle: 'Vocal Arias · Chamber Trios · House Concerts · Milestone Anniversaries',
    description:
      'Bring the intimacy of a classical recital into your private residence, club parlor, or historic townhouse. Pair soprano and baritone vocalists with strings, piano, or horn for curated evening programs.',
    highlights: [
      'Curated 60-to-90 minute chamber or operatic programs',
      'Direct program consultation with our artistic director',
      'Bespoke printed repertoire order options available',
    ],
  },
  {
    index: '04',
    title: 'Sacred Masses, Liturgies & Memorial Tributes',
    subtitle: 'Cathedral Services · Oratorio Arias · Celebrations of Life',
    description:
      'Reverent, deeply expressive musicianship honoring centuries of sacred musical tradition. Experienced in Catholic, Episcopal, Lutheran, Jewish, and interfaith liturgical services across the Greater Delaware Valley.',
    highlights: [
      'Cantors, soloists, brass chorales, and string ensembles',
      'Direct coordination with parish music directors & organists',
      'Responsive scheduling for memorial and seasonal services',
    ],
  },
];

export const GENERAL_REFLECTIONS: GeneralReflectionItem[] = [
  {
    id: 'strings-atmosphere',
    quote:
      'Nothing replaces the physical resonance of live acoustic strings in a room. The moment the first violin and cello began our prelude, the entire atmosphere softened into something timeless and unforgettable.',
    hostContext: 'Reflections on Live Chamber Strings',
    eventSetting: 'Historic Ballroom Ceremony & Reception',
    disciplineFocus: 'String Quartet & Chamber Strings',
  },
  {
    id: 'brass-grandeur',
    quote:
      'Hearing live ceremonial brass echo beneath vaulted stone ceilings gives an entrance genuine grandeur. Guests turned in awe at the very first trumpet fanfare—recorded music simply cannot match that brilliance.',
    hostContext: 'Reflections on Ceremonial Brass',
    eventSetting: 'Sanctuary Vows & Civic Gala Entrance',
    disciplineFocus: 'Brass Quintet & Solo Trumpet',
  },
  {
    id: 'vocal-emotion',
    quote:
      'A classically-trained soprano singing Schubert and Puccini live in an intimate gallery brings an unmistakable human warmth to the evening. People were visibly moved from the opening phrase to the final cadence.',
    hostContext: 'Reflections on Classical Singers',
    eventSetting: 'Evening Donor Dinner & Sacred Service',
    disciplineFocus: 'Operatic & Sacred Vocalists',
  },
];

export const REGIONS: RegionOption[] = [
  {
    id: 'center-city',
    label: 'Center City & Greater Philadelphia',
    travelFee: 0,
    venuesExample: 'Rittenhouse, Old City, Parkway, Chestnut Hill',
  },
  {
    id: 'main-line',
    label: 'Main Line & Chester County',
    travelFee: 45,
    venuesExample: 'Ardmore, Bryn Mawr, Villanova, Wayne, Malvern',
  },
  {
    id: 'bucks-montco',
    label: 'Bucks & Montgomery Counties',
    travelFee: 60,
    venuesExample: 'New Hope, Doylestown, Ambler, Blue Bell',
  },
  {
    id: 'south-jersey',
    label: 'South Jersey & Shore Points',
    travelFee: 75,
    venuesExample: 'Cherry Hill, Haddonfield, Moorestown, Cape May',
  },
  {
    id: 'delaware',
    label: 'Brandywine Valley & Wilmington, DE',
    travelFee: 75,
    venuesExample: 'Chadds Ford, Kennett Square, Winterthur, Wilmington',
  },
  {
    id: 'trenton',
    label: 'Trenton & Mercer County, NJ',
    travelFee: 80,
    venuesExample: 'Trenton, Lawrenceville, Ewing, Pennington, Hopewell',
  },
  {
    id: 'princeton',
    label: 'Princeton & Central Jersey',
    travelFee: 95,
    venuesExample: 'Princeton, Princeton University Chapels, Plainsboro, Kingston',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'disciplines',
    question: 'Can we combine strings, brass, and classical singers for one event?',
    answer:
      'Yes—our Build Your Own Ensemble configurator lets you assemble up to 12 musicians across strings, brass, woodwinds, keyboard, harp, percussion, and classical vocalists. Please note that solo vocalists are never offered unaccompanied and always include piano or instrumental accompaniment.',
  },
  {
    id: 'advance-notice',
    question: 'How far in advance must I submit my ensemble and music program?',
    answer:
      'Build-Your-Own ensembles require at least 6 weeks advance notice for custom program submission. Featured standard ensembles (String Quartet, Brass Quintet, Vocalist & Piano, Vocal Quartet) require at least 5 weeks notice for custom repertoire selection; at 4 weeks notice, these requests are honored with repertoire chosen by the ensemble and crafted with PMP guidance in consultation with you. Requests under 4 weeks are considered on a case-by-case basis, but we strive to meet the needs of any client with a special day in mind. Please ask, and we will work with you to see what is possible!',
  },
  {
    id: 'cartage-fees',
    question: 'What are instrument cartage fees and when do they apply?',
    answer:
      'Published under Rule 8 of the Philadelphia Musicians’ Union (AFM Local 77-274), cartage reimburses musicians for transporting heavy, oversized, or fragile instruments—including Harp (+$100), Timpani (+$70), Drum Set (+$30), Concert Marimba/Vibraphone/Chimes (+$25), Portable Keyboard + Amp (+$50 total), and Double Bass, Cello, or Misc. Percussion (+$15 each). All Build-Your-Own cartage fees are itemized transparently in your quote.',
  },
  {
    id: 'outdoor',
    question: 'Can your string, brass, and vocal musicians perform outdoors?',
    answer:
      'Yes—with proper instrument care. Fine wooden string instruments require full shade (a tent, portico, or canopy) and dry footing away from direct sun or rain. Brass ensembles perform splendidly outdoors in historic courtyards and gardens, provided temperatures remain above 55°F and sheet music is sheltered from wind.',
  },
  {
    id: 'attire-arrival',
    question: 'What is included with arrival time, coordination, and concert black attire?',
    answer:
      'Musicians arrive 30 minutes prior to your contracted start time unless otherwise requested, allowing ample time to tune, warm up, and confirm exact cues with your coordinator, officiant, or organist. Standard attire for concert black includes attire ranging from business to formal, with long sleeves, pants, formal black shoes and socks or stockings, under most circumstances. Usually musicians use their individual taste of discretion and comfort to choose their own outfits, and on occasion, particularly for warmer weather, ladies may wear short or sleeveless tops which are flattering and dressy. For singers, usually they will appear more dressy and can wear bright colors including sundresses or gowns, for an evening event, also chosen at the artist’s discretion. If your event requires more formal or conservative attire, please specify this in the comments.',
  },
];

export const MIXED_GENRE_STYLES = ['Jazz', 'Musical Theatre', 'Contemporary'] as const;

export const MIXED_GENRE_STATEMENT =
  'Our musicians are classically-trained and very comfortable in classical repertoire, but their abilities frequently span beyond that. If you have a mixed-genre program to request, please let us know. Frequently, our performers are also seasoned in jazz, musical theatre, and contemporary styles and repertoire, and can likely accommodate a mixed-genre program with advance notice.';

export const ROSTER_MUSICIANS: RosterMusician[] = [];
