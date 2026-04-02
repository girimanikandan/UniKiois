/**
 * Speech utilities using Web Speech API
 */

let speechSynth = null;
let currentUtterance = null;

function getSynth() {
    if (!speechSynth && typeof window !== 'undefined') {
        speechSynth = window.speechSynthesis;
    }
    return speechSynth;
}

export function speak(text, options = {}) {
    const synth = getSynth();
    if (!synth) return;

    // Only cancel if it's actually speaking or pending
    if (synth.speaking || synth.pending) {
        synth.cancel();
    }

    // A small timeout helps Chrome not drop the utterance after a cancel
    setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = options.rate || 0.9;
        utterance.pitch = options.pitch || 1;
        utterance.volume = options.volume || 1;

        // Some browsers will fail if lang is not fully supported or exact. 
        // We let the default handle it or provide a fallback.
        utterance.lang = options.lang || 'en-IN';

        if (options.onEnd) utterance.onend = options.onEnd;
        if (options.onStart) utterance.onstart = options.onStart;

        currentUtterance = utterance;
        synth.speak(utterance);
    }, 50);

    return true;
}

export function stopSpeaking() {
    const synth = getSynth();
    if (synth) synth.cancel();
}

export function isSpeaking() {
    const synth = getSynth();
    return synth ? synth.speaking : false;
}

export function triggerVibration(pattern = [100, 50, 100]) {
    if (navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}
