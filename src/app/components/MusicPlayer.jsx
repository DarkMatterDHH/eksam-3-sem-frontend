"use client";

import { useState, useRef } from "react";
import AudioPlayer, { RHAP_UI } from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const tracks = [
  {
    id: 1,
    title: "Black Box Funky",
    audio: "/black-box-funky.mp3",
    video: "/video-dj-crowd1.mp4",
  },
  {
    id: 2,
    title: "Euphoria",
    audio: "/euphoria.mp3",
    video: "/video-dj-crowd-2.mp4",
  },
  {
    id: 3,
    title: "Fashion Red Tape",
    audio: "/fashion-red-tape.mp3",
    video: "/video-crowd.mp4",
  },
];

export default function MusicPlayer() {
  const playerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffleEnabled, setShuffleEnabled] = useState(false);

  const track = tracks[activeIndex];

  function next() {
    if (shuffleEnabled) {
      const otherTracks = tracks.filter((item) => item.id !== track.id);

      if (otherTracks.length === 0) return;

      const randomIndex = Math.floor(Math.random() * otherTracks.length);
      const randomTrack = otherTracks[randomIndex];

      setActiveIndex(tracks.indexOf(randomTrack));
    } else if (activeIndex === tracks.length - 1) {
      setActiveIndex(0);
    } else {
      setActiveIndex(activeIndex + 1);
    }
  }

  function previous() {
    if (activeIndex === 0) {
      setActiveIndex(tracks.length - 1);
    } else {
      setActiveIndex(activeIndex - 1);
    }
  }

  function selectTrack(index) {
    if (index !== activeIndex) {
      setActiveIndex(index);
      return;
    }

    const audio = playerRef.current?.audio?.current;

    if (!audio) return;

    if (audio.paused) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }

  return (
    <section className="bg-[#080808] py-10 text-white md:py-16">
      <div className="mx-auto w-full max-w-6xl md:w-4/5">
        <header className="text-center">
          <h2 className="text-lg tracking-widest">NIGHT CLUB TRACK</h2>

          <div className="mx-auto mb-6 mt-3 md:mb-10 h-[2px] w-64 max-w-full bg-gradient-to-r from-transparent via-[#ff2670] to-transparent" />
        </header>

        <div className="grid items-center md:grid-cols-[200px_1fr]">
          <div className="relative hidden aspect-square overflow-hidden md:block">
            <video
              key={track.video}
              src={track.video}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />

            <div className="pointer-events-none absolute inset-0 bg-black/10" />
          </div>

          <div className="nightclub-audio min-w-0 px-4 pb-6 pt-2 md:px-8 md:py-6">
            <style>{`
              .nightclub-audio .rhap_container {
                background: transparent !important;
                box-shadow: none !important;
                padding: 0 !important;
                color: white;
              }

              .nightclub-audio .rhap_time {
                color: #fff !important;
                font-size: 11px !important;
                font-variant-numeric: tabular-nums;
                white-space: nowrap;
                flex-shrink: 0;
              }

              .nightclub-audio .rhap_progress-container {
                margin: 0;
              }

              .nightclub-audio .rhap_progress-bar {
                height: 2px !important;
                background: #8c2448 !important;
              }

              .nightclub-audio .rhap_progress-filled {
                background: #ff2670 !important;
              }

              .nightclub-audio .rhap_progress-indicator {
                width: 10px !important;
                height: 10px !important;
                top: -4px !important;
                margin-left: -5px;
                background: white !important;
                box-shadow: none !important;
              }

              .nightclub-audio .rhap_button-clear {
                color: white !important;
              }

              .nightclub-audio .rhap_button-clear:hover {
                color: #ff2670 !important;
              }

              .nightclub-audio .rhap_main-controls-button {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                margin: 0 3px;
              }

              .nightclub-audio .rhap_play-pause-button {
                width: 36px;
                height: 36px;
              }

              .nightclub-audio .rhap_volume-controls {
                flex: 0 0 auto;
              }

              .nightclub-audio .rhap_volume-bar-area {
                width: 64px;
              }

              .nightclub-audio .rhap_volume-bar {
                height: 2px !important;
                background: #ff2670 !important;
              }

              .nightclub-audio .rhap_volume-indicator {
                width: 8px !important;
                height: 8px !important;
                top: -3px !important;
                background: white !important;
                box-shadow: none !important;
              }

              .nightclub-audio .rhap_volume-button {
                display: flex;
                align-items: center;
                justify-content: center;
              }

              .nightclub-audio .rhap_controls-section {
                display: grid;
                grid-template-columns: auto auto auto 1fr auto auto 1fr auto;
                align-items: center;
                justify-content: space-between;
                gap: 5px;
                margin-top: 4px;
              }

              @media (max-width: 767px) {
                .nightclub-audio .rhap_controls-section {
                  grid-template-columns: 1fr auto auto auto 1fr;
                  grid-template-areas:
                    ". current slash duration ."
                    ". main main shuffle ."
                    "volume volume volume volume volume";
                  justify-items: center;
                  column-gap: 4px;
                  row-gap: 17px;
                  margin-top: 10px;
                }

                .nightclub-audio .rhap_current-time {
                  grid-area: current;
                }

                .nightclub-audio .rhap_total-time {
                  grid-area: duration;
                }

                .nightclub-audio .track-time-separator {
                  grid-area: slash;
                }

                .nightclub-audio .track-spacer {
                  display: none;
                }

                .nightclub-audio .rhap_main-controls {
                  grid-area: main;
                  justify-self: end;
                }

                .nightclub-audio .track-shuffle {
                  grid-area: shuffle;
                  justify-self: start;
                }

                .nightclub-audio .rhap_volume-controls {
                  grid-area: volume;
                  justify-self: center;
                }

                .nightclub-audio .rhap_volume-bar-area {
                  width: 80px;
                }
              }
            `}</style>

            <h3 className="mb-5 text-center text-xs font-semibold uppercase tracking-wide md:text-left">
              {track.title}
            </h3>

            <AudioPlayer
              ref={playerRef}
              src={track.audio}
              preload="metadata"
              autoPlay={false}
              autoPlayAfterSrcChange
              showSkipControls
              showJumpControls={false}
              showDownloadProgress={false}
              showFilledProgress
              customAdditionalControls={[]}
              onClickNext={next}
              onClickPrevious={previous}
              onEnded={next}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setIsPlaying(false)}
              timeFormat="mm:ss"
              defaultCurrentTime="00:00"
              defaultDuration="00:00"
              customIcons={{
                play: (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-current">
                    <Play size={15} fill="currentColor" className="ml-0.5" />
                  </span>
                ),

                pause: (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-current">
                    <Pause size={15} fill="currentColor" />
                  </span>
                ),

                previous: <SkipBack size={15} fill="currentColor" />,

                next: <SkipForward size={15} fill="currentColor" />,

                volume: <Volume2 size={19} />,
                volumeMute: <VolumeX size={19} />,
              }}
              customProgressBarSection={[RHAP_UI.PROGRESS_BAR]}
              customControlsSection={[
                RHAP_UI.CURRENT_TIME,

                <span
                  key="separator"
                  className="track-time-separator shrink-0 text-[11px] text-white/60"
                >
                  /
                </span>,

                RHAP_UI.DURATION,

                <div key="spacer-start" className="track-spacer" />,

                RHAP_UI.MAIN_CONTROLS,

                <button
                  key="shuffle"
                  type="button"
                  aria-label="Toggle shuffle"
                  aria-pressed={shuffleEnabled}
                  onClick={() => setShuffleEnabled((value) => !value)}
                  className={`track-shuffle transition-colors ${
                    shuffleEnabled
                      ? "text-[#ff2670]"
                      : "text-white hover:text-[#ff2670]"
                  }`}
                >
                  <Shuffle size={16} />
                </button>,

                <div key="spacer-end" className="track-spacer" />,

                RHAP_UI.VOLUME_CONTROLS,
              ]}
            />
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-center gap-3 md:block">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous track"
            className="order-2 z-20 border border-white/60 p-1 md:absolute md:-left-7 md:top-1/2 md:-translate-y-1/2 md:p-0.5 transition-colors hover:border-[#ff2670] hover:text-[#ff2670]"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="order-1 grid w-full grid-cols-1 md:grid-cols-3">
            {tracks.map((item, index) => {
              const selected = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTrack(index)}
                  aria-label={`${selected && isPlaying ? "Pause" : "Play"} ${item.title}`}
                  aria-pressed={selected}
                  className={`group relative aspect-[4/3] overflow-hidden bg-neutral-950 md:block md:aspect-video ${
                    selected ? "block" : "hidden"
                  }`}
                >
                  <video
                    src={item.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-0 transition-colors ${
                      selected
                        ? "bg-black/40"
                        : "bg-black/10 group-hover:bg-black/40"
                    }`}
                  />

                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                      selected
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#ff2670] text-[#ff2670]">
                      {selected && isPlaying ? (
                        <Pause size={18} fill="currentColor" />
                      ) : (
                        <Play
                          size={18}
                          fill="currentColor"
                          className="ml-0.5"
                        />
                      )}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-black/90 px-2 py-2 md:bg-transparent md:bg-gradient-to-t md:from-black/90 md:to-transparent md:pb-3 md:pt-8">
                    <span className="block truncate text-[9px] font-medium uppercase tracking-wider sm:text-xs">
                      {item.title}
                    </span>
                  </div>

                  {selected && (
                    <>
                      <span className="absolute left-0 top-0 h-7 w-7 bg-[#ff2670] [clip-path:polygon(0_0,100%_0,0_100%)]" />

                      <span className="absolute bottom-0 right-0 h-7 w-7 bg-[#ff2670] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next track"
            className="order-3 z-20 border border-white/60 p-1 md:absolute md:-right-7 md:top-1/2 md:-translate-y-1/2 md:p-0.5 transition-colors hover:border-[#ff2670] hover:text-[#ff2670]"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
