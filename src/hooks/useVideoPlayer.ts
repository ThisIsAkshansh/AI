import { useCallback, useEffect, useRef, useState } from 'react';
import {
  LECTURE_SCENES,
  TIMELINE_BEATS,
  TOTAL_ESTIMATED_SECONDS,
  VOICE_OPTIONS,
  type VoiceOption,
} from '../data/lectureData';

export type AudioMode = 'indian-neural' | 'gemini-tts' | 'silent';

export function useVideoPlayer() {
  const [currentBeatIndex, setCurrentBeatIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatElapsedSec, setBeatElapsedSec] = useState(0);
  const [beatDurationSec, setBeatDurationSec] = useState(
    TIMELINE_BEATS[0].estimatedDurationSec,
  );
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [voiceId, setVoiceId] = useState<VoiceOption['id']>('ananya');
  const [audioMode, setAudioMode] = useState<AudioMode>('indian-neural');
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [voiceLevel, setVoiceLevel] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const inFlightRef = useRef<Map<string, Promise<string>>>(new Map());
  const playSessionRef = useRef(0);

  const currentBeat = TIMELINE_BEATS[currentBeatIndex];
  const currentScene = LECTURE_SCENES[currentBeat.sceneIndex];

  // Clean up object URLs on unmount
  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  const fetchBeatAudioUrl = useCallback(
    async (
      beatIndex: number,
      voice: VoiceOption['id'],
      mode: AudioMode,
    ): Promise<string> => {
      const beat = TIMELINE_BEATS[beatIndex];
      if (!beat) throw new Error('Invalid beat index');
      const key = `${mode}:${beat.id}:${voice}`;

      const cached = blobCacheRef.current.get(key);
      if (cached) return cached;

      const existing = inFlightRef.current.get(key);
      if (existing) return existing;

      const promise = (async () => {
        if (mode === 'indian-neural') {
          const textForVoice =
            voice === 'neerja' ? beat.voiceText : beat.speechScript;
          const res = await fetch('/api/neural-tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              beatId: beat.id,
              text: textForVoice,
              voiceId: voice,
              style: beat.voiceStyle,
            }),
          });

          if (!res.ok) {
            let errMsg = `Indian voice synthesis failed (${res.status})`;
            try {
              const json = (await res.json()) as { error?: string };
              if (json.error) errMsg = json.error;
            } catch {
              // ignore
            }
            throw new Error(errMsg);
          }

          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          blobCacheRef.current.set(key, url);
          return url;
        }

        const voiceOpt =
          VOICE_OPTIONS.find((v) => v.id === voice) || VOICE_OPTIONS[0];
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            beatId: beat.id,
            text: beat.voiceText,
            voiceName: voiceOpt.geminiVoice,
            style: beat.voiceStyle,
          }),
        });

        if (!res.ok) {
          let errMsg = `Gemini voice synthesis failed (${res.status})`;
          try {
            const json = (await res.json()) as { error?: string };
            if (json.error) errMsg = json.error;
          } catch {
            // ignore
          }
          throw new Error(errMsg);
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        blobCacheRef.current.set(key, url);
        return url;
      })().finally(() => {
        inFlightRef.current.delete(key);
      });

      inFlightRef.current.set(key, promise);
      return promise;
    },
    [],
  );

  // Warm up Beats 0..2 on mount in indian-neural mode so opening transitions are instant
  useEffect(() => {
    if (audioMode === 'indian-neural') {
      [0, 1, 2].forEach((idx) => {
        if (idx < TIMELINE_BEATS.length) {
          fetchBeatAudioUrl(idx, voiceId, 'indian-neural').catch(() => {});
        }
      });
    }
  }, [audioMode, voiceId, fetchBeatAudioUrl]);

  const prefetchAhead = useCallback(
    (fromIndex: number, voice: VoiceOption['id'], mode: AudioMode) => {
      if (mode === 'silent') return;
      [fromIndex + 1, fromIndex + 2].forEach((idx) => {
        if (idx < TIMELINE_BEATS.length) {
          fetchBeatAudioUrl(idx, voice, mode).catch(() => {});
        }
      });
    },
    [fetchBeatAudioUrl],
  );

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    return audioRef.current;
  }, []);

  // Voice modulation level meter loop
  useEffect(() => {
    if (!isPlaying || audioMode === 'silent' || isAudioLoading) {
      setVoiceLevel(0);
      return;
    }

    let rafId = 0;
    const tick = () => {
      const t = performance.now() / 135;
      const pulse = 0.42 + Math.abs(Math.sin(t) * Math.cos(t * 0.47)) * 0.55;
      setVoiceLevel(pulse);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, audioMode, isAudioLoading]);

  // Main Playback Effect
  useEffect(() => {
    const session = ++playSessionRef.current;
    const audio = ensureAudioElement();

    if (!isPlaying) {
      audio.pause();
      setIsAudioLoading(false);
      return;
    }

    if (audioMode === 'silent') {
      audio.pause();
      setIsAudioLoading(false);
      const targetDur = currentBeat.estimatedDurationSec;
      setBeatDurationSec(targetDur);

      const interval = setInterval(() => {
        setBeatElapsedSec((prev) => {
          const next = prev + 0.1 * playbackRate;
          if (next >= targetDur) {
            if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
              setCurrentBeatIndex((idx) => idx + 1);
              return 0;
            }
            setIsPlaying(false);
            return targetDur;
          }
          return next;
        });
      }, 100);

      return () => clearInterval(interval);
    }

    let cancelled = false;
    setAudioError(null);
    setIsAudioLoading(true);

    const startAudio = async () => {
      try {
        const url = await fetchBeatAudioUrl(
          currentBeatIndex,
          voiceId,
          audioMode,
        );
        if (cancelled || playSessionRef.current !== session) return;

        audio.src = url;
        audio.playbackRate = playbackRate;
        audio.currentTime = 0;

        audio.onloadedmetadata = () => {
          if (!cancelled && Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.playbackRate = playbackRate;
            setBeatDurationSec(audio.duration);
          }
        };

        audio.ontimeupdate = () => {
          if (!cancelled) {
            setBeatElapsedSec(audio.currentTime);
          }
        };

        audio.onerror = () => {
          if (cancelled || playSessionRef.current !== session) return;
          setIsAudioLoading(false);
          setIsPlaying(false);
          setAudioError('Audio stream interrupted. Press Play to resume.');
        };

        audio.onended = () => {
          if (cancelled || playSessionRef.current !== session) return;
          if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
            setBeatElapsedSec(0);
            setCurrentBeatIndex((idx) => idx + 1);
          } else {
            setIsPlaying(false);
          }
        };

        await audio.play();
        if (!cancelled) {
          audio.playbackRate = playbackRate;
          setIsAudioLoading(false);
          prefetchAhead(currentBeatIndex, voiceId, audioMode);
        }
      } catch (err) {
        if (cancelled || playSessionRef.current !== session) return;
        setIsAudioLoading(false);
        setIsPlaying(false);
        setAudioError(
          err instanceof Error
            ? err.message
            : 'Unable to play lecture voiceover.',
        );
      }
    };

    startAudio();

    return () => {
      cancelled = true;
      audio.pause();
      audio.onended = null;
      audio.ontimeupdate = null;
      audio.onloadedmetadata = null;
      audio.onerror = null;
    };
  }, [
    isPlaying,
    currentBeatIndex,
    voiceId,
    audioMode,
    currentBeat.estimatedDurationSec,
    ensureAudioElement,
    fetchBeatAudioUrl,
    prefetchAhead,
    playbackRate,
  ]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const jumpToBeat = useCallback((beatIdx: number, autoPlay?: boolean) => {
    const clamped = Math.max(0, Math.min(TIMELINE_BEATS.length - 1, beatIdx));
    setCurrentBeatIndex(clamped);
    setBeatElapsedSec(0);
    setBeatDurationSec(TIMELINE_BEATS[clamped].estimatedDurationSec);
    if (typeof autoPlay === 'boolean') {
      setIsPlaying(autoPlay);
    }
  }, []);

  const jumpToScene = useCallback(
    (sceneIndex: number, autoPlay = true) => {
      const target = TIMELINE_BEATS.findIndex((b) => b.sceneIndex === sceneIndex);
      if (target !== -1) {
        jumpToBeat(target, autoPlay);
      }
    },
    [jumpToBeat],
  );

  const togglePlay = useCallback(() => {
    setAudioError(null);
    setIsPlaying((p) => !p);
  }, []);

  const switchToIndianNeuralAndPlay = useCallback(() => {
    setAudioError(null);
    setAudioMode('indian-neural');
    setIsPlaying(true);
  }, []);

  const stepNextBeat = useCallback(() => {
    if (currentBeatIndex < TIMELINE_BEATS.length - 1) {
      jumpToBeat(currentBeatIndex + 1);
    }
  }, [currentBeatIndex, jumpToBeat]);

  const stepPrevBeat = useCallback(() => {
    if (currentBeatIndex > 0) {
      jumpToBeat(currentBeatIndex - 1);
    }
  }, [currentBeatIndex, jumpToBeat]);

  const seekByGlobalSecond = useCallback(
    (sec: number) => {
      const target = TIMELINE_BEATS.find(
        (b) => sec >= b.startSec && sec < b.endSec,
      );
      if (target) {
        jumpToBeat(target.globalIndex);
      } else if (sec >= TOTAL_ESTIMATED_SECONDS) {
        jumpToBeat(TIMELINE_BEATS.length - 1);
      }
    },
    [jumpToBeat],
  );

  const globalElapsedSec =
    currentBeat.startSec +
    Math.min(
      currentBeat.estimatedDurationSec,
      (beatElapsedSec / Math.max(beatDurationSec, 0.1)) *
        currentBeat.estimatedDurationSec,
    );

  return {
    currentBeatIndex,
    currentBeat,
    currentScene,
    isPlaying,
    beatElapsedSec,
    beatDurationSec,
    globalElapsedSec,
    totalEstimatedSeconds: TOTAL_ESTIMATED_SECONDS,
    playbackRate,
    setPlaybackRate,
    voiceId,
    setVoiceId,
    audioMode,
    setAudioMode,
    isAudioLoading,
    audioError,
    setAudioError,
    voiceLevel,
    togglePlay,
    switchToIndianNeuralAndPlay,
    jumpToBeat,
    jumpToScene,
    stepNextBeat,
    stepPrevBeat,
    seekByGlobalSecond,
  };
}
