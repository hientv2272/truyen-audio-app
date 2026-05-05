// HTTP client for the Nghe Truyện backend.
// Set NEXT_PUBLIC_API_URL at build time to point to your deployed backend.
// Falls back to the public demo backend if unset.

import { Category, Chapter, Story, Tag } from "./types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://truyen-api-zjkaxcch.fly.dev";

const TOKEN_KEY = "truyen_user_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(t: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, t);
}
export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
}

async function http<T>(
  path: string,
  options: RequestInit & { json?: unknown } = {}
): Promise<T> {
  const headers = new Headers(options.headers);
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.json !== undefined) {
    headers.set("Content-Type", "application/json");
    options.body = JSON.stringify(options.json);
  }
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText} ${text}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

// Backend wire format ------------------------------------------------------

type ApiChapter = {
  id: number;
  story_id: number;
  index: number;
  title: string;
  duration: string;
  audio_url: string;
  is_vip: boolean;
};

type ApiStory = {
  id: number;
  slug: string;
  title: string;
  author: string;
  cover_url: string;
  description?: string;
  duration_label: string;
  listens: number;
  status: "Hoàn thành" | "Đang cập nhật";
  state: "Miễn phí" | "VIP";
  tags: Tag[];
  genres: string[];
  is_featured: boolean;
  chapters?: ApiChapter[];
};

type ApiCategory = { id: number; slug: string; name: string; sort_order: number };

function normalizeChapter(c: ApiChapter): Chapter {
  return {
    id: String(c.id),
    index: c.index,
    title: c.title,
    duration: c.duration,
    audioUrl: c.audio_url,
    vip: c.is_vip,
  };
}

function normalizeStory(s: ApiStory): Story {
  return {
    id: s.slug,
    title: s.title,
    author: s.author,
    cover: s.cover_url,
    genres: s.genres,
    description: s.description ?? "",
    durationLabel: s.duration_label,
    listens: s.listens,
    status: s.status,
    state: s.state,
    tags: s.tags,
    chapters: (s.chapters ?? []).map(normalizeChapter),
  };
}

function normalizeCategory(c: ApiCategory): Category {
  return { id: c.slug, name: c.name };
}

// Public API ---------------------------------------------------------------

export const api = {
  listStories: async (): Promise<Story[]> =>
    (await http<ApiStory[]>("/api/stories")).map(normalizeStory),
  listCategories: async (): Promise<Category[]> =>
    (await http<ApiCategory[]>("/api/categories")).map(normalizeCategory),
  getStory: async (idOrSlug: string): Promise<Story> =>
    normalizeStory(await http<ApiStory>(`/api/stories/${idOrSlug}`)),
  search: async (q: string): Promise<Story[]> =>
    (await http<ApiStory[]>(`/api/search?q=${encodeURIComponent(q)}`)).map(
      normalizeStory
    ),

  register: (data: {
    username: string;
    password: string;
    name?: string;
    email?: string;
    phone?: string;
  }) =>
    http<{ access_token: string; user: AuthUser }>("/api/auth/register", {
      method: "POST",
      json: data,
    }),
  login: (identifier: string, password: string) =>
    http<{ access_token: string; user: AuthUser }>("/api/auth/login", {
      method: "POST",
      json: { identifier, password },
    }),
  me: () => http<AuthUser>("/api/me"),

  listFavorites: async (): Promise<Story[]> =>
    (await http<ApiStory[]>("/api/me/favorites")).map(normalizeStory),
  addFavorite: (storyId: number | string) =>
    http<{ ok: boolean }>(`/api/me/favorites/${storyId}`, { method: "POST" }),
  removeFavorite: (storyId: number | string) =>
    http<{ ok: boolean }>(`/api/me/favorites/${storyId}`, { method: "DELETE" }),
};

export type AuthUser = {
  id: number;
  username: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  is_admin?: boolean;
};

// Hydrate the in-memory store on app boot. If the API is unreachable we fall
// back to the bundled mock data so the demo continues to work offline.
export async function loadStories(): Promise<{
  stories: Story[];
  categories: Category[];
}> {
  try {
    const [stories, categories] = await Promise.all([
      api.listStories(),
      api.listCategories(),
    ]);
    return { stories, categories };
  } catch (err) {
    console.warn("[truyen-app] API unreachable, falling back to mock data", err);
    const mock = await import("./data");
    return { stories: mock.stories, categories: mock.categories };
  }
}
