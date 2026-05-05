"use client";
import Link from "next/link";
import { Crown } from "lucide-react";
import { Story } from "@/lib/types";

export default function HomeBanner({ story }: { story: Story }) {
  return (
    <div className="px-3">
      <Link
        href={`/story/${story.id}`}
        className="relative block rounded-2xl overflow-hidden aspect-[16/10] bg-panel2"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute top-2 right-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-brandGold text-black text-[11px] font-semibold px-2 py-1">
            <Crown size={12} /> Đăng ký VIP
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-3">
          <h3 className="text-white font-semibold text-[16px] line-clamp-1">
            {story.title}
          </h3>
          <p className="text-white/80 text-[12px] line-clamp-1">
            {story.genres.slice(0, 3).join(", ")}
          </p>
        </div>
      </Link>
    </div>
  );
}
