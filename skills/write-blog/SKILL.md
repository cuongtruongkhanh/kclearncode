---
name: write-blog
description: Viết và cập nhật bài blog tiếng Việt trong repository kcblog, theo định dạng Astro Markdown và mẫu mục lục có các phần đóng mở.
---

# Viết bài trên kcblog

Lưu bài trong `src/content/posts/YYYY-MM-slug.md`, giữ giọng văn và yêu cầu nội dung của người dùng. Đọc `src/content.config.ts` và một bài gần đây trước khi tạo bài; dùng ngày theo múi giờ người dùng. Với bài kỹ thuật, phân biệt rõ code minh họa và code đã chạy kiểm chứng.

## Mục lục và đóng/mở là mặc định

Mọi bài mới phải có mục lục sau phần giới thiệu và các phần nội dung đóng/mở, trừ khi người dùng yêu cầu khác. Khi sửa một phần nhỏ của bài cũ, không tự tái cấu trúc toàn bài ngoài phạm vi yêu cầu.

Tham khảo cấu trúc đầy đủ trong `src/content/posts/2026-12-chay-parallel-selenium-java-testng-playwright-typescript.md`. Dùng component có sẵn `src/components/ReadingGuide.astro`, không chép JavaScript/CSS vào từng bài.

Mẫu markup bắt buộc:

```html
<section class="reading-guide" aria-label="Hướng dẫn đọc bài viết">
<nav class="reading-toc" aria-labelledby="muc-luc">
<h2 id="muc-luc">Mục lục</h2>

1. [Tên phần thứ nhất](#ten-phan)

</nav>

Nhấn mũi tên cạnh tiêu đề để đóng hoặc mở từng phần. Chọn một mục trong mục lục để đi thẳng đến nội dung cần đọc.

<p data-section-controls hidden>
<button type="button" data-expand-all>Mở tất cả</button>
<button type="button" data-collapse-all>Thu gọn tất cả</button>
</p>

<details data-section id="ten-phan" open>
<summary><h2>1. Tên phần thứ nhất</h2></summary>

Nội dung Markdown, các tiêu đề con, bảng và code fence nằm ở đây.

</details>
</section>
```

- Mỗi phần chính có một `details[data-section]`, mặc định `open`, với ID duy nhất, không dấu, dạng kebab-case.
- Mục lục liệt kê đủ các phần chính, theo đúng thứ tự và liên kết chính xác tới ID của `details`.
- Giữ các tiêu đề con trong phần tương ứng; không bọc mỗi đoạn văn hoặc mỗi code block thành một phần riêng.
- Giữ dòng trống giữa HTML wrapper và Markdown để bảng, danh sách, code được render đúng. Đóng đủ thẻ `details`, `nav`, `section`.
- Hai nút dùng đúng data attribute của component; `hidden` giúp chúng không xuất hiện khi JavaScript chưa hoạt động. Nội dung vẫn đọc được khi không có JavaScript.

## Hoàn thiện và xác minh

- Lưu nội dung tiếng Việt bằng UTF-8. Tránh truyền mã nguồn chứa tiếng Việt qua pipe PowerShell sang chương trình ngoài khi chưa đảm bảo encoding; ưu tiên công cụ patch hoặc đọc/ghi file UTF-8 trực tiếp. Đối chiếu nhãn mục lục, hướng dẫn và nút trong HTML local với bài mẫu; dấu `?` thay chữ có dấu cũng là lỗi encoding, ngay cả khi không có ký tự replacement `�`.
- Khai báo title, description, pubDate, categories, tags, heroImage, heroImageAlt và draft theo schema. Build thumbnail hiện yêu cầu ảnh hero cho mỗi bài.
- Chạy `npm run build` rồi `npm run verify`. Kiểm tra mục lục trong HTML đã render: đủ liên kết, ID không trùng, mỗi mục trỏ đúng phần, code block không bị mất do wrapper HTML.
- Với thay đổi markup tương tác, kiểm tra đóng/mở từng phần, hai nút tổng và việc chọn mục lục mở phần đang đóng. Ưu tiên dùng component hiện có; không sửa component nếu bài mới chỉ cần markup chuẩn.
- Nêu rõ mức kiểm chứng của code mẫu. Không tự commit, push hoặc deploy chỉ vì người dùng yêu cầu viết bài.
