export type Tag = "HOT" | "FULL" | "VIP";

export type Category = {
  id: string;
  name: string;
};

export type Chapter = {
  id: string;
  index: number;
  title: string;
  duration: string; // hh:mm:ss
  audioUrl: string;
  vip?: boolean;
};

export type Story = {
  id: string;
  title: string;
  author: string;
  cover: string;
  genres: string[];
  description: string;
  durationLabel: string; // e.g. "175:12:59"
  listens: number; // e.g. 26200
  status: "Hoàn thành" | "Đang cập nhật";
  state: "Miễn phí" | "VIP";
  tags: Tag[];
  chapters: Chapter[];
};
