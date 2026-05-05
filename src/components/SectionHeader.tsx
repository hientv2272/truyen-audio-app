import Link from "next/link";

export default function SectionHeader({
  title,
  seeAllHref,
}: {
  title: string;
  seeAllHref?: string;
}) {
  return (
    <div className="flex items-end justify-between mb-2 px-3">
      <h2 className="text-[16px] font-bold">{title}</h2>
      {seeAllHref && (
        <Link href={seeAllHref} className="text-[12px] text-brandBlue">
          Xem tất cả
        </Link>
      )}
    </div>
  );
}
