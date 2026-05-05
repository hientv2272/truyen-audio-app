import { Tag } from "@/lib/types";

const classes: Record<Tag, string> = {
  HOT: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  FULL: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  VIP: "bg-violet-500/20 text-violet-300 border-violet-500/30",
};

export function TagPill({ tag }: { tag: Tag }) {
  return (
    <span
      className={`text-[10px] font-semibold px-1.5 py-[1px] rounded border ${classes[tag]}`}
    >
      {tag}
    </span>
  );
}

export function TagRow({ tags }: { tags: Tag[] }) {
  return (
    <div className="flex gap-1 flex-wrap">
      {tags.map((t) => (
        <TagPill key={t} tag={t} />
      ))}
    </div>
  );
}
