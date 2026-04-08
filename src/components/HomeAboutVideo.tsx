"use client";

import { useEffect, useRef } from "react";

const START_AT_SEC = 3;

type Props = {
  src: string;
  ariaLabel: string;
};

export function HomeAboutVideo({ src, ariaLabel }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const seekToStart = () => {
      if (video.duration && !Number.isNaN(video.duration)) {
        video.currentTime = Math.min(START_AT_SEC, Math.max(0, video.duration - 0.1));
      } else {
        video.currentTime = START_AT_SEC;
      }
    };

    const onLoadedMetadata = () => {
      seekToStart();
    };

    const onEnded = () => {
      seekToStart();
      void video.play();
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("ended", onEnded);

    if (video.readyState >= 1) {
      seekToStart();
    }

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("ended", onEnded);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className="aspect-video w-full object-cover"
      autoPlay
      muted
      playsInline
      controls
      preload="metadata"
      aria-label={ariaLabel}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
