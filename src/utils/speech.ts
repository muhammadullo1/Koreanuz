export function canSpeakKorean(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedVoice;
  const ko =
    voices.find((v) => v.lang.toLowerCase() === 'ko-kr') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
  if (ko) cachedVoice = ko;
  return cachedVoice;
}

function cleanTextForTts(text: string): string {
  return text
    .replace(/\(([^)]+)\)/g, '$1')
    .replace(/\s*[–—-]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakKorean(text: string, rate = 1): Promise<boolean> {
  return new Promise((resolve) => {
    const cleaned = cleanTextForTts(text);
    if (!canSpeakKorean() || !cleaned) {
      resolve(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'ko-KR';
      utter.rate = rate;
      const v = pickKoreanVoice();
      if (v) utter.voice = v;
      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      window.speechSynthesis.speak(utter);
    } catch {
      resolve(false);
    }
  });
}

export function stopSpeaking(): void {
  if (canSpeakKorean()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
