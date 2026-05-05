"use client";
import Link from "next/link";
import { ChevronDown, Pause, Play, X } from "lucide-react";
import { usePlayer } from "@/lib/store";
import { useData } from "./DataProvider";
import { formatTime } from "@/lib/format";

export default function MiniPlayer() {
  const storyId = usePlayer((s) => s.storyId);
  const chapterId = usePlayer((s) => s.chapterId);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const toggle = usePlayer((s) => s.toggle);
  const stop = usePlayer((s) => s.stop);
  const currentTime = usePlayer((s) => s.currentTime);
  const duration = usePlayer((s) => s.duration);
  const { getStoryById } = useData();

  const story = storyId ? getStoryById(storyId) : null;
  const chapter = story?.chapters.find((c) => c.id === chapterId) ?? null;
  if (!story || !chapter) return null;

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-[58px] inset-x-0 z-20 flex justify-center pointer-events-none">
      <div className="w-full max-w-app pointer-events-auto mx-0">
        <div className="mx-2 mb-2 rounded-xl bg-panel/95 backdrop-blur border border-border shadow-lg overflow-hidden">
          <div
            className="h-1 bg-border relative"
            aria-hidden
          >
            <div
              className="absolute left-0 top-0 h-1 bg-brandGreen"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center gap-3 p-2">
            <Link
              href={`/story/${story.id}/playlist`}
              className="flex items-center gap-3 flex-1 min-w-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.cover}
                alt={story.title}
                className="w-10 h-10 rounded-md object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[13px] font-medium truncate">{chapter.title}</div>
                <div className="text-[11px] text-muted truncate">
                  {formatTime(currentTime)} / {chapter.duration}
                </div>
              </div>
            </Link>
            <button
              aria-label={isPlaying ? "Tạm dừng" : "Phát"}
              onClick={toggle}
              className="w-10 h-10 rounded-full bg-brandGreen text-black flex items-center justify-center shrink-0"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
            </button>
            <Link
              href={`/story/${story.id}/playlist`}
              className="w-8 h-8 flex items-center justify-center text-muted hover:text-fg"
              aria-label="Mở trình phát"
            >
              <ChevronDown size={18} className="rotate-180" />
            </Link>
            <button
              onClick={stop}
              className="w-8 h-8 flex items-center justify-center text-muted hover:text-fg"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
