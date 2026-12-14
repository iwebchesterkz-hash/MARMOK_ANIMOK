'use client';

import { useState, useRef, useEffect } from 'react';

const NOTES: Array<[number, number]> = [
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.0, 0.25], [261.63, 0.35], [293.66, 0.15], [329.63, 0.8],
    [0, 0.2],
    [349.23, 0.25], [349.23, 0.25], [349.23, 0.35], [349.23, 0.15],
    [349.23, 0.25], [329.63, 0.25], [329.63, 0.25], [329.63, 0.12], [329.63, 0.13],
    [329.63, 0.25], [293.66, 0.25], [293.66, 0.25], [329.63, 0.25], [293.66, 0.5], [392.0, 0.5],
    [0, 0.3],
];

export function useHolidayMusic() {
    const [isPlaying, setIsPlaying] = useState(false);
    const ctxRef = useRef<AudioContext | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const idxRef = useRef(0);
    const activeRef = useRef(false);

    function playNote(freq: number, sec: number) {
        const ctx = ctxRef.current;
        if (!ctx || freq === 0) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 2, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + sec * 1.4);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + sec * 1.5);
    }

    function step() {
        if (!activeRef.current) return;
        const [freq, beats] = NOTES[idxRef.current];
        const sec = beats * 0.9;
        playNote(freq, sec);
        idxRef.current = (idxRef.current + 1) % NOTES.length;
        timerRef.current = setTimeout(step, sec * 1000);
    }

    function toggle() {
        if (activeRef.current) {
            activeRef.current = false;
            setIsPlaying(false);
            if (timerRef.current) clearTimeout(timerRef.current);
            return;
        }

        if (!ctxRef.current) {
            const AudioCtx =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            ctxRef.current = new AudioCtx();
        }

        if (ctxRef.current.state === 'suspended') {
            ctxRef.current.resume();
        }

        activeRef.current = true;
        setIsPlaying(true);
        step();
    }

    useEffect(() => {
        return () => {
            activeRef.current = false;
            if (timerRef.current) clearTimeout(timerRef.current);
            ctxRef.current?.close();
        };
    }, []);

    return { isPlaying, toggle };
}
