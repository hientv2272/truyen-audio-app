"use client";
import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HomeBanner from "@/components/HomeBanner";
import { StoryRowItem } from "@/components/StoryCard";
import { useData } from "@/components/DataProvider";

const tabs = [
  { id: "week", label: "Top tuần" },
  { id: "free", label: "Top miễn phí" },
  { id: "favorite", label: "Top yêu thích" },
  { id: "vip", label: "Top vip" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function ExploreInner() {
  const sp = useSearchParams();
  const initial = (sp?.get("tab") as TabId) || "week";
  const cat = sp?.get("cat") ?? null;
  const [tab, setTab] = useState<TabId>(initial);
  const { stories, popular, topFree, topVip, featured } = useData();

  const list = useMemo(() => {
    let base =
      tab === "week"
        ? popular()
        : tab === "free"
        ? topFree()
        : tab === "vip"
        ? topVip()
        : [...stories].sort((a, b) => a.title.localeCompare(b.title));
    if (cat) {
      base = base.filter((s) =>
        s.genres.some(
          (g) => g.toLowerCase().replaceAll(" ", "-") === cat.toLowerCase(),
        ),
      );
      if (base.length === 0) base = stories;
    }
    return base;
  }, [tab, cat, stories, popular, topFree, topVip]);

  const home = featured();
  return (
    <div>
      {home && (
        <div className="pt-3 pb-2">
          <HomeBanner story={home} />
        </div>
      )}

      <div className="sticky top-0 z-10 bg-bg/95 backdrop-blur border-b border-border">
        <div className="flex items-center px-3 gap-5 overflow-x-auto no-scrollbar h-11">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={
                  "relative text-[14px] whitespace-nowrap py-2 transition-colors " +
                  (active ? "text-fg font-semibold" : "text-muted")
                }
              >
                {t.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-brandBlue rounded" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="flex flex-col">
        {list.map((s) => (
          <li key={s.id} className="border-b border-border/60">
            <StoryRowItem story={s} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-4 text-muted">Đang tải…</div>}>
      <ExploreInner />
    </Suspense>
  );
}
