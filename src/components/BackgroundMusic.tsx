import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";

// Official Apple/iTunes audio stream for "Glue Song" by beabadoobee
const GLUE_SONG_AUDIO_URL =
  "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f9/6f/60/f96f6026-4134-b49b-234b-275b8ff5b6c9/mzaf_17653663805376085940.plus.aac.p.m4a";

const TARGET_VOLUME = 0.75;

export interface BackgroundMusicHandle {
  play: () => void;
  stop: () => void;
}

export const BackgroundMusic = forwardRef<
  BackgroundMusicHandle,
  { showControls: boolean }
>(function BackgroundMusic({ showControls }, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeIn = useCallback(
    (audio: HTMLAudioElement) => {
      clearFade();
      audio.volume = 0;
      fadeTimerRef.current = window.setInterval(() => {
        const next = Math.min(TARGET_VOLUME, audio.volume + 0.05);
        audio.volume = next;
        if (next >= TARGET_VOLUME) {
          clearFade();
        }
      }, 60);
    },
    [clearFade]
  );

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeIn(audio);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      fadeIn(audio);
    }
  }, [fadeIn]);

  const stopPlayback = useCallback(() => {
    clearFade();
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
  }, [clearFade]);

  useImperativeHandle(
    ref,
    () => ({
      play: startPlayback,
      stop: stopPlayback,
    }),
    [startPlayback, stopPlayback]
  );

  useEffect(() => clearFade, [clearFade]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      clearFade();
      audio.pause();
      setIsPlaying(false);
    } else {
      startPlayback();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={GLUE_SONG_AUDIO_URL}
        preload="auto"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {showControls && (
        <motion.button
          type="button"
          onClick={handleToggle}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4, scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label={
            isPlaying
              ? "Pause Glue Song by beabadoobee"
              : "Play Glue Song by beabadoobee"
          }
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-full border border-white/30 bg-white/95 px-4 py-3 font-sans text-xs font-semibold tracking-wide text-maroon shadow-2xl sm:bottom-10 sm:left-10 sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <span className="text-base leading-none" aria-hidden="true">
            {isPlaying ? "❚❚" : "♪"}
          </span>
          <span>
            {isPlaying ? "Glue Song · beabadoobee" : "Play Glue Song"}
          </span>
        </motion.button>
      )}
    </>
  );
});
