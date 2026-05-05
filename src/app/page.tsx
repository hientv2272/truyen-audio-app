"use client";
import HomeBanner from "@/components/HomeBanner";
import CategoryGrid from "@/components/CategoryGrid";
import SectionHeader from "@/components/SectionHeader";
import { StoryPosterCard, StoryCompactCard } from "@/components/StoryCard";
import { useData } from "@/components/DataProvider";

export default function HomePage() {
  const { stories, featured, popular, newlyUpdated, topVip, topFree } = useData();
  const pop = popular();
  const vip = topVip().slice(0, 6);
  const free = topFree().slice(0, 6);
  const home = featured();
  if (!home) return null;
  return (
    <div className="pt-3 pb-3 flex flex-col gap-6">
      <HomeBanner story={home} />
      <CategoryGrid />

      <section>
        <SectionHeader title="Truyện mới cập nhật" seeAllHref="/explore" />
        <div className="flex gap-3 px-3 overflow-x-auto no-scrollbar pb-1">
          {newlyUpdated().slice(0, 8).map((s) => (
            <StoryPosterCard key={s.id} story={s} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Truyện vip" seeAllHref="/explore?tab=vip" />
        <div className="flex gap-3 px-3 overflow-x-auto no-scrollbar pb-1">
          {vip.map((s) => (
            <StoryPosterCard key={s.id} story={s} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Truyện miễn phí" seeAllHref="/explore?tab=free" />
        <div className="flex gap-3 px-3 overflow-x-auto no-scrollbar pb-1">
          {free.map((s) => (
            <StoryPosterCard key={s.id} story={s} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Truyện nghe nhiều" seeAllHref="/explore?tab=week" />
        <div className="px-3 flex flex-col gap-3">
          {pop.slice(0, 5).map((s) => (
            <StoryCompactCard key={s.id} story={s} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Tiên hiệp cổ điển" seeAllHref="/explore" />
        <div className="flex gap-3 px-3 overflow-x-auto no-scrollbar pb-1">
          {stories
            .filter((s) => s.genres.some((g) => g.includes("Tiên Hiệp")))
            .slice(0, 8)
            .map((s) => (
              <StoryPosterCard key={s.id} story={s} />
            ))}
        </div>
      </section>
    </div>
  );
}
