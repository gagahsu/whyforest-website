# 為什麼森林 網站

兒童睡前故事 Podcast《為什麼森林》的官方網站首頁（深色版）。純靜態 HTML，不需要建置步驟。

## 本機預覽
    python3 -m http.server 8000 -d public
開啟 http://localhost:8000

## 部署（Cloudflare Pages）
- **自動部署（建議）**：於 Cloudflare Dashboard 連結 GitHub repo（`main` 分支），Build command 留空、Build output directory 設為 `public`。之後每次 `git push`（包含更新圖片或著色圖）會自動重建部署。
- **手動 CLI 部署**：
      npx wrangler login
      npx wrangler pages deploy public --project-name=why-forest
部署前請先完成 docs/TODO.md 的「上線前必做」。

## 結構
    public/index.html     首頁（樣式目前為 inline style）
    public/assets/        插圖、平台圖示、素材預覽圖
    public/downloads/     可下載的 PDF
    content/scripts/      第 6–8 集腳本（參考用，不會部署）
    docs/                 規格與待辦
    AGENTS.md             給 agent CLI 的專案說明

## 用 agent CLI 接續
在此資料夾啟動 CLI，可以先下這句：
> 讀 AGENTS.md 和 docs/，先告訴我你打算怎麼做 TODO 的第一項，確認後再改。
