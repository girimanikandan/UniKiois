/**
 * AI Mode Detection Engine
 * Rule-based detection for hackathon demo.
 * In production, this would use real sensor data from pressure sensors, cameras, and mics.
 */

export function detectMode(sensorData) {
    const { cane, audioResponse, slowInteraction } = sensorData;

    if (cane && audioResponse) return 'blind';
    if (!audioResponse) return 'deaf';
    if (slowInteraction) return 'cognitive';
    return 'normal';
}

export function simulateSensorData(mode) {
    const presets = {
        blind: { cane: true, audioResponse: true, slowInteraction: false },
        deaf: { cane: false, audioResponse: false, slowInteraction: false },
        cognitive: { cane: false, audioResponse: true, slowInteraction: true },
        normal: { cane: false, audioResponse: true, slowInteraction: false },
    };
    return presets[mode] || presets.normal;
}

export const modeInfo = {
    blind: {
        label: 'Blind Mode',
        icon: '👁️',
        description: 'Voice-guided navigation with text-to-speech',
        color: '#818cf8',
    },
    deaf: {
        label: 'Deaf Mode',
        icon: '🦻',
        description: 'Visual-only interface with large icons',
        color: '#f59e0b',
    },
    cognitive: {
        label: 'Cognitive Mode',
        icon: '🧠',
        description: 'Simplified interface with fewer options',
        color: '#ec4899',
    },
    normal: {
        label: 'Normal Mode',
        icon: '👤',
        description: 'Full-featured kiosk experience',
        color: '#6366f1',
    },
};
