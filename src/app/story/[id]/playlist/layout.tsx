import { stories } from "@/lib/data";

export function generateStaticParams() {
  return stories.map((s) => ({ id: s.id }));
}

export default function PlaylistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
