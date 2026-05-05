"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Heart, Headphones } from "lucide-react";
import { useState } from "react";
import TopBar from "@/components/TopBar";
// Client page; static params exported from separate file.
import { StoryPosterCard } from "@/components/StoryCard";
import { useData } from "@/components/DataProvider";
import { formatListens } from "@/lib/format";
import { useLibrary, usePlayer } from "@/lib/store";

export default function StoryDetailPage() {
  const params = useParams<{ id: string }>();
  const { stories, getStoryById } = useData();
  const story = getStoryById(params?.id ?? "");
  const isFavorite = useLibrary((s) => s.isFavorite);
  const toggleFavorite = useLibrary((s) => s.toggleFavorite);
  const setPlaylist = useLibrary((s) => s.setPlaylist);
  const play = usePlayer((s) => s.play);
  const [showMore, setShowMore] = useState(false);

  if (!story) {
    return (
      <div>
        <TopBar title="Chi tiết truyện" />
        <p className="p-6 text-center text-muted">Không tìm thấy truyện.</p>
      </div>
    );
  }

  const fav = isFavorite(story.id);
  const recs = stories.filter((s) => s.id !== story.id).slice(0, 6);

  return (
    <div>
      <TopBar title="Chi tiết truyện" />

      <div className="px-4 pt-4 flex gap-4">
        <div className="w-[120px] h-[160px] rounded-xl overflow-hidden bg-panel2 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={story.cover} alt={story.title} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex flex-col gap-1 text-[13px]">
          <h1 className="text-[17px] font-bold leading-snug">{story.title}</h1>
          <p className="text-muted">
            <span className="text-muted/70">Tác giả:</span> {story.author}
          </p>
          <p className="text-muted">
            <span className="text-muted/70">Thể loại:</span>{" "}
            {story.genres.join(", ")}
          </p>
          <p className="text-muted tabular-nums">
            <span className="text-muted/70">Thời lượng:</span> {story.durationLabel}
          </p>
          <p className="text-muted">
            <span className="text-muted/70">Tình trạng:</span> {story.status}
          </p>
          <p className="text-muted flex items-center gap-1">
            <span className="text-muted/70">Lượt nghe:</span>{" "}
            <Headphones size={14} /> {formatListens(story.listens)}
          </p>
        </div>
      </div>

      <div className="px-4 mt-4 flex gap-2">
        <button
          onClick={() => {
            play(story);
            setPlaylist(story.id);
          }}
          className="flex-1 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-500/90 text-white font-semibold"
        >
          Nghe Truyện
        </button>
        <Link
          href={`/story/${story.id}/playlist`}
          className="py-3 px-4 rounded-xl bg-panel border border-border text-fg font-semibold"
        >
          Chương
        </Link>
        <button
          aria-label="Yêu thích"
          onClick={() => toggleFavorite(story.id)}
          className={
            "py-3 px-3 rounded-xl border " +
            (fav
              ? "bg-rose-500/20 border-rose-500/40 text-rose-400"
              : "bg-panel border-border text-fg")
          }
        >
          <Heart size={18} fill={fav ? "currentColor" : "none"} />
        </button>
      </div>

      <section className="px-4 mt-5">
        <h2 className="text-[15px] font-bold mb-2">Giới thiệu</h2>
        <p className={"text-[13px] text-fg/85 leading-relaxed " + (showMore ? "" : "line-clamp-5")}>
          {story.description}
        </p>
        <button
          onClick={() => setShowMore((v) => !v)}
          className="text-[13px] text-brandBlue mt-1"
        >
          {showMore ? "Thu gọn" : "Xem thêm"}
        </button>
      </section>

      <section className="mt-6 pb-4">
        <h2 className="text-[15px] font-bold mb-2 px-4">Có thể bạn sẽ thích</h2>
        <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar">
          {recs.map((s) => (
            <StoryPosterCard key={s.id} story={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
