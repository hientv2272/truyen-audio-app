"use client";
import Link from "next/link";
import { Heart, ListMusic } from "lucide-react";
import { useLibrary, usePlayer } from "@/lib/store";
import { useData } from "@/components/DataProvider";
import type { Story } from "@/lib/types";
import { StoryRowItem } from "@/components/StoryCard";

export default function LibraryPage() {
  const favorites = useLibrary((s) => s.favorites);
  const playlistStoryId = useLibrary((s) => s.playlist);
  const currentStoryId = usePlayer((s) => s.storyId);
  const activeStoryId = playlistStoryId ?? currentStoryId;
  const { getStoryById } = useData();
  const activeStory = activeStoryId ? getStoryById(activeStoryId) : null;

  const favStories = favorites
    .map((id) => getStoryById(id))
    .filter((s): s is Story => !!s);

  return (
    <div className="flex flex-col gap-5 pt-4">
      <h1 className="px-4 text-xl font-bold">Thư viện</h1>

      <section>
        <div className="px-4 flex items-center justify-between mb-2">
          <h2 className="text-[15px] font-semibold flex items-center gap-2">
            <ListMusic size={18} className="text-brand" /> Danh sách phát
          </h2>
          {activeStory && (
            <Link
              href={`/story/${activeStory.id}/playlist`}
              className="text-[12px] text-brandBlue"
            >
              Mở
            </Link>
          )}
        </div>
        {activeStory ? (
          <Link
            href={`/story/${activeStory.id}/playlist`}
            className="mx-3 flex gap-3 p-3 rounded-xl bg-panel hover:bg-panel2 border border-border/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeStory.cover}
              alt={activeStory.title}
              className="w-14 h-14 rounded-lg object-cover"
            />
            <div className="min-w-0">
              <div className="text-[14px] font-semibold truncate">
                {activeStory.title}
              </div>
              <div className="text-[12px] text-muted">
                {activeStory.chapters.length} chương • {activeStory.durationLabel}
              </div>
            </div>
          </Link>
        ) : (
          <div className="mx-3 p-4 rounded-xl border border-dashed border-border/60 text-muted text-[13px] text-center">
            Chưa có truyện nào trong danh sách phát. Hãy mở một truyện và bấm{" "}
            <span className="text-fg">Nghe Truyện</span>.
          </div>
        )}
      </section>

      <section>
        <div className="px-4 flex items-center justify-between mb-2">
          <h2 className="text-[15px] font-semibold flex items-center gap-2">
            <Heart size={18} className="text-rose-400" /> Yêu thích
          </h2>
          <span className="text-[12px] text-muted">{favStories.length}</span>
        </div>
        {favStories.length === 0 ? (
          <div className="mx-3 p-4 rounded-xl border border-dashed border-border/60 text-muted text-[13px] text-center">
            Chưa có truyện nào trong mục yêu thích.
          </div>
        ) : (
          <ul className="flex flex-col">
            {favStories.map((s) => (
              <li key={s.id} className="border-b border-border/60">
                <StoryRowItem story={s} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
