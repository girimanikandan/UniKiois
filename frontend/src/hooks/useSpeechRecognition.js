import { useState, useEffect, useRef, useCallback } from "react";

export default function useSpeechRecognition({ onResult, lang = "en-IN" } = {}) {
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const isStartingRef = useRef(false); // ✅ Prevents double-start race
  const onResultRef = useRef(onResult);

  // Always keep onResult ref fresh
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("❌ Speech not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;   // one-shot: avoids mic picking up TTS
    recognition.interimResults = false;
    recognition.lang = lang;

    recognition.onresult = (event) => {
      if (isSpeakingRef.current) {
        console.log("🔇 Ignoring result — currently speaking");
        return;
      }
      const result = event.results[event.results.length - 1];
      if (result.isFinal) {
        const transcript = result[0].transcript.trim();
        const confidence = result[0].confidence;

        // Filter low-confidence noise (background sounds, mic bleed)
        if (confidence > 0 && confidence < 0.5) {
          console.warn(`🔇 Low confidence (${confidence.toFixed(2)}) ignored: "${transcript}"`);
          return;
        }

        console.log(`✅ Speech recognized (conf: ${confidence?.toFixed(2)}): ${transcript}`);
        onResultRef.current?.(transcript);
      }
    };

    recognition.onstart = () => {
      console.log("🎤 Listening...");
      isStartingRef.current = false; // ✅ Clear starting flag once truly started
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      isStartingRef.current = false;

      // ✅ Only restart if we should AND we're not speaking AND not mid-abort
      if (shouldListenRef.current && !isSpeakingRef.current) {
        setTimeout(() => {
          // Double-check flags after the delay — state may have changed
          if (shouldListenRef.current && !isSpeakingRef.current && !isStartingRef.current) {
            safeStart(recognition);
          }
        }, 400);
      }
    };

    recognition.onerror = (e) => {
      isStartingRef.current = false;

      if (e.error === "not-allowed") {
        console.error("❌ Microphone permission denied");
        shouldListenRef.current = false;
        setIsListening(false);
        return;
      }

      // "aborted" means we called abort() intentionally — do NOT restart
      if (e.error === "aborted") {
        console.log("🛑 Recognition aborted (intentional)");
        return;
      }

      console.error("❌ Recognition error:", e.error);

      if (shouldListenRef.current && !isSpeakingRef.current) {
        setTimeout(() => {
          if (shouldListenRef.current && !isSpeakingRef.current && !isStartingRef.current) {
            safeStart(recognition);
          }
        }, 500);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldListenRef.current = false;
      try { recognition.abort(); } catch {}
    };
  }, [lang]); // onResult intentionally excluded — handled via ref

  // ✅ Safe start helper — prevents InvalidStateError
  const safeStart = (recognition) => {
    if (isStartingRef.current) {
      console.warn("⚠️ Already starting, skipping");
      return;
    }
    isStartingRef.current = true;
    try {
      recognition.start();
    } catch (err) {
      isStartingRef.current = false;
      console.warn("⚠️ safeStart error:", err.message);
    }
  };

  const startListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    if (shouldListenRef.current || isStartingRef.current) {
      console.warn("⚠️ Already listening or starting");
      return;
    }

    console.log("🎤 Starting recognition...");
    shouldListenRef.current = true;
    safeStart(recognition);
  }, []);

  const stopListening = useCallback(() => {
    shouldListenRef.current = false;
    isStartingRef.current = false;
    try { recognitionRef.current?.abort(); } catch {}
    setIsListening(false);
  }, []);

  const setSpeaking = useCallback((speaking) => {
    isSpeakingRef.current = speaking;

    if (speaking) {
      // ✅ Mark as not-listening BEFORE abort so onend doesn't restart
      shouldListenRef.current = false;
      isStartingRef.current = false;
      setIsListening(false);
      try { recognitionRef.current?.abort(); } catch {}
    } else {
      // TTS done — re-arm for listening (startListening called by speakAssistant's onend)
      shouldListenRef.current = false; // let startListening() set this cleanly
    }
  }, []);

  return {
    isListening,
    startListening,
    stopListening,
    setSpeaking,
    hasSupport:
      typeof window !== "undefined" &&
      !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  };
}