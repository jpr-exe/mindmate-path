import { useCallback } from "react";

/**
 * Clean text for better pronunciation (remove markdown-like chars, brackets, etc.)
 */
function cleanText(text: string): string {
  return text
    .replace(/[#*`_\[\]()\-+]/g, " ") // Remove markdown symbols
    .replace(/\s+/g, " ")            // Normalize spaces
    .trim();
}

/**
 * Simple heuristic to detect if a text is primarily Indonesian or English
 */
function detectLanguage(text: string): "id-ID" | "en-US" {
  // Common Indonesian stop words
  const indonesianWords = [
    "dan", "yang", "adalah", "untuk", "pada", "dengan", "saya", "kamu", "kita", 
    "mereka", "ini", "itu", "atau", "dari", "dalam", "ke", "akan", "bisa", "ada",
    "tidak", "karena", "tentang", "seperti", "tugas", "kuliah", "kecemasan", 
    "stres", "kesehatan", "mental", "masalah", "belajar", "akademik", "animasi",
    "bantuan", "peringatan", "prestasi", "harian", "panduan"
  ];
  
  const words = text.toLowerCase().split(/\s+/);
  const idCount = words.filter(w => indonesianWords.includes(w)).length;
  
  // If we find any common Indonesian words, prefer id-ID, else fallback to en-US
  return idCount > 0 ? "id-ID" : "en-US";
}

export function useSpeech() {
  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    // Cancel any current speaking immediately
    window.speechSynthesis.cancel();

    const cleaned = cleanText(text);
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    const lang = detectLanguage(cleaned);
    utterance.lang = lang;

    // Find a matching voice for the detected language if possible
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(
      (v) => v.lang.startsWith(lang.slice(0, 2))
    );
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    // Set reasonable speed/pitch
    utterance.rate = 1.05; // Slightly faster for native flow
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
  }, []);

  return { speak, cancel };
}
