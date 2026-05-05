"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";

export default function TopBar({
  title,
  showBack = true,
  showInfo = false,
  onInfo,
  rightSlot,
}: {
  title: string;
  showBack?: boolean;
  showInfo?: boolean;
  onInfo?: () => void;
  rightSlot?: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-border/50">
      <div className="relative h-12 flex items-center justify-center px-3">
        {showBack && (
          <button
            aria-label="Quay lại"
            onClick={() => router.back()}
            className="absolute left-2 w-9 h-9 rounded-full hover:bg-panel flex items-center justify-center"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        {!showBack && (
          <Link
            href="/"
            aria-label="Trang chủ"
            className="absolute left-2 w-9 h-9 rounded-full hover:bg-panel flex items-center justify-center"
          >
            <ArrowLeft size={20} />
          </Link>
        )}
        <h1 className="text-[15px] font-semibold truncate max-w-[70%]">{title}</h1>
        <div className="absolute right-2 flex items-center gap-1">
          {rightSlot}
          {showInfo && (
            <button
              aria-label="Thông tin"
              onClick={onInfo}
              className="w-9 h-9 rounded-full hover:bg-panel flex items-center justify-center"
            >
              <Info size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
