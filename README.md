# 戴廷翰醫師｜骨科・手外科

[瀏覽網站](https://johnshhuang.github.io/ting-han-tai-website/) · [醫師經歷](https://johnshhuang.github.io/ting-han-tai-website/#about) · [12 月 16 日講座](https://johnshhuang.github.io/ting-han-tai-website/#lecture-20261216) · [門診資訊](https://johnshhuang.github.io/ting-han-tai-website/#clinics)

2026 年 12 月 13 日更新。GitHub Pages 已發布[網站版本 `cc96dfc`](https://github.com/johnshhuang/ting-han-tai-website/commit/cc96dfc0b360197d1953df7dbb539f0e42d0aadf)，可查閱[部署紀錄](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49091441418)及[驗收結果](VERIFICATION.md)。網站與原始碼皆公開，保留設計提案、待醫師核稿及 `noindex, nofollow` 標記。

## 網站內容

- 戴廷翰醫師現任新翰骨科診所院長、豐榮醫院骨科主治醫師。過去曾任合杏骨科診所及萬芳醫院骨科主治醫師。
- 門診區提供三峽新翰骨科診所與新店豐榮醫院的官方預約入口及班表。實際診次以院方最新公告為準。本站不收取預約或病歷資料。
- 新聞稿共七則。12 月 16 日「預防醫學 強骨樂活」健康講座列於首則，含海報、活動流程表及中時新聞網與健康療天室的 Facebook 宣傳按鈕。首頁捷徑於臺灣時間 2026 年 12 月 16 日 15:20 隱藏，新聞稿與分享連結繼續保留。
- 既有四項診療專長與八篇學術發表均保留。研究包含五篇回顧研究，其中兩篇明列統合分析，另有三篇 NEJM Images。

## 預覽與編輯

直接用瀏覽器開啟 `index.html`。也可以在此目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`，瀏覽 `http://127.0.0.1:8000/`。網站不需要建置步驟，離線時使用系統字型。

| 檔案 | 用途 |
|---|---|
| `index.html` | 內文、響應式樣式、主題切換、講座捷徑與圖片檢視器 |
| `assets/ting-han-tai-portrait-*` | 原版深淺色形象照，預設深色並記住訪客選擇 |
| `assets/lecture-20261216-*` | 講座海報與流程表 |
| `assets/xinhan-clinic.*` | 新翰骨科診所簡介 |
| `assets/news-*` | 六張原創示意圖 |
| [CONTENT-SOURCES.md](CONTENT-SOURCES.md) | 來源、編輯說明與原創配圖紀錄 |

講座、診所與新聞插圖以同尺寸 WebP 顯示，保留原始 PNG。圖片檢視器提供放大及原圖連結。停用 JavaScript 時仍可直接開啟三張原圖。

## 發布

[GitHub Actions 工作流程](.github/workflows/pages.yml) 由維護人員在 Actions 手動執行 `Deploy website to GitHub Pages`。一般推送不會觸發部署。發布範圍僅為 `index.html`、`.nojekyll` 和 `assets/`。更新說明或驗收紀錄時不必重新部署。
