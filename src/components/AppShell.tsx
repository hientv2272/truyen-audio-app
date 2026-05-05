"use client";
import { usePathname } from "next/navigation";
import BottomNav from "./BottomNav";
import MiniPlayer from "./MiniPlayer";
import AudioEngine from "./AudioEngine";
import DataProvider, { useData } from "./DataProvider";

const hideChromePatterns: RegExp[] = [/^\/story\/[^/]+\/playlist$/];

function Inner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { ready } = useData();
  const hideChrome = hideChromePatterns.some((p) => p.test(pathname ?? ""));

  return (
    <div className="min-h-dvh w-full flex justify-center bg-bg">
      <div className="relative w-full max-w-app min-h-dvh flex flex-col border-x border-border/40">
        <main className="flex-1 pb-[160px]">
          {ready ? (
            children
          ) : (
            <div className="h-dvh flex items-center justify-center text-muted text-sm">
              Đang tải nội dung…
            </div>
          )}
        </main>
        <MiniPlayer />
        {!hideChrome && <BottomNav />}
        <AudioEngine />
      </div>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <DataProvider>
      <Inner>{children}</Inner>
    </DataProvider>
  );
}
