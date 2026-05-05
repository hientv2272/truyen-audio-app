# Nghe Truyện — Audio Novel

Ứng dụng nghe truyện mobile-first lấy cảm hứng từ các app nghe truyện tiếng Việt
(tiên hiệp, huyền huyễn, đô thị, ngôn tình, linh dị...). Dark theme, 5-tab
navigation, trình phát audio, hệ thống danh mục, bộ lọc tìm kiếm.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** cho dark theme mobile-first
- **Zustand** (+ `persist`) cho state của trình phát, thư viện yêu thích, tài khoản
- **lucide-react** cho icon
- HTML5 `<audio>` để phát chương với hỗ trợ tốc độ & seek
- Static export (`next export`) nên deploy được lên bất kỳ CDN nào

## Tính năng

- Trang chủ: banner VIP, grid danh mục, truyện mới cập nhật, truyện VIP,
  truyện miễn phí, truyện nghe nhiều
- Khám phá: 4 tab (Top tuần / Miễn phí / Yêu thích / VIP), list truyện full-width
- Thư viện: danh sách phát đang nghe + mục yêu thích (lưu ở localStorage)
- Tìm kiếm: ô search + 3 bộ lọc (Tình trạng, Trạng thái, Loại)
- Tài khoản: đăng nhập, đăng ký, đăng nhập ẩn danh
- Chi tiết truyện: cover, metadata, nút "Nghe Truyện", giới thiệu, truyện gợi ý
- Trình phát: playlist chương, seek, tốc độ 0.75x–2x, next/prev, yêu thích,
  mini player cố định ở cuối màn hình

## Chạy local

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # sinh thư mục out/ phục vụ static hosting
```

## Thay mock data

Dữ liệu truyện nằm trong `src/lib/data.ts`. Mỗi truyện sinh ra một list chương
giả lập bằng `makeChapters`. Các cover dùng `picsum.photos` cho nhanh — thay
`cover()` bằng URL thật khi bạn có tài nguyên.

Audio mẫu dùng chung `DEMO_AUDIO` (một bản mp3 free của Google CodeSkulptor)
để demo trình phát. Thay URL thật vào `chapter.audioUrl` khi tích hợp backend.
