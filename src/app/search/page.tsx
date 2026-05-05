"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/components/DataProvider";
import { StoryRowItem } from "@/components/StoryCard";

const stateOptions = ["Tất cả", "Miễn phí", "VIP"] as const;
const statusOptions = ["Tất cả", "Hoàn thành", "Đang cập nhật"] as const;
const typeOptions = ["Tất cả", "Tiên Hiệp", "Huyền Huyễn", "Đô Thị", "Kinh Dị", "Hệ Thống"] as const;

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [state, setState] = useState<(typeof stateOptions)[number]>("Tất cả");
  const [status, setStatus] = useState<(typeof statusOptions)[number]>("Tất cả");
  const [type, setType] = useState<(typeof typeOptions)[number]>("Tất cả");
  const [filtered, setFiltered] = useState(false);
  const { stories } = useData();

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return stories.filter((s) => {
      if (needle && !(s.title + " " + s.author).toLowerCase().includes(needle))
        return false;
      if (state !== "Tất cả" && s.state !== state) return false;
      if (status !== "Tất cả" && s.status !== status) return false;
      if (type !== "Tất cả" && !s.genres.some((g) => g.includes(type))) return false;
      return true;
    });
  }, [q, state, status, type, stories]);

  const show = filtered || q.trim().length > 0;

  return (
    <div className="pt-4 pb-4">
      <h1 className="px-4 text-xl font-bold mb-3">Tìm kiếm</h1>

      <div className="px-3">
        <div className="flex items-center gap-2 px-3 bg-panel border border-border rounded-xl">
          <Search size={16} className="text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm kiếm..."
            className="flex-1 bg-transparent outline-none py-3 text-[14px]"
          />
        </div>
      </div>

      <div className="px-3 mt-3 grid grid-cols-3 gap-2">
        <Select label="Tình trạng" value={state} onChange={setState} options={stateOptions} />
        <Select label="Trạng thái" value={status} onChange={setStatus} options={statusOptions} />
        <Select label="Loại" value={type} onChange={setType} options={typeOptions} />
      </div>

      <div className="px-3 mt-3">
        <button
          onClick={() => setFiltered(true)}
          className="w-full py-3 rounded-xl bg-brandBlue text-white font-semibold"
        >
          Tìm theo bộ lọc
        </button>
      </div>

      <div className="mt-4">
        {show ? (
          results.length === 0 ? (
            <div className="text-center text-muted text-[13px] py-6">
              Không có kết quả
            </div>
          ) : (
            <ul className="flex flex-col">
              {results.map((s) => (
                <li key={s.id} className="border-b border-border/60">
                  <StoryRowItem story={s} />
                </li>
              ))}
            </ul>
          )
        ) : (
          <div className="text-center text-muted text-[13px] py-6">
            Nhập từ khóa hoặc chọn bộ lọc để bắt đầu tìm.
          </div>
        )}
      </div>
    </div>
  );
}

function Select<T extends readonly string[]>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T[number];
  onChange: (v: T[number]) => void;
  options: T;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] text-muted">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T[number])}
          className="w-full appearance-none bg-panel border border-border rounded-lg px-3 py-2.5 pr-7 text-[13px] outline-none"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-panel">
              {o}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted text-xs">
          ▾
        </span>
      </div>
    </label>
  );
}
