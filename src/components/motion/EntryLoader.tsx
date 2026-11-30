"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

export function EntryLoader() {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasStartedRef = useRef(false);
  const dismissedRef = useRef(false);
  const unmountTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissLoader = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setFadingOut(true);

    try {
      window.dispatchEvent(new CustomEvent("atlanta_intro_complete"));
      window.dispatchEvent(new CustomEvent("jilo_intro_complete"));
    } catch {}

    if (unmountTimerRef.current) clearTimeout(unmountTimerRef.current);
    unmountTimerRef.current = setTimeout(() => {
      setVisible(false);
    }, 650);
  }, []);

  useEffect(() => {
    return () => {
      if (unmountTimerRef.current) clearTimeout(unmountTimerRef.current);
    };
  }, []);

  // Determine horizontal vs vertical entry video immediately upon client mount
  useEffect(() => {
    try {
      if (sessionStorage.getItem("atlanta_skip_intro_once") === "1") {
        sessionStorage.removeItem("atlanta_skip_intro_once");
        dismissedRef.current = true;
        setVisible(false);
        return;
      }
    } catch {}

    const isMobile =
      typeof window !== "undefined"
        ? window.matchMedia("(max-width: 767px)").matches || window.innerWidth < 768
        : false;

    setVideoSrc(
      isMobile
        ? "/video/entry/entry-vertical.mp4"
        : "/video/entry/entry-horizontal.mp4"
    );

    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        dismissLoader();
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [dismissLoader]);

  // Callback ref to guarantee muted, playsInline and properties before any load starts
  const attachVideoRef = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (node) {
      node.muted = true;
      node.defaultMuted = true;
      node.playsInline = true;
      node.setAttribute("muted", "");
      node.setAttribute("playsinline", "");
      node.setAttribute("webkit-playsinline", "true");
      node.setAttribute("x5-playsinline", "true");
    }
  }, []);

  // Trigger playback as soon as video element is ready
  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || dismissedRef.current) return;

    video.muted = true;
    video.defaultMuted = true;

    // If restored from cache at the end position, rewind to 0 so it plays once cleanly
    if (video.ended && !hasStartedRef.current) {
      try {
        video.currentTime = 0;
      } catch {}
    }

    if (!video.paused && video.currentTime > 0) {
      hasStartedRef.current = true;
      setIsPlaying(true);
      setAutoplayBlocked(false);
      return;
    }

    if (hasStartedRef.current && !video.paused) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          hasStartedRef.current = true;
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch((err) => {
          console.warn("[EntryLoader] Autoplay policy prevented playback:", err);
          setAutoplayBlocked(true);
        });
    }
  }, []);

  // Buffering gate, end-frame detection & stall watchdog
  useEffect(() => {
    if (!videoSrc || dismissedRef.current) return;
    const video = videoRef.current;
    if (!video) return;

    hasStartedRef.current = false;
    video.muted = true;
    video.defaultMuted = true;

    const onCanPlay = () => {
      startPlayback();
    };

    const onPlaying = () => {
      hasStartedRef.current = true;
      setIsPlaying(true);
      setAutoplayBlocked(false);
    };

    const onTimeUpdate = () => {
      if (dismissedRef.current) return;
      if (video.currentTime > 0) {
        hasStartedRef.current = true;
        setIsPlaying(true);
        setAutoplayBlocked(false);
      }
      if (
        video.ended ||
        (Number.isFinite(video.duration) &&
          video.duration > 0 &&
          video.currentTime >= video.duration - 0.18)
      ) {
        dismissLoader();
      }
    };

    const onEnded = () => {
      dismissLoader();
    };

    // If browser already buffered the video data (e.g. from cache)
    if (video.readyState >= 2) {
      startPlayback();
    } else {
      video.addEventListener("canplay", onCanPlay, { once: true });
      video.addEventListener("loadeddata", onCanPlay, { once: true });
    }

    video.addEventListener("playing", onPlaying);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);

    // Watchdog: if video stalls mid-playback, never starts within 4s, or holds at end, dismiss cleanly
    let lastTime = video.currentTime;
    let stalledTicks = 0;
    let unstartedTicks = 0;
    const watchdog = setInterval(() => {
      if (dismissedRef.current) return;
      if (video.ended) {
        dismissLoader();
        return;
      }
      if (video.currentTime > lastTime + 0.01) {
        lastTime = video.currentTime;
        stalledTicks = 0;
        unstartedTicks = 0;
      } else if (hasStartedRef.current || video.currentTime > 0) {
        stalledTicks += 1;
        // If playback stalled for >2s after starting, fade into home page
        if (stalledTicks >= 4) {
          dismissLoader();
        }
      } else {
        unstartedTicks += 1;
        // Retry play once at 1.5s if ready; if still stuck at 0 after 4.5s, dismiss into home page
        if (unstartedTicks === 3 && video.readyState >= 2) {
          startPlayback();
        } else if (unstartedTicks >= 9) {
          dismissLoader();
        }
      }
    }, 500);

    // Hard safety timeout (13s, allowing full 10s horizontal video + buffering) so site is never blocked indefinitely
    const safetyTimer = setTimeout(() => {
      dismissLoader();
    }, 13000);

    return () => {
      clearTimeout(safetyTimer);
      clearInterval(watchdog);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("loadeddata", onCanPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
    };
  }, [videoSrc, startPlayback, dismissLoader]);

  // Handle container click / tap:
  // If autoplay was blocked by browser policy, tap triggers play. Otherwise it skips/dismisses.
  const handleContainerClick = () => {
    if (autoplayBlocked && !isPlaying && videoRef.current) {
      const v = videoRef.current;
      v.muted = true;
      v.play()
        .then(() => {
          hasStartedRef.current = true;
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          dismissLoader();
        });
    } else {
      dismissLoader();
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ATLANTA Import and Export Entry Presentation"
      onClick={handleContainerClick}
      onTouchStart={autoplayBlocked ? handleContainerClick : undefined}
      className={cn(
        "fixed inset-0 z-[100050] select-none transition-opacity duration-700 ease-out bg-[#061820] cursor-pointer",
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      {/* ── Seamless Fullscreen Video ── */}
      {videoSrc && (
        <video
          key={videoSrc}
          ref={attachVideoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={dismissLoader}
          onError={(e) => {
            console.warn("[EntryLoader] Video error:", e);
            dismissLoader();
          }}
          className="w-full h-full object-cover object-center opacity-100 scale-[1.01] transition-opacity duration-700 ease-in"
          {...({
            "webkit-playsinline": "true",
            "x5-playsinline": "true",
          } as React.VideoHTMLAttributes<HTMLVideoElement>)}
        />
      )}

      {/* Tap to Play prompt if mobile browser strictly blocked unprompted autoplay (e.g. iOS Low Power Mode) */}
      {autoplayBlocked && !isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
          <div className="px-5 py-2.5 rounded-full bg-black/70 border border-white/30 text-white text-sm font-sans tracking-wide backdrop-blur-md animate-pulse shadow-2xl flex items-center gap-2">
            <span>Tap anywhere to begin</span>
            <span className="text-[#C17B58]">▶</span>
          </div>
        </div>
      )}

      {/* Subtle Black/Petrol Vignette Overlay for Cinema Look */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#061820]/40 via-transparent to-[#061820]/40 pointer-events-none" />

      {/* Discreet Minimal Skip Button (Top Right Corner with Notch Safe-Area Offset) */}
      <div className="absolute top-[max(1.25rem,env(safe-area-inset-top))] right-[max(1.25rem,env(safe-area-inset-right))] z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismissLoader();
          }}
          className="px-4 py-2 sm:py-1.5 rounded-full bg-black/70 hover:bg-black/90 active:scale-95 border border-white/20 hover:border-[#C17B58]/80 text-white/90 hover:text-white text-xs font-sans tracking-wider uppercase transition-all backdrop-blur-md cursor-pointer shadow-xl flex items-center gap-1.5"
        >
          <span>Skip</span>
          <span className="text-[#C17B58]">→</span>
        </button>
      </div>
    </div>
  );
}
