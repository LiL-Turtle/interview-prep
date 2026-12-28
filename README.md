# Bộ câu hỏi phỏng vấn Full-stack

Ứng dụng React ôn phỏng vấn full-stack (mức 1+ năm), tách ra từ bản HTML một file
`interview-prep.html`. Mỗi câu hỏi là một flashcard: bấm để lật đáp án gợi ý, tick
**Thuộc** để lưu tiến độ (trong `localStorage`), lọc theo chủ đề / độ khó, và tìm kiếm.

## Nội dung

155 câu trải 14 chủ đề bám sát CV: **Java Core, OOP & Thiết kế, Spring Boot,
Spring Security & JWT, JPA/Hibernate/MyBatis, SQL, REST, React, TypeScript,
Frontend Ecosystem, Hệ thống & Kiến trúc, Git, Docker, Hành vi & Dự án.** Nhiều
câu kèm ví dụ code (tô màu cú pháp bằng highlight.js, có nút Chép).

## Chạy

```bash
npm install
npm run dev      # mở http://localhost:5173
npm run build    # build production vào dist/
npm run preview  # xem thử bản build
```

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **highlight.js** cho tô màu code
- Google Fonts: **Inter** (chữ) + **JetBrains Mono** (code)

## Cấu trúc

```
src/
  data/questions.ts        # CATS + DATA (ngân hàng câu hỏi) + bản đồ ngôn ngữ code
  lib/                     # highlight, parse answer, localStorage helpers
  hooks/                   # useLearned (tiến độ), useTheme (sáng/tối)
  components/
    ui/                    # CodeBlock, Chip, DifficultyBadge, ProgressBar, ThemeToggle
    content/               # QuestionCard, Answer, CategorySection
    layout/                # Masthead, Toolbar
  App.tsx                  # lọc / tìm kiếm / ghép mọi thứ lại
```

Import đi qua barrel `index.ts` mỗi folder; alias `@/` → `src/`.

## Thêm / sửa câu hỏi

Sửa trong `src/data/questions.ts`. Mỗi câu là `{ d, q, a }` — `d` là độ khó
(`basic` | `mid` | `adv`), `q`/`a` cho phép HTML. Ví dụ code bọc trong
`<pre><code>…</code></pre>` (escape `<` `>` `&`), sẽ tự thành "code card" có nút Chép.
