// UI chrome strings + English category titles. Question content lives in
// questions.ts (Vietnamese) and questions.en.ts (English, parallel by index).

export type Lang = 'vi' | 'en'

export interface UIStrings {
  eyebrow: string
  title: string
  ledeHtml: string
  statTotal: string
  statLearned: string
  statDone: string
  statTopics: string
  searchPlaceholder: string
  diffAll: string
  diffBasic: string
  diffMid: string
  diffAdv: string
  onlyUnlearned: string
  reset: string
  resetTitle: string
  diffFilterAria: string
  chipAll: string
  learned: string
  learnedTitle: string
  progLearned: string
  copy: string
  copied: string
  emptyBig: string
  emptySub: string
  footer1Html: string
  footer2Html: string
  themeTitle: string
  langTitle: string
}

export const STRINGS: Record<Lang, UIStrings> = {
  vi: {
    eyebrow: 'Ôn phỏng vấn · 1+ năm kinh nghiệm',
    title: 'Bộ câu hỏi phỏng vấn Full-stack',
    ledeHtml:
      'Bám sát CV của bạn — <b>Java 21 / Spring Boot / Spring Security (JWT) / JPA / MyBatis / SQL</b> ở backend và <b>React / TypeScript / Next.js / TanStack Query / Zustand</b> ở frontend, cùng Git, Docker, kiến trúc multi-tenant và câu hỏi hành vi. Bấm từng thẻ để lật đáp án gợi ý, tick <b>Thuộc</b> khi đã nắm. Tiến độ lưu trong trình duyệt của bạn.',
    statTotal: 'Tổng câu',
    statLearned: 'Đã thuộc',
    statDone: 'Hoàn thành',
    statTopics: 'Chủ đề',
    searchPlaceholder: 'Tìm câu hỏi… (vd: JWT, N+1, useEffect, rebase)',
    diffAll: 'Mọi độ khó',
    diffBasic: 'Cơ bản',
    diffMid: 'Trung bình',
    diffAdv: 'Nâng cao',
    onlyUnlearned: 'Chưa thuộc',
    reset: 'Reset',
    resetTitle: 'Xóa toàn bộ tiến độ đã tick',
    diffFilterAria: 'Lọc theo độ khó',
    chipAll: 'Tất cả',
    learned: 'Thuộc',
    learnedTitle: 'Đánh dấu đã thuộc',
    progLearned: 'thuộc',
    copy: 'Chép',
    copied: 'Đã chép',
    emptyBig: 'Không có câu hỏi khớp',
    emptySub: 'Thử xóa bớt bộ lọc hoặc từ khóa tìm kiếm.',
    footer1Html:
      'Bộ câu hỏi soạn theo CV của Nguyen Ngoc Bao Thien · mức junior → mid (1+ năm). Đáp án là <b>gợi ý định hướng</b> để bạn tự diễn đạt lại bằng ngôn ngữ của mình, không phải kịch bản học thuộc.',
    footer2Html:
      'Mẹo ôn: hiểu cơ chế + gắn với ví dụ thật từ dự án CARIS / HRM-x của bạn — người phỏng vấn thích câu trả lời có trải nghiệm thực tế.',
    themeTitle: 'Đổi giao diện sáng/tối',
    langTitle: 'Chuyển sang tiếng Anh',
  },
  en: {
    eyebrow: 'Interview prep · 1+ year experience',
    title: 'Full-stack Interview Questions',
    ledeHtml:
      'Aligned with your CV — <b>Java 21 / Spring Boot / Spring Security (JWT) / JPA / MyBatis / SQL</b> on the backend and <b>React / TypeScript / Next.js / TanStack Query / Zustand</b> on the frontend, plus Git, Docker, multi-tenant architecture and behavioral questions. Tap any card to reveal a suggested answer, and tick <b>Learned</b> once it sticks. Your progress is saved in your browser.',
    statTotal: 'Questions',
    statLearned: 'Learned',
    statDone: 'Complete',
    statTopics: 'Topics',
    searchPlaceholder: 'Search questions… (e.g. JWT, N+1, useEffect, rebase)',
    diffAll: 'All levels',
    diffBasic: 'Basic',
    diffMid: 'Intermediate',
    diffAdv: 'Advanced',
    onlyUnlearned: 'Not learned',
    reset: 'Reset',
    resetTitle: 'Clear all your checked progress',
    diffFilterAria: 'Filter by difficulty',
    chipAll: 'All',
    learned: 'Learned',
    learnedTitle: 'Mark as learned',
    progLearned: 'learned',
    copy: 'Copy',
    copied: 'Copied',
    emptyBig: 'No matching questions',
    emptySub: 'Try clearing a filter or search term.',
    footer1Html:
      "Questions written from Nguyen Ngoc Bao Thien's CV · junior → mid level (1+ year). Answers are <b>directional hints</b> for you to rephrase in your own words, not a script to memorize.",
    footer2Html:
      'Study tip: understand the mechanism + tie it to a real example from your CARIS / HRM-x projects — interviewers love answers grounded in real experience.',
    themeTitle: 'Toggle light/dark theme',
    langTitle: 'Switch to Vietnamese',
  },
}

/** English display titles per category id (Vietnamese titles live in CATS). */
export const CAT_TITLE_EN: Record<string, string> = {
  java: 'Java Core',
  oop: 'OOP & Design',
  dsa: 'Algorithms & Data Structures',
  spring: 'Spring Boot & Core',
  security: 'Spring Security & JWT',
  websec: 'Web Security & OWASP',
  orm: 'JPA / Hibernate / MyBatis',
  sql: 'SQL & Database',
  data: 'Data & Storage',
  rest: 'REST API & Web',
  react: 'React',
  ts: 'TypeScript',
  frontend: 'Frontend Ecosystem',
  arch: 'Systems & Architecture',
  sysdesign: 'System Design',
  git: 'Git',
  docker: 'Docker & DevOps',
  test: 'Testing & QA',
  practice: 'Real-world Knowledge',
  behav: 'Behavioral & Projects (CV)',
}
