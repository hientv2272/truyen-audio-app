import { Category, Story } from "./types";

export const categories: Category[] = [
  { id: "do-thi", name: "Đô Thị" },
  { id: "tieu-thuyet", name: "Tiểu Thuyết" },
  { id: "hien-dai", name: "Hiện Đại" },
  { id: "hai-huoc", name: "Hài Hước" },
  { id: "dong-nhan", name: "Đồng Nhân" },
  { id: "xa-hoi", name: "Xã Hội" },
  { id: "truyen-ngan", name: "Truyện Ngắn" },
  { id: "truyen-ma", name: "Truyện Ma" },
  { id: "kien-thuc", name: "Kiến Thức" },
  { id: "nu-cuong", name: "Nữ Cường" },
  { id: "trinh-tham", name: "Trinh Thám" },
  { id: "kinh-di", name: "Kinh Dị" },
  { id: "podcasts", name: "Podcasts" },
  { id: "khoa-huyen", name: "Khoa Huyễn" },
  { id: "tien-hiep", name: "Tiên Hiệp" },
  { id: "huyen-huyen", name: "Huyền Huyễn" },
  { id: "di-gioi", name: "Dị Giới" },
  { id: "xuyen-khong", name: "Xuyên Không" },
  { id: "he-thong", name: "Hệ Thống" },
  { id: "co-dai", name: "Cổ Đại" },
];

// A public-domain / free audio sample used for every chapter in the demo
const DEMO_AUDIO =
  "https://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Kangaroo_MusiQue_-_The_Neverwritten_Role_Playing_Game.mp3";

function makeChapters(prefix: string, count: number, vipFromIndex = 6) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    index: i + 1,
    title: `${prefix} ${i + 1}`,
    duration: [5 + (i % 4), 47 + (i % 12), 18 + (i % 42)]
      .map((n) => String(n).padStart(2, "0"))
      .join(":"),
    audioUrl: DEMO_AUDIO,
    vip: i + 1 >= vipFromIndex,
  }));
}

// Picsum seeds so covers are deterministic across reloads
const cover = (seed: string) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/800`;

export const stories: Story[] = [
  {
    id: "bat-hu-pham-nhan",
    title: "Bất Hủ Phàm Nhân",
    author: "Tạ Là Lão Ngư",
    cover: cover("bat-hu-pham-nhan"),
    genres: ["Xuyên Không", "Tiên Hiệp", "Huyền Huyễn", "Dị Giới", "Dị Năng"],
    description:
      "Bất Hủ Phàm Nhân là một tiểu thuyết tiên hiệp cổ điển nổi tiếng của tác giả Tạ Là Lão Ngư, kết hợp giữa hai dòng \"phàm nhân lưu\" (nhân vật chính xuất thân tầm thường) và \"kỹ thuật lưu\" (dùng kiến thức khoa học để tu luyện), tạo nên một câu chuyện tu tiên hấp dẫn, chân thực và đầy tính logic. Nhân vật chính từng bước trưởng thành từ một phàm nhân yếu ớt thành bậc tu sĩ hùng mạnh.",
    durationLabel: "181:36:54",
    listens: 3900,
    status: "Hoàn thành",
    state: "Miễn phí",
    tags: ["HOT", "FULL"],
    chapters: makeChapters("Bất Hủ Phàm Nhân", 120, 6),
  },
  {
    id: "bat-dau-voi-tap-linh-can",
    title: "Bắt Đầu Với Tạp Linh Căn, Ta Tu Tiên",
    author: "Đang cập nhật",
    cover: cover("tap-linh-can"),
    genres: ["Tiên Hiệp", "Huyền Huyễn"],
    description:
      "Một tu sĩ xuất phát với tạp linh căn — thứ mà thế gian cho là phế vật — từng bước chứng minh thiên tài không ở linh căn mà ở tâm đạo. Câu chuyện đi sâu vào hệ thống tu luyện, đan đạo, phù lục và chiến đấu.",
    durationLabel: "175:12:59",
    listens: 26200,
    status: "Hoàn thành",
    state: "Miễn phí",
    tags: ["HOT", "FULL"],
    chapters: makeChapters("Tạp Linh Căn", 80),
  },
  {
    id: "toan-dan-chuyen-chuc",
    title: "Toàn Dân Chuyển Chức: Từ Linh Pháp Sư! Ta Chính Là Thiên Tài",
    author: "Mạc Thế, Dị Năng",
    cover: cover("toan-dan-chuyen-chuc"),
    genres: ["Huyền Huyễn", "Mạt Đồ Địch Trư"],
    description:
      "Khi toàn dân thức tỉnh chức nghiệp, nhân vật chính nhận được chức nghiệp ẩn tưởng chừng vô dụng — Linh Pháp Sư. Nhưng chính sự kết hợp giữa điều khiển linh hồn và phép thuật đã khiến cậu trở thành truyền kỳ.",
    durationLabel: "351:06:45",
    listens: 24700,
    status: "Hoàn thành",
    state: "Miễn phí",
    tags: ["HOT", "FULL"],
    chapters: makeChapters("Toàn Dân Chuyển Chức", 220, 10),
  },
  {
    id: "sat-than",
    title: "Sát Thần",
    author: "Nghịch Thương Thiên",
    cover: cover("sat-than"),
    genres: ["Tiên Hiệp", "Dị Giới", "Huyền Huyễn"],
    description:
      "Thiếu niên mang thù sâu như biển, từ nơi thôn dã bước lên đại lục, giết kẻ thù, đoạt bảo vật, chứng đạo Sát Thần. Tiết tấu nhanh, đánh đấm nhiều.",
    durationLabel: "279:20:50",
    listens: 19400,
    status: "Hoàn thành",
    state: "VIP",
    tags: ["VIP", "HOT", "FULL"],
    chapters: makeChapters("Sát Thần", 180, 5),
  },
  {
    id: "cai-nguyen-rua-nay",
    title: "Cái Nguyên Rùa Này Thật Quá Tuyệt Vời",
    author: "Tam Hành Đích Thư",
    cover: cover("cai-nguyen-rua"),
    genres: ["Hệ Thống", "Hài Hước", "Tiên Hiệp", "Dị Giới"],
    description:
      "Xuyên không mang theo hệ thống rùa — càng rùa rờ càng mạnh. Một hành trình vừa bi vừa hài, vừa nhẹ nhàng vừa hack não.",
    durationLabel: "117:24:59",
    listens: 17900,
    status: "Hoàn thành",
    state: "Miễn phí",
    tags: ["HOT", "FULL"],
    chapters: makeChapters("Cái Nguyên Rùa", 95),
  },
  {
    id: "linh-vu-thien-ha",
    title: "Linh Vũ Thiên Hạ",
    author: "Vũ Phong Kỳ Nhân",
    cover: cover("linh-vu-thien-ha"),
    genres: ["Huyền Huyễn", "Tiên Hiệp"],
    description:
      "Thiếu niên mang linh hồn dị thế, dùng võ chứng đạo, lấy vũ phá không, một tay khuấy đảo thiên hạ. Câu chuyện trải dài qua nhiều đại lục với hệ thống cảnh giới hoàn chỉnh.",
    durationLabel: "420:10:00",
    listens: 58000,
    status: "Đang cập nhật",
    state: "VIP",
    tags: ["VIP", "HOT"],
    chapters: makeChapters("Linh Vũ Thiên Hạ", 260, 8),
  },
  {
    id: "quan-com-ma-am",
    title: "Quán Cơm Ma Ám",
    author: "Khách Sạn Trà Thiên Sơn",
    cover: cover("quan-com-ma-am"),
    genres: ["Linh Dị", "Đô Thị", "Truyện Ma", "Kinh Dị"],
    description:
      "Một quán cơm nhỏ nằm cuối con hẻm, khách đến toàn là những vị không phải người. Mỗi món ăn là một câu chuyện, mỗi câu chuyện là một lời răn.",
    durationLabel: "31:26:22",
    listens: 1500,
    status: "Đang cập nhật",
    state: "Miễn phí",
    tags: ["HOT", "FULL"],
    chapters: makeChapters("Quán Cơm Ma Ám", 42),
  },
  {
    id: "thanh-cong-tu-tram-yeu",
    title: "Thành Công Tử Trầm Yêu",
    author: "Bùi Bất Liễu",
    cover: cover("thanh-cong-tu-tram-yeu"),
    genres: ["Tiên Hiệp", "Xuyên Không", "Hệ Thống"],
    description:
      "Công tử nhà giàu xuyên không thành kẻ ăn mày, mang theo hệ thống tu tiên. Tưởng rằng cuộc đời tăm tối, không ngờ lại là khởi đầu của một huyền thoại.",
    durationLabel: "112:35:08",
    listens: 887,
    status: "Đang cập nhật",
    state: "VIP",
    tags: ["VIP", "HOT", "FULL"],
    chapters: makeChapters("Thành Công Tử", 70, 4),
  },
  {
    id: "tu-la-thien-de",
    title: "Tu La Thiên Đế",
    author: "Thí Nghiệm Chuột Bạch",
    cover: cover("tu-la-thien-de"),
    genres: ["Tiên Hiệp", "Huyền Huyễn"],
    description:
      "Tu La chi đạo, huyết khí rửa trời. Thiếu niên mang nghịch cảnh, từng bước bước lên đỉnh phong của muôn vạn giới.",
    durationLabel: "489:57:57",
    listens: 17400,
    status: "Hoàn thành",
    state: "VIP",
    tags: ["VIP", "HOT", "FULL"],
    chapters: makeChapters("Tu La Thiên Đế", 310, 10),
  },
  {
    id: "he-thong-ho-nguoi",
    title: "Hệ Thống Hồ Người",
    author: "Lâm Tình",
    cover: cover("he-thong-ho-nguoi"),
    genres: ["Xuyên Việt", "Tiên Hiệp", "Hài Hước"],
    description:
      "Trên người xuyên qua, mở mắt đã thấy mình là hồ ly. Hệ thống nói: Muốn sống thì phải làm người. Vậy làm sao bây giờ?",
    durationLabel: "28:40:12",
    listens: 620,
    status: "Đang cập nhật",
    state: "Miễn phí",
    tags: ["HOT"],
    chapters: makeChapters("Hệ Thống Hồ Người", 40),
  },
  {
    id: "chien-than-bat-dac-di",
    title: "Chiến Thần Bất Đắc Dĩ",
    author: "Đô Thị, Hài Hước",
    cover: cover("chien-than-bat-dac-di"),
    genres: ["Đô Thị", "Hài Hước"],
    description:
      "Một chiến thần giấu nghề về thành phố dưỡng già, nhưng thế giới không cho anh ta yên. Câu chuyện đầy tình huống oái oăm, dở khóc dở cười.",
    durationLabel: "265:03:29",
    listens: 32000,
    status: "Đang cập nhật",
    state: "VIP",
    tags: ["VIP", "FULL"],
    chapters: makeChapters("Chiến Thần", 160, 6),
  },
  {
    id: "xuyen-vao-hong-hoang",
    title: "Xuyên Vào Hồng Hoang",
    author: "Hồng Hoang Đại Đạo",
    cover: cover("xuyen-vao-hong-hoang"),
    genres: ["Huyền Huyễn", "Dị Giới", "Hệ Thống", "Tiên Hiệp"],
    description:
      "Xuyên đến thời hồng hoang, tiên thánh đầy đất. Nhân vật chính khởi đầu từ một tiểu yêu, từng bước đi lên con đường đại đạo.",
    durationLabel: "185:34:59",
    listens: 41200,
    status: "Đang cập nhật",
    state: "VIP",
    tags: ["VIP", "HOT"],
    chapters: makeChapters("Xuyên Vào Hồng Hoang", 140),
  },
  {
    id: "ta-livestream-doan-menh",
    title: "Ta LiveStream Đoán Mệnh Chữa Bệnh",
    author: "Huyền Huyễn, Linh Dị",
    cover: cover("livestream-doan-menh"),
    genres: ["Huyền Huyễn", "Linh Dị", "Dị Năng"],
    description:
      "Một livestreamer vô tình thức tỉnh thiên nhãn, trên sóng đoán mệnh trị bệnh, dưới sóng hàng yêu diệt ma. Phong cách hài hước xen lẫn kinh dị nhẹ.",
    durationLabel: "76:33:14",
    listens: 8600,
    status: "Đang cập nhật",
    state: "Miễn phí",
    tags: ["HOT"],
    chapters: makeChapters("Livestream Đoán Mệnh", 55),
  },
  {
    id: "ta-co-he-thong-diem-danh",
    title: "Ta Có Hệ Thống Điểm Danh",
    author: "Xuyên Không, Hệ Thống",
    cover: cover("he-thong-diem-danh"),
    genres: ["Xuyên Không", "Hệ Thống", "Tiên Hiệp", "Cổ Đại", "Dị Giới"],
    description:
      "Mỗi ngày điểm danh nhận thưởng, lì đòn chăm chỉ thành thánh nhân. Khi mọi người còn đang khổ luyện thì ta đã vô địch thiên hạ.",
    durationLabel: "68:16:24",
    listens: 15000,
    status: "Đang cập nhật",
    state: "Miễn phí",
    tags: ["HOT"],
    chapters: makeChapters("Hệ Thống Điểm Danh", 45),
  },
  {
    id: "vi-hon-the-kiem-thanh",
    title: "Vị Hôn Thê Của Ta Là Kiếm Thánh",
    author: "Đao Kiếm Đại Sư",
    cover: cover("vi-hon-the"),
    genres: ["Tiên Hiệp", "Huyền Huyễn", "Ngôn Tình"],
    description:
      "Vị hôn thê được chỉ định từ nhỏ hóa ra là một kiếm thánh thượng cổ chuyển thế. Cuộc hôn nhân này có lẽ không hề đơn giản như tưởng.",
    durationLabel: "155:42:11",
    listens: 9800,
    status: "Đang cập nhật",
    state: "VIP",
    tags: ["VIP", "HOT"],
    chapters: makeChapters("Vị Hôn Thê", 88),
  },
  {
    id: "nguyen-lai-ta-la-vo-than",
    title: "Nguyên Lai Ta Là Tuyệt Thế Võ Thần",
    author: "Võ Đạo Chi Tử",
    cover: cover("vo-than"),
    genres: ["Huyền Huyễn", "Võ Đạo"],
    description:
      "Bị người đời coi là phế vật, ngờ đâu đan điền ẩn tàng một vị võ thần đã ngủ yên ngàn năm.",
    durationLabel: "198:21:33",
    listens: 22000,
    status: "Hoàn thành",
    state: "VIP",
    tags: ["VIP", "FULL"],
    chapters: makeChapters("Võ Thần", 130, 5),
  },
];

export function getStory(id: string) {
  return stories.find((s) => s.id === id);
}

export function featured() {
  return stories.find((s) => s.id === "linh-vu-thien-ha") ?? stories[0];
}

export function newlyUpdated() {
  return [...stories].sort((a, b) => b.listens - a.listens).slice(0, 8);
}

export function popular() {
  return [...stories]
    .sort((a, b) => b.listens - a.listens)
    .slice(0, 10);
}

export function topVip() {
  return stories.filter((s) => s.state === "VIP");
}

export function topFree() {
  return stories.filter((s) => s.state === "Miễn phí");
}

export function topWeek() {
  return [...stories].sort((a, b) => b.listens - a.listens);
}

export function topFavorite() {
  return [...stories].sort((a, b) => a.title.localeCompare(b.title));
}
