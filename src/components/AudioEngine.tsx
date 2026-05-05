"use client";
import { useEffect, useRef } from "react";
import { usePlayer } from "@/lib/store";
import { useData } from "./DataProvider";

export default function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const storyId = usePlayer((s) => s.storyId);
  const chapterId = usePlayer((s) => s.chapterId);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const speed = usePlayer((s) => s.speed);
  const setDuration = usePlayer((s) => s.setDuration);
  const setCurrentTime = usePlayer((s) => s.setCurrentTime);
  const next = usePlayer((s) => s.next);
  const seekToken = usePlayer((s) => s.seekToken);
  const seekTarget = usePlayer((s) => s.seekTarget);

  const { getStoryById } = useData();
  const story = storyId ? getStoryById(storyId) : null;
  const chapter = story?.chapters.find((c) => c.id === chapterId) ?? null;

  useEffect(() => {
    if (!audioRef.current) return;
    if (!chapter) {
      audioRef.current.pause();
      return;
    }
    if (audioRef.current.src !== chapter.audioUrl) {
      audioRef.current.src = chapter.audioUrl;
      audioRef.current.load();
    }
    audioRef.current.playbackRate = speed;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [chapter, isPlaying, speed]);

  useEffect(() => {
    if (audioRef.current && seekToken > 0) {
      try {
        audioRef.current.currentTime = seekTarget;
      } catch {
        // ignore
      }
    }
  }, [seekToken, seekTarget]);

  return (
    <audio
      ref={audioRef}
      preload="metadata"
      onLoadedMetadata={(e) => setDuration((e.target as HTMLAudioElement).duration || 0)}
      onTimeUpdate={(e) =>
        setCurrentTime((e.target as HTMLAudioElement).currentTime || 0)
      }
      onEnded={() => {
        if (story) next(story);
      }}
    />
  );
}
