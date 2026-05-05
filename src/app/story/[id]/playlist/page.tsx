"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Crown,
  Download,
  Heart,
  ListMusic,
  MessageSquare,
  Pause,
  Play,
  RotateCw,
  SkipBack,
  SkipForward,
  Timer,
  Trash2,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import { useData } from "@/components/DataProvider";
import { useLibrary, usePlayer } from "@/lib/store";
import { formatTime } from "@/lib/format";

const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

export default function PlaylistPage() {
  const params = useParams<{ id: string }>();
  const { getStoryById } = useData();
  const story = getStoryById(params?.id ?? "");
  const playerStoryId = usePlayer((s) => s.storyId);
  const playerChapterId = usePlayer((s) => s.chapterId);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const setChapter = usePlayer((s) => s.setChapter);
  const toggle = usePlayer((s) => s.toggle);
  const next = usePlayer((s) => s.next);
  const prev = usePlayer((s) => s.prev);
  const currentTime = usePlayer((s) => s.currentTime);
  const duration = usePlayer((s) => s.duration);
  const seekTo = usePlayer((s) => s.seekTo);
  const speed = usePlayer((s) => s.speed);
  const setSpeed = usePlayer((s) => s.setSpeed);
  const setPlaylist = useLibrary((s) => s.setPlaylist);
  const isFavorite = useLibrary((s) => s.isFavorite);
  const toggleFavorite = useLibrary((s) => s.toggleFavorite);

  const [showSpeed, setShowSpeed] = useState(false);
  const [timerMin, setTimerMin] = useState<number | null>(null);

  if (!story) {
    return (
      <div>
        <TopBar title="Danh sách phát" />
        <p className="p-6 text-center text-muted">Không tìm thấy truyện.</p>
      </div>
    );
  }

  const activeChapter =
    playerStoryId === story.id
      ? story.chapters.find((c) => c.id === playerChapterId)
      : undefined;

  return (
    <div className="min-h-dvh flex flex-col">
      <TopBar title="Danh sách phát" showInfo />

      <div className="p-3 flex gap-3 items-center">
        <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-border bg-panel py-2.5 text-[13px] text-fg">
          <Trash2 size={16} /> Xoá tất cả tải
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-border bg-panel py-2.5 text-[13px] text-fg">
          <RotateCw size={16} /> Làm mới
        </button>
      </div>

      <ul className="flex-1 overflow-y-auto pb-[200px]">
        {story.chapters.map((c) => {
          const active = c.id === playerChapterId && playerStoryId === story.id;
          return (
            <li key={c.id}>
              <button
                onClick={() => {
                  setChapter(story, c);
                  setPlaylist(story.id);
                }}
                className={
                  "w-full flex items-center gap-3 px-3 py-2.5 border-b border-border/60 " +
                  (active ? "bg-rose-900/20" : "hover:bg-panel")
                }
              >
                <div className="relative shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={story.cover}
                    alt=""
                    className="w-10 h-10 rounded-md object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-white text-[11px] font-semibold rounded-md">
                    {c.index}
                  </span>
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div
                    className={
                      "text-[13px] truncate " +
                      (active ? "text-rose-300 font-semibold" : "text-fg")
                    }
                  >
                    {c.title}
                  </div>
                  <div className="text-[11px] text-muted flex items-center gap-1 mt-0.5">
                    <span className="w-3 h-3 inline-block rounded-full border border-muted" />
                    <span className="tabular-nums">{c.duration}</span>
                  </div>
                </div>
                {c.vip ? (
                  <Crown size={18} className="text-brandGold shrink-0" />
                ) : (
                  <Download size={18} className="text-muted shrink-0" />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Dock player */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex justify-center pointer-events-none">
        <div className="w-full max-w-app pointer-events-auto bg-panel/98 backdrop-blur border-t border-border">
          {activeChapter && (
            <>
              <div className="px-3 pt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={story.cover}
                  alt={story.title}
                  className="w-10 h-10 rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">
                    {activeChapter.title}
                  </div>
                </div>
              </div>
              <div className="px-3 flex items-center gap-2 mt-2">
                <span className="text-[11px] text-muted tabular-nums w-10">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  className="ts-range flex-1"
                  min={0}
                  max={Math.max(duration, 0.1)}
                  value={currentTime}
                  onChange={(e) => seekTo(Number(e.target.value))}
                />
                <span className="text-[11px] text-muted tabular-nums w-14 text-right">
                  {activeChapter.duration}
                </span>
              </div>
              <div className="px-3 mt-2 flex items-center justify-between">
                <button
                  aria-label="Lùi"
                  onClick={() => prev(story)}
                  className="w-10 h-10 flex items-center justify-center text-fg/80 hover:text-fg"
                >
                  <SkipBack size={22} />
                </button>
                <button
                  onClick={toggle}
                  className="w-14 h-14 rounded-full bg-brandGreen text-black flex items-center justify-center"
                >
                  {isPlaying ? <Pause size={26} /> : <Play size={26} className="translate-x-0.5" />}
                </button>
                <button
                  aria-label="Tiến"
                  onClick={() => next(story)}
                  className="w-10 h-10 flex items-center justify-center text-fg/80 hover:text-fg"
                >
                  <SkipForward size={22} />
                </button>
              </div>
              <div className="px-3 mt-2 mb-2 grid grid-cols-5 text-[11px] text-muted">
                <button
                  onClick={() => toggleFavorite(story.id)}
                  className={
                    "flex flex-col items-center gap-0.5 py-1 " +
                    (isFavorite(story.id) ? "text-rose-400" : "")
                  }
                >
                  <Heart
                    size={18}
                    fill={isFavorite(story.id) ? "currentColor" : "none"}
                  />
                  <span>Yêu thích</span>
                </button>
                <button
                  onClick={() => setTimerMin(timerMin ? null : 30)}
                  className={
                    "flex flex-col items-center gap-0.5 py-1 " +
                    (timerMin ? "text-brandBlue" : "")
                  }
                >
                  <Timer size={18} />
                  <span>{timerMin ? `${timerMin}p` : "Hẹn giờ"}</span>
                </button>
                <button
                  onClick={() => setShowSpeed((v) => !v)}
                  className="flex flex-col items-center gap-0.5 py-1"
                >
                  <span className="text-[13px] leading-none">{speed.toFixed(2)}x</span>
                  <span>Tốc độ</span>
                </button>
                <div className="flex flex-col items-center gap-0.5 py-1">
                  <ListMusic size={18} className="text-brand" />
                  <span className="text-brand">DS phát</span>
                </div>
                <button className="flex flex-col items-center gap-0.5 py-1">
                  <MessageSquare size={18} />
                  <span>Bình luận</span>
                </button>
              </div>
              {showSpeed && (
                <div className="px-3 pb-3 flex flex-wrap gap-2">
                  {SPEEDS.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSpeed(s);
                        setShowSpeed(false);
                      }}
                      className={
                        "px-3 py-1 rounded-full border text-[12px] " +
                        (speed === s
                          ? "bg-brandBlue text-white border-brandBlue"
                          : "bg-panel2 border-border text-fg")
                      }
                    >
                      {s.toFixed(2)}x
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
