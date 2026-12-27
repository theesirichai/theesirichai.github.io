"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Disc3,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl?: string;
  collectionViewUrl?: string;
}

const DEFAULT_ALBUM_QUERY = "A Fever You Can't Sweat Out Panic at the Disco";

export function TapeDeckView() {
  const [tracks, setTracks] = useState<ItunesTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(
            DEFAULT_ALBUM_QUERY
          )}&entity=song&limit=6`
        );
        if (!res.ok) throw new Error("fetch failed");
        const data = (await res.json()) as { results?: ItunesTrack[] };
        const valid = (data.results || []).filter(
          (t) =>
            t.previewUrl &&
            t.collectionName.toLowerCase().includes("fever")
        );
        if (active) {
          setTracks(valid.length > 0 ? valid : (data.results || []).slice(0, 6));
        }
      } catch {
        if (active) setError("โหลดพรีวิวจาก iTunes ไม่ได้ในตอนนี้");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const current = tracks[index];
  const coverUrl = current?.artworkUrl100?.replace("100x100bb", "600x600bb");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setProgress(0);
    if (current?.previewUrl) {
      audio.src = current.previewUrl;
      if (playing) {
        audio.play().catch(() => {
          setPlaying(false);
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, current?.previewUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!current?.previewUrl || !audio) {
      setPlaying((p) => !p);
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setError("เบราว์เซอร์บล็อกการเล่นเสียง ลองกดอีกครั้ง"));
    }
  };

  const prevTrack = () => {
    if (tracks.length === 0) return;
    setIndex((i) => (i - 1 + tracks.length) % tracks.length);
  };

  const nextTrack = () => {
    if (tracks.length === 0) return;
    setIndex((i) => (i + 1) % tracks.length);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto swiss-scroll bg-[var(--win)]">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
        preload="none"
      />

      {/* Deck Faceplate */}
      <div className="p-4 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex flex-col sm:flex-row items-center gap-4">
        {/* Spinning CD / Vinyl inside recessed bevel frame */}
        <div className="swiss-spec-frame shrink-0">
          <div className="w-28 h-28 rounded-full border-[1.5px] border-[var(--ink)] bg-[#1e1830] overflow-hidden relative flex items-center justify-center">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt={current?.collectionName || "Album cover"}
                className={`w-full h-full object-cover deck-spin ${
                  playing ? "" : "deck-spin-paused"
                }`}
              />
            ) : (
              <Disc3
                className={`w-12 h-12 text-[#e7dfff] deck-spin ${
                  playing ? "" : "deck-spin-paused"
                }`}
              />
            )}
            <span className="absolute w-7 h-7 rounded-full bg-[var(--win)] border-[1.5px] border-[var(--ink)]" />
            <span className="absolute w-2 h-2 rounded-full bg-[var(--accent)]" />
          </div>
        </div>

        <div className="flex-1 min-w-0 w-full space-y-2 text-center sm:text-left">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.09em] text-[var(--accent)] flex items-center justify-center sm:justify-start gap-1.5">
            <span
              className={`w-1.5 h-1.5 bg-[var(--accent)] ${
                playing ? "swiss-pulse" : "opacity-40"
              }`}
            />
            {playing ? "NOW SPINNING · 30S PREVIEW" : "ON ROTATION"}
          </div>

          <div>
            <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.02em] truncate">
              {current?.trackName ||
                (loading ? "Loading album..." : "A Fever You Can't Sweat Out")}
            </h3>
            <p className="text-[11.5px] text-[var(--muted)] truncate">
              {current?.artistName || "Panic! at the Disco"} —{" "}
              {current?.collectionName || "A Fever You Can't Sweat Out"}
            </p>
          </div>

          {/* Minimal hairline progress bar */}
          <div className="w-full h-1.5 border border-[var(--border)] bg-[var(--win)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-150"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>

          {/* Hardware transport buttons */}
          <div className="flex items-center justify-center sm:justify-start gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="swiss-btn p-1.5 border border-[var(--border)] bg-[var(--win)] hover:bg-[var(--ink)] hover:text-[var(--win)]"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="swiss-btn px-3.5 py-1.5 border border-[var(--border)] bg-[var(--ink)] text-[var(--win)] font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1.5"
            >
              {playing ? (
                <>
                  <Pause className="w-3 h-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="swiss-btn p-1.5 border border-[var(--border)] bg-[var(--win)] hover:bg-[var(--ink)] hover:text-[var(--win)]"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="swiss-btn p-1.5 border border-[var(--border-soft)] bg-[var(--win)] hover:border-[var(--ink)] ml-auto sm:ml-1"
            >
              {muted ? (
                <VolumeX className="w-3.5 h-3.5 text-[var(--muted)]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {error && (
            <div className="font-mono text-[10px] text-[var(--accent)]">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Tracklist */}
      <div className="divide-y divide-[var(--border-soft)] flex-1 min-h-0">
        {tracks.map((t, i) => {
          const active = i === index;
          return (
            <button
              key={t.trackId}
              type="button"
              onClick={() => {
                setIndex(i);
                setPlaying(true);
              }}
              className={`w-full text-left px-4 py-2 font-mono text-[11px] flex items-center justify-between gap-2 transition-colors ${
                active
                  ? "bg-[var(--ink)] text-[var(--win)] font-bold"
                  : "hover:bg-[var(--win-alt)] text-[var(--ink)]"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="text-[9.5px] opacity-65 tabular-nums w-4 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-sans text-[12px]">
                  {t.trackName}
                </span>
              </span>
              {active && playing && (
                <span className="text-[9px] tracking-[0.08em] uppercase shrink-0">
                  PLAY
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="px-4 py-2 border-t border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between font-mono text-[9.5px] text-[var(--muted)] shrink-0">
        <span>ITUNES PREVIEW</span>
        <a
          href={
            current?.collectionViewUrl ||
            "https://music.apple.com/search?term=A+Fever+You+Can%27t+Sweat+Out"
          }
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[var(--ink)] hover:underline font-bold"
        >
          OPEN ALBUM
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
