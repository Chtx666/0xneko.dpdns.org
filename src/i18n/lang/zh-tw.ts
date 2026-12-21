import type { UIStrings } from "../types";

export default {
  meta: {
    title: "0xNEKO - 一個嶄新的部落格",
    description: "它做你覺得它會做的事。",
  },
  nav: {
    home: "首頁",
    posts: "文章",
    tags: "標籤",
    about: "關於",
    archives: "歸檔",
    search: "搜尋",
  },
  post: {
    publishedAt: "發佈於",
    updatedAt: "更新於",
    sharePostIntro: "分享這篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "透過電子郵件分享這篇文章",
    tagLabel: "標籤",
    backToTop: "回到頂部",
    goBack: "返回",
    editPage: "編輯頁面",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一頁",
    next: "下一頁",
    page: "頁次",
  },
  home: {
    socialLinks: "社群連結",
    featured: "精選",
    recentPosts: "最新文章",
    allPosts: "所有文章",
    intro:
      "0xNEKO 是由 Chtx666 維護的個人部落格，目前仍在持續建設中。希望這裡有值得你停留的內容。",
    readmePrefix: "閱讀博文或查看",
    readmeLabel: "README",
    readmeSuffix: "瞭解更多資訊。",
  },
  footer: {
    copyright: "版權所有",
    allRightsReserved: "保留一切權利。",
  },
  pages: {
    tagTitle: "標籤",
    tagDesc: "所有帶有以下標籤的文章",

    tagsTitle: "標籤",
    tagsDesc: "文章中使用的所有標籤。",

    postsTitle: "文章",
    postsDesc: "我發佈過的所有文章。",

    archivesTitle: "歸檔",
    archivesDesc: "我歸檔的所有文章。",

    searchTitle: "搜尋",
    searchDesc: "搜尋任何文章……",
  },
  a11y: {
    skipToContent: "跳至主要內容",
    openMenu: "開啟選單",
    closeMenu: "關閉選單",
    toggleTheme: "切換主題",
    searchPlaceholder: "搜尋文章……",
    noResults: "找不到符合的結果",
    goToPreviousPage: "前往上一頁",
    goToNextPage: "前往下一頁",
    rssFeed: "RSS 訂閱",
    pagination: "分頁導覽",
    switchLanguage: "切換語言",
  },
  notFound: {
    title: "404 找不到頁面",
    message: "頁面不存在",
    goHome: "返回首頁",
  },
} satisfies UIStrings;
