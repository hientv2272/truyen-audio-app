"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Story, Chapter } from "./types";

type PlayerState = {
  storyId: string | null;
  chapterId: string | null;
  isPlaying: boolean;
  speed: number;
  currentTime: number;
  duration: number;
  play: (story: Story, chapter?: Chapter) => void;
  pause: () => void;
  toggle: () => void;
  setChapter: (story: Story, chapter: Chapter) => void;
  next: (story: Story) => void;
  prev: (story: Story) => void;
  setSpeed: (s: number) => void;
  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  seekTo: (t: number) => void;
  seekToken: number;
  seekTarget: number;
  stop: () => void;
};

export const usePlayer = create<PlayerState>((set, get) => ({
  storyId: null,
  chapterId: null,
  isPlaying: false,
  speed: 1,
  currentTime: 0,
  duration: 0,
  play: (story, chapter) => {
    const ch = chapter ?? story.chapters[0];
    set({ storyId: story.id, chapterId: ch.id, isPlaying: true, currentTime: 0 });
  },
  pause: () => set({ isPlaying: false }),
  toggle: () => set({ isPlaying: !get().isPlaying }),
  setChapter: (story, chapter) =>
    set({
      storyId: story.id,
      chapterId: chapter.id,
      isPlaying: true,
      currentTime: 0,
    }),
  next: (story) => {
    const i = story.chapters.findIndex((c) => c.id === get().chapterId);
    const nxt = story.chapters[Math.min(story.chapters.length - 1, i + 1)];
    if (nxt) set({ chapterId: nxt.id, currentTime: 0, isPlaying: true });
  },
  prev: (story) => {
    const i = story.chapters.findIndex((c) => c.id === get().chapterId);
    const prv = story.chapters[Math.max(0, i - 1)];
    if (prv) set({ chapterId: prv.id, currentTime: 0, isPlaying: true });
  },
  setSpeed: (s) => set({ speed: s }),
  setCurrentTime: (t) => set({ currentTime: t }),
  setDuration: (d) => set({ duration: d }),
  seekToken: 0,
  seekTarget: 0,
  seekTo: (t) =>
    set({ seekTarget: t, seekToken: get().seekToken + 1, currentTime: t }),
  stop: () => set({ storyId: null, chapterId: null, isPlaying: false, currentTime: 0 }),
}));

type LibraryState = {
  favorites: string[]; // story ids
  playlist: string | null; // story id currently in "Danh sách phát"
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  setPlaylist: (id: string | null) => void;
  clearPlaylist: () => void;
};

export const useLibrary = create<LibraryState>()(
  persist(
    (set, get) => ({
      favorites: [],
      playlist: null,
      toggleFavorite: (id) =>
        set({
          favorites: get().favorites.includes(id)
            ? get().favorites.filter((x) => x !== id)
            : [...get().favorites, id],
        }),
      isFavorite: (id) => get().favorites.includes(id),
      setPlaylist: (id) => set({ playlist: id }),
      clearPlaylist: () => set({ playlist: null }),
    }),
    { name: "truyen-library" },
  ),
);

type AuthState = {
  user: { name: string; username: string; email?: string } | null;
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  loginAnonymous: () => void;
  register: (data: { name: string; username: string; email?: string; password: string }) =>
    | { ok: true }
    | { ok: false; error: string };
  logout: () => void;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (identifier, password) => {
        if (!identifier.trim() || !password.trim()) {
          return { ok: false, error: "Vui lòng nhập đầy đủ tài khoản và mật khẩu." };
        }
        set({
          user: {
            name: identifier,
            username: identifier,
          },
        });
        return { ok: true };
      },
      loginAnonymous: () => {
        const n = Math.floor(100000 + Math.random() * 900000);
        set({
          user: {
            name: `Khách ${n}`,
            username: `khach_${n}`,
          },
        });
      },
      register: ({ name, username, email, password }) => {
        if (!name.trim() || !username.trim() || !password.trim()) {
          return { ok: false, error: "Vui lòng điền biệt danh, tên đăng nhập và mật khẩu." };
        }
        if (password.length < 6) {
          return { ok: false, error: "Mật khẩu tối thiểu 6 ký tự." };
        }
        set({ user: { name, username, email } });
        return { ok: true };
      },
      logout: () => set({ user: null }),
    }),
    { name: "truyen-auth" },
  ),
);
