"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Music2, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  MusicPlayer,
  MusicPlayerContext,
  type MusicPlayerState,
  type RepeatMode,
  type Track,
} from "@/components/ui/music-player";

/** 主題歌「夕星 −ゆうづつ−」 RADWIMPS — https://music.youtube.com/watch?v=PbkLjbDt6o8 */
const VIDEO_ID = "PbkLjbDt6o8";

/* ---------------------------------------------------------------- YouTube IFrame API (typed subset) */

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  getVideoLoadedFraction(): number;
  setVolume(volume: number): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
};

type YTOptions = {
  videoId: string;
  width: string;
  height: string;
  playerVars: Record<string, number>;
  events: {
    onReady: () => void;
    onStateChange: (e: { data: number }) => void;
    onError: () => void;
  };
};

type YTApi = { Player: new (el: HTMLElement, opts: YTOptions) => YTPlayer };

declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const PLAYING = 1;
const PAUSED = 2;
const BUFFERING = 3;
const ENDED = 0;

let apiPromise: Promise<YTApi> | null = null;
function loadYouTubeApi(): Promise<YTApi> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.appendChild(script);
  });
  return apiPromise;
}

const WIDE_QUERY = "(min-width: 861px)";
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(WIDE_QUERY);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true,
  );
}

/* ---------------------------------------------------------------- the floating player */

/**
 * A Dens-UI MusicPlayer (card face) driven by a YouTube player instead of
 * <audio>. YouTube's embed rules require the player itself to stay visible
 * at 200×200 or more, so the card's cover IS the embed, and collapsing the
 * card pauses the song. `hold` pauses it while a trailer is playing.
 */
export function FloatingSong({ hold }: { hold: boolean }) {
  const wide = useWide();
  const [openPref, setOpenPref] = useState<boolean | null>(null);
  // Open by default on wide screens; a phone starts as a small pill.
  const open = openPref ?? wide;

  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("one");

  const player = useRef<YTPlayer | null>(null);
  const ready = useRef(false);
  const host = useRef<HTMLDivElement>(null);
  const repeatRef = useRef(repeat);
  const heldRef = useRef(false);
  const openRef = useRef(open);

  useEffect(() => {
    repeatRef.current = repeat;
    openRef.current = open;
  }, [repeat, open]);

  // The cover is a stable node the YouTube iframe is mounted into.
  const track = useMemo<Track>(
    () => ({
      id: VIDEO_ID,
      title: "夕星 −ゆうづつ−",
      artist: "RADWIMPS（主題歌）",
      src: `https://www.youtube.com/watch?v=${VIDEO_ID}`,
      cover: <div ref={host} className="nj-song-embed" />,
    }),
    [],
  );

  // Create the player once. Autoplay is attempted when the card is open;
  // browsers that block sound until a gesture get it on the first click/key/tap.
  useEffect(() => {
    let cancelled = false;
    let p: YTPlayer | null = null;
    const gestures = ["pointerdown", "keydown", "touchend"] as const;
    const onGesture = () => {
      gestures.forEach((g) => window.removeEventListener(g, onGesture, true));
      if (openRef.current && player.current?.getPlayerState() !== PLAYING) player.current?.playVideo();
    };

    loadYouTubeApi().then((YT) => {
      if (cancelled || !host.current) return;
      const target = document.createElement("div");
      host.current.appendChild(target);
      p = new YT.Player(target, {
        videoId: VIDEO_ID,
        width: "100%",
        height: "100%",
        playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3, modestbranding: 1 },
        events: {
          onReady: () => {
            if (cancelled || !p) return;
            player.current = p;
            ready.current = true;
            setLoading(false);
            setDuration(p.getDuration());
            p.setVolume(80);
            if (!openRef.current) return;
            p.playVideo();
            window.setTimeout(() => {
              if (!cancelled && p && p.getPlayerState() !== PLAYING) {
                gestures.forEach((g) => window.addEventListener(g, onGesture, true));
              }
            }, 1500);
          },
          onStateChange: ({ data }) => {
            if (data === PLAYING) {
              setPlaying(true);
              setLoading(false);
              if (p) setDuration(p.getDuration());
            } else if (data === BUFFERING) {
              setLoading(true);
            } else if (data === ENDED && repeatRef.current !== "off" && p) {
              p.seekTo(0, true);
              p.playVideo();
            } else if (data === PAUSED || data === ENDED || data === -1) {
              setPlaying(false);
              setLoading(false);
            }
          },
          onError: () => {
            setError(true);
            setLoading(false);
            setPlaying(false);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      gestures.forEach((g) => window.removeEventListener(g, onGesture, true));
      p?.destroy();
      player.current = null;
      ready.current = false;
    };
  }, []);

  // playhead and buffer while playing
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const p = player.current;
      if (!p) return;
      const d = p.getDuration();
      setTime(p.getCurrentTime());
      setBuffered(p.getVideoLoadedFraction() * d);
    }, 250);
    return () => window.clearInterval(id);
  }, [playing]);

  // volume and mute
  useEffect(() => {
    const p = player.current;
    if (!p || !ready.current) return;
    p.setVolume(Math.round(volume * 100));
    if (muted) p.mute();
    else p.unMute();
  }, [volume, muted]);

  // step aside while a trailer plays, then pick up again
  useEffect(() => {
    const p = player.current;
    if (!p) return;
    if (hold && p.getPlayerState() === PLAYING) {
      heldRef.current = true;
      p.pauseVideo();
    } else if (!hold && heldRef.current) {
      heldRef.current = false;
      if (openRef.current) p.playVideo();
    }
  }, [hold]);

  const state = useMemo<MusicPlayerState>(() => {
    const play = () => player.current?.playVideo();
    const pause = () => player.current?.pauseVideo();
    const seek = (s: number) => {
      player.current?.seekTo(s, true);
      setTime(s);
    };
    return {
      tracks: [track],
      index: 0,
      track,
      playing,
      loading,
      error,
      time,
      duration,
      buffered,
      volume,
      muted,
      shuffle: false,
      repeat,
      play,
      pause,
      toggle: () => (playing ? pause() : play()),
      next: () => seek(0),
      prev: () => seek(0),
      seek,
      setVolume: (v) => {
        setVolumeState(v);
        if (v > 0) setMuted(false);
      },
      toggleMute: () => setMuted((m) => !m),
      toggleShuffle: () => {},
      // one track: loop it, or let it end
      cycleRepeat: () => setRepeat((r) => (r === "off" ? "one" : "off")),
    };
  }, [track, playing, loading, error, time, duration, buffered, volume, muted, repeat]);

  const collapse = () => {
    player.current?.pauseVideo();
    setOpenPref(false);
  };
  const expand = () => {
    setOpenPref(true);
    player.current?.playVideo();
  };

  return (
    <aside className="nj-song" data-open={open} aria-label="主題歌プレーヤー">
      <MusicPlayerContext.Provider value={state}>
        <div className="nj-song-card" inert={!open || undefined}>
          <MusicPlayer variant="card" className="w-[224px] gap-3 rounded-none p-3 pb-4" />
          <Button
            variant="ghost"
            size="icon-sm"
            className="nj-song-close rounded-none"
            onClick={collapse}
            aria-label="プレーヤーをしまう（一時停止）"
          >
            <Minus />
          </Button>
        </div>
      </MusicPlayerContext.Provider>
      {!open && (
        <Button
          className="nj-song-pill h-10 rounded-none px-4 tracking-[0.12em] shadow-raised [font-family:var(--font-nj-mincho)]"
          onClick={expand}
        >
          <Music2 aria-hidden />
          主題歌「夕星」を聴く
        </Button>
      )}
    </aside>
  );
}
