<div align="center">

# 0xNEKO

**一個記錄程式、思想，以及生活點滴的個人空間。**

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Deploy](https://github.com/Chtx666/0xneko.dpdns.org/actions/workflows/deploy.yml/badge.svg)](https://github.com/Chtx666/0xneko.dpdns.org/actions/workflows/deploy.yml)

[**造訪 0xNEKO →**](https://0xneko.dpdns.org)

</div>

<p align="center">
  <strong>繁體中文</strong> | <a href="README.md">English</a>
</p>

---

## 關於

**0xNEKO** 是我的個人部落格，用來記錄我所創作、學習、閱讀與思考的事物。

內容涵蓋競技程式設計、軟體開發、文學、哲學，以及對日常生活的觀察。本網站以 [Astro](https://astro.build/) 建構，並基於 [AstroPaper](https://github.com/satnaing/astro-paper) 修改，著重於清爽的閱讀體驗、快速載入與易於維護的內容管理。

## 內容方向

- **程式設計與 OI** — 解題紀錄、演算法與技術實驗。
- **軟體開發** — 工具、工作流程、Linux，以及開發專案時的心得。
- **文學與哲學** — 隨筆、短篇創作，以及對人與社會的思考。

部落格仍在持續發展，內容與架構也會隨時間演進。

## 功能特色

- **雙語內容** — 繁體中文（\`zh-TW\`）與英文，支援依語系切換的路由及語言切換器。
- **全文搜尋** — 使用 [Pagefind](https://pagefind.app/) 提供快速搜尋。
- **豐富的文章格式** — 支援 Markdown、MDX、程式碼語法高亮、提示區塊與 KaTeX 數學公式。
- **動態社群預覽圖** — 使用 Satori 與 Sharp 為文章產生 Open Graph 圖片。
- **文章導覽** — 目錄、標籤、封存頁、分頁與上一篇／下一篇導覽。
- **主題切換** — 支援淺色與深色模式，並記住使用者偏好。
- **訂閱與搜尋引擎支援** — RSS、Sitemap 與 SEO 中繼資料。
- **響應式與無障礙設計** — 支援鍵盤操作，並適配不同尺寸的螢幕。
- **靜態部署** — 透過 GitHub Pages 提供產生後的靜態頁面，無須常駐應用程式伺服器。

## 技術組成

| 技術 | 用途 |
| --- | --- |
| [Astro](https://astro.build/) | 靜態網站框架 |
| [AstroPaper](https://github.com/satnaing/astro-paper) | 原始部落格主題與專案基礎 |
| [TypeScript](https://www.typescriptlang.org/) | 型別安全的應用程式程式碼 |
| [Tailwind CSS](https://tailwindcss.com/) | 樣式設計 |
| [Pagefind](https://pagefind.app/) | 建置時產生的全文搜尋索引 |
| [KaTeX](https://katex.org/) | 數學公式排版 |
| [Shiki](https://shiki.style/) | 程式碼語法高亮 |
| [Satori](https://github.com/vercel/satori) + [Sharp](https://sharp.pixelplumbing.com/) | Open Graph 圖片產生 |
| GitHub Actions + GitHub Pages | 持續整合與網站部署 |

## 本機執行

### 環境需求

- [Node.js](https://nodejs.org/) **22.12.0 或更新版本**
- [pnpm](https://pnpm.io/)（專案 CI 使用 pnpm）

### 安裝與啟動

\`\`\`bash
git clone https://github.com/Chtx666/0xneko.dpdns.org.git
cd 0xneko.dpdns.org

pnpm install
pnpm dev
\`\`\`

接著開啟 [http://localhost:4321](http://localhost:4321)。

### 可用指令

| 指令 | 說明 |
| --- | --- |
| \`pnpm dev\` | 啟動本機開發伺服器 |
| \`pnpm build\` | 執行 Astro 檢查、建置網站並產生 Pagefind 搜尋索引 |
| \`pnpm preview\` | 在本機預覽正式建置結果 |
| \`pnpm lint\` | 執行 ESLint |
| \`pnpm format:check\` | 使用 Prettier 檢查格式 |
| \`pnpm format\` | 格式化程式碼 |
| \`pnpm sync\` | 同步 Astro 型別與產生的內容型別 |

> **注意：** 搜尋索引會在正式建置時產生。若要在本機測試搜尋功能，請至少執行一次 \`pnpm build\`。

## 專案結構

\`\`\`text
.
├── public/                  # 靜態資源、字型、網站圖示與圖片
├── src/
│   ├── assets/              # 圖示與圖片資源
│   ├── components/          # 可重複使用的 Astro 元件
│   ├── content/
│   │   ├── posts/<locale>/  # 各語言文章，每語言一個目錄
│   │   └── pages/<locale>/  # 各語言靜態頁面，每語言一個目錄
│   ├── i18n/                # 語系定義與翻譯
│   ├── layouts/             # 共用頁面版型
│   ├── pages/               # 檔案式路由
│   ├── scripts/             # 用戶端互動功能
│   ├── styles/              # 全域、主題與排版樣式
│   └── utils/               # 內容與路由工具
├── astro-paper.config.ts    # 網站資訊與功能設定
├── astro.config.ts          # Astro、Markdown 與整合設定
└── package.json             # 指令與相依套件
\`\`\`

## 撰寫文章

在對應的內容目錄新增 \`.md\` 或 \`.mdx\` 檔案：

- 繁體中文：\`src/content/posts/zh-tw/\`
- 英文：\`src/content/posts/en/\`

每個語言都有自己的網址前綴（\`/zh-tw/\`、\`/en/\`），\`/\` 直接顯示預設語言（繁體中文）的首頁。新增語言時，在 \`src/i18n/lang/\` 加入 \`<locale>.ts\`、在 \`src/i18n/locales.ts\` 登記，並在 \`src/content/posts/\` 與 \`src/content/pages/\` 建立同名目錄即可。

最基本的文章格式如下：

\`\`\`md
---
title: "一篇新的筆記"
pubDatetime: 2026-12-19
description: "文章的簡短摘要。"
tags:
  - programming
---

從這裡開始撰寫。支援 Markdown、MDX、程式碼區塊與 KaTeX。
\`\`\`

內容結構也支援 \`author\`、\`featured\`、\`draft\`、\`modDatetime\` 與 \`ogImage\` 等欄位。系統會自動讀取各語系目錄中的文章。

## 部署

\`Deploy to GitHub Pages\` 工作流程會在 \`main\` 分支每次收到推送時，自動建置並部署網站；也可以在 GitHub 儲存庫的 **Actions** 頁面手動執行。

CI 工作流程則會在 Pull Request 中執行程式碼檢查、格式檢查與正式建置。

網站的基本網址與大部分部落格功能設定位於 \`astro-paper.config.ts\`；語系路由與 Markdown 處理設定則位於 \`astro.config.ts\`。

## 致謝

- [AstroPaper](https://github.com/satnaing/astro-paper) — 本網站修改自此專案。
- [Astro](https://astro.build/) — 提供網站建構框架。
- 以及上述開源工具的所有維護者。

## 授權條款

本專案採用 [MIT License](LICENSE)。本網站以 AstroPaper 為基礎修改，原始專案作者為 [Sat Naing](https://satna.ing)。
