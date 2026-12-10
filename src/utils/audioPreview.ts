// Unified Real Public-Domain Classical Audio Player
// Streams verified public-domain MP3 recordings directly in HTML5 Audio without CORS blocking,
// and reports exact loading/playing/error states clearly.

export interface AudioPlaybackCallbacks {
  onStateChange: (state: 'loading' | 'playing' | 'stopped' | 'error') => void;
  onProgress: (pct: number, elapsedSec: number, totalSec: number) => void;
  onComplete: () => void;
}

class ClassicalAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private activeTrackId: string | null = null;
  private callbacks: AudioPlaybackCallbacks | null = null;

  public getActiveTrackId(): string | null {
    return this.activeTrackId;
  }

  public stop(): void {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.removeAttribute('src');
      this.audioEl.load();
      this.audioEl = null;
    }

    const prevCb = this.callbacks;
    this.activeTrackId = null;
    this.callbacks = null;
    prevCb?.onStateChange('stopped');
  }

  public async playTrack(
    trackId: string,
    audioUrl: string,
    callbacks: AudioPlaybackCallbacks
  ): Promise<void> {
    if (this.activeTrackId === trackId) {
      this.stop();
      return;
    }

    this.stop();
    this.activeTrackId = trackId;
    this.callbacks = callbacks;
    callbacks.onStateChange('loading');

    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = audioUrl;
    this.audioEl = audio;

    const handleTimeUpdate = () => {
      if (this.activeTrackId !== trackId || !this.audioEl) return;
      const total = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 180;
      const elapsed = audio.currentTime;
      const pct = Math.min(100, (elapsed / total) * 100);
      callbacks.onProgress(pct, elapsed, total);
    };

    const handlePlaying = () => {
      if (this.activeTrackId !== trackId) return;
      callbacks.onStateChange('playing');
    };

    const handleEnded = () => {
      if (this.activeTrackId !== trackId) return;
      this.stop();
      callbacks.onComplete();
    };

    const handleError = () => {
      if (this.activeTrackId !== trackId) return;
      this.audioEl = null;
      this.activeTrackId = null;
      this.callbacks = null;
      callbacks.onStateChange('error');
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    try {
      await audio.play();
    } catch {
      if (this.activeTrackId === trackId) {
        this.audioEl = null;
        this.activeTrackId = null;
        this.callbacks = null;
        callbacks.onStateChange('error');
      }
    }
  }
}

export const classicalAudioPlayer = new ClassicalAudioPlayer();
