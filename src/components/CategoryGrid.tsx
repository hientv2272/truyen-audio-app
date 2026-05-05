"use client";
import Link from "next/link";
import { useData } from "./DataProvider";

export default function CategoryGrid() {
  const { categories } = useData();
  return (
    <div className="px-3">
      <h2 className="text-[16px] font-bold mb-2">Danh mục</h2>
      <div className="grid grid-cols-5 gap-2">
        {categories.slice(0, 15).map((c) => (
          <Link
            key={c.id}
            href={`/explore?cat=${c.id}`}
            className="text-center text-[11px] px-1 py-2 rounded-lg bg-panel hover:bg-panel2 border border-border/60 truncate"
          >
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
