"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Category, Story } from "@/lib/types";
import { loadStories } from "@/lib/api";

type Ctx = {
  stories: Story[];
  categories: Category[];
  ready: boolean;
  refresh: () => Promise<void>;
  getStoryById: (id: string) => Story | undefined;
  // Pre-derived feeds, mirroring the helpers from src/lib/data.ts.
  featured: () => Story | undefined;
  popular: () => Story[];
  newlyUpdated: () => Story[];
  topVip: () => Story[];
  topFree: () => Story[];
};

const DataContext = createContext<Ctx | null>(null);

export function useData(): Ctx {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside <DataProvider>");
  return ctx;
}

export default function DataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [stories, setStories] = useState<Story[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [ready, setReady] = useState(false);

  async function refresh() {
    const data = await loadStories();
    setStories(data.stories);
    setCategories(data.categories);
    setReady(true);
  }

  useEffect(() => {
    refresh();
  }, []);

  const ctx: Ctx = {
    stories,
    categories,
    ready,
    refresh,
    getStoryById: (id) => stories.find((s) => s.id === id),
    featured: () =>
      stories.find((s) => s.tags.includes("VIP") && s.tags.includes("HOT")) ??
      stories[0],
    popular: () => [...stories].sort((a, b) => b.listens - a.listens),
    newlyUpdated: () =>
      [...stories]
        .filter((s) => s.status === "Đang cập nhật")
        .sort((a, b) => b.listens - a.listens),
    topVip: () =>
      [...stories]
        .filter((s) => s.state === "VIP")
        .sort((a, b) => b.listens - a.listens),
    topFree: () =>
      [...stories]
        .filter((s) => s.state === "Miễn phí")
        .sort((a, b) => b.listens - a.listens),
  };

  return <DataContext.Provider value={ctx}>{children}</DataContext.Provider>;
}
