"use client";
import Link from "next/link";
import { Headphones } from "lucide-react";
import { Story } from "@/lib/types";
import { TagRow } from "./TagBadges";
import { formatListens } from "@/lib/format";

export function StoryPosterCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/story/${story.id}`}
      className="block w-[120px] shrink-0 group"
    >
      <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-panel2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-1.5">
          <div className="flex items-center justify-between gap-1">
            <TagRow tags={story.tags.slice(0, 2)} />
            <span className="text-[10px] text-white/90 font-medium tabular-nums">
              {story.durationLabel}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-1.5 text-[12px] font-medium leading-snug line-clamp-2">
        {story.title}
      </div>
      <div className="text-[11px] text-muted line-clamp-1">
        {story.genres.slice(0, 2).join(", ")}
      </div>
    </Link>
  );
}

export function StoryRowItem({ story }: { story: Story }) {
  return (
    <Link
      href={`/story/${story.id}`}
      className="flex gap-3 p-2 rounded-xl hover:bg-panel transition"
    >
      <div className="w-[92px] h-[120px] rounded-lg overflow-hidden bg-panel2 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="min-w-0 flex flex-col justify-between py-1 flex-1">
        <div>
          <h3 className="text-[14px] font-semibold leading-snug line-clamp-2">
            {story.title}
          </h3>
          <p className="text-[12px] text-muted mt-0.5 line-clamp-1">
            <span className="text-muted/80">Tác giả:</span> {story.author}
          </p>
          <p className="text-[12px] text-muted mt-0.5 line-clamp-1">
            <span className="text-muted/80">Thể loại:</span>{" "}
            {story.genres.slice(0, 3).join(", ")}
          </p>
          <p className="text-[12px] text-muted mt-0.5 tabular-nums">
            <span className="text-muted/80">Thời lượng:</span> {story.durationLabel}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <TagRow tags={story.tags} />
          <span className="flex items-center gap-1 text-[12px] text-muted tabular-nums">
            <Headphones size={14} /> {formatListens(story.listens)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function StoryCompactCard({ story }: { story: Story }) {
  return (
    <Link href={`/story/${story.id}`} className="flex gap-3 items-start">
      <div className="w-[60px] h-[80px] rounded-lg overflow-hidden bg-panel2 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="min-w-0 pr-2 pt-0.5 flex-1 border-b border-border pb-2">
        <h3 className="text-[14px] font-semibold line-clamp-1">{story.title}</h3>
        <p className="text-[11px] text-muted mt-0.5">{story.status}</p>
        <p className="text-[11px] text-muted mt-0.5 tabular-nums">
          {story.durationLabel}
        </p>
        <p className="text-[11px] text-muted mt-0.5 line-clamp-1">
          {story.genres.slice(0, 3).join(", ")}
        </p>
      </div>
    </Link>
  );
}
