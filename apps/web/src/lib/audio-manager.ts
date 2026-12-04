/** Local-only, user-initiated narration. No remote TTS or audio transport exists here. */
export interface LocalVoice { lang: string; localService: boolean }
export interface LocalUtterance {
  voice: LocalVoice | null;
  lang: string;
  rate: number;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}
export interface LocalSpeechPlatform {
  getVoices(): LocalVoice[];
  createUtterance(text: string): LocalUtterance;
  speak(utterance: LocalUtterance): void;
  cancel(): void;
}
export type AudioStatus = (message: string) => void;

export class AudioManager {
  private generation = 0;
  private disposed = false;
  private readonly platform: LocalSpeechPlatform | null;

  constructor(platform: LocalSpeechPlatform | null) { this.platform = platform; }

  /** Call only from a learner-initiated control; captions remain rendered by the caller. */
  speakLocal(text: string, onStatus: AudioStatus): void {
    if (this.disposed) {
      onStatus('Đã dừng đọc. Xem hướng dẫn bằng văn bản.');
      return;
    }
    this.stop();
    const content = text.trim();
    if (!content) {
      onStatus('Không có lời đọc; xem hướng dẫn bằng văn bản.');
      return;
    }
    if (!this.platform) {
      onStatus('Thiết bị không hỗ trợ đọc; xem hướng dẫn bằng văn bản.');
      return;
    }
    const voice = this.platform.getVoices().find(candidate =>
      candidate.localService === true && /^vi(?:-|_)/i.test(candidate.lang),
    );
    if (!voice) {
      onStatus('Chưa có giọng Việt cục bộ. Xem hướng dẫn bằng văn bản.');
      return;
    }

    const token = this.generation;
    try {
      const utterance = this.platform.createUtterance(content);
      utterance.voice = voice;
      utterance.lang = 'vi-VN';
      utterance.rate = 0.85;
      utterance.onend = () => {
        if (!this.disposed && token === this.generation) onStatus('Đã đọc xong.');
      };
      utterance.onerror = () => {
        if (!this.disposed && token === this.generation) onStatus('Đã dừng hoặc không đọc được. Xem hướng dẫn bằng văn bản.');
      };
      this.platform.speak(utterance);
      onStatus('Đang đọc bằng giọng Việt cục bộ.');
    } catch {
      onStatus('Không đọc được; xem hướng dẫn bằng văn bản.');
    }
  }

  stop(): void {
    this.generation += 1;
    this.platform?.cancel();
  }

  /** Scene exit and component teardown use the same deterministic cancellation path. */
  dispose(): void {
    if (this.disposed) return;
    this.stop();
    this.disposed = true;
  }
}

function browserPlatform(): LocalSpeechPlatform | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return null;
  const synthesis = window.speechSynthesis;
  return {
    getVoices: () => synthesis.getVoices(),
    createUtterance: text => new SpeechSynthesisUtterance(text) as unknown as LocalUtterance,
    speak: utterance => synthesis.speak(utterance as SpeechSynthesisUtterance),
    cancel: () => synthesis.cancel(),
  };
}

let audioManager: AudioManager | null = null;
function manager(): AudioManager { return audioManager ??= new AudioManager(browserPlatform()); }
export function speakLocal(text: string, onStatus: AudioStatus): void { manager().speakLocal(text, onStatus); }
export function stopVoice(): void { audioManager?.stop(); }
export function disposeAudio(): void { audioManager?.dispose(); audioManager = null; }
