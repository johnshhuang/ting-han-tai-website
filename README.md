# 戴廷翰醫師｜骨科・手外科

[原版](https://johnshhuang.github.io/ting-han-tai-website/) · [第三版 · 紙鶴](https://johnshhuang.github.io/ting-han-tai-website/motion.html) · [醫師經歷](https://johnshhuang.github.io/ting-han-tai-website/#about) · [12 月 16 日講座](https://johnshhuang.github.io/ting-han-tai-website/#lecture-20261216) · [門診資訊](https://johnshhuang.github.io/ting-han-tai-website/#clinics)

2026 年 12 月 13 日更新。GitHub Pages 已發布[網站版本 `5c5931e`](https://github.com/johnshhuang/ting-han-tai-website/commit/5c5931e48050f4b1172ece4f1e276b5bf66de04e)，可查閱[部署紀錄](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49098388145)及[驗收結果](VERIFICATION.md)。網站與原始碼皆公開，保留設計提案、待醫師核稿及 `noindex, nofollow` 標記。

原版仍為首頁。按下明暗模式右邊的「第三版」可進入紙鶴版，再按「原版」即可返回。兩頁共用深淺色偏好。

紙鶴版載入後，紙鶴會自行振翅離開指尖，約 8 秒後落回原位。用手旁的圓形按鈕可以暫停、繼續或重播。開啟系統的「減少動態效果」或停用 JavaScript 時，畫面保留完整靜態插圖。

## 網站內容

- 戴廷翰醫師現任新翰骨科診所院長、豐榮醫院骨科主治醫師。過去曾任合杏骨科診所及萬芳醫院骨科主治醫師。
- 門診區提供三峽新翰骨科診所與新店豐榮醫院的官方預約入口及班表。實際診次以院方最新公告為準。本站不收取預約或病歷資料。
- 新聞稿共七則。12 月 16 日「預防醫學 強骨樂活」健康講座列於首則，含海報、活動流程表及中時新聞網與健康療天室的 Facebook 宣傳按鈕。首頁捷徑於臺灣時間 2026 年 12 月 16 日 15:20 隱藏，新聞稿與分享連結繼續保留。
- 既有四項診療專長與八篇學術發表均保留。研究包含五篇回顧研究，其中兩篇明列統合分析，另有三篇 NEJM Images。

## 預覽與編輯

直接用瀏覽器開啟 `index.html` 或 `motion.html`。也可以在此目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`，瀏覽 `http://127.0.0.1:8000/`。兩份 HTML 可直接預覽，離線時使用系統字型。

改醫師資料、專長、學術發表、新聞或門診請編輯 `index.html`。紙鶴版的版面、樣式與摺紙互動放在 `design/`。更新後執行 `python3 design/render.py` 產生 `motion.html`，再以 `python3 design/render.py --check` 核對。兩個頁面一起提交，部署時會再次檢查。

紙鶴的摺線、指尖輪廓及飛行路徑定義在 `design/motion.js`，座標以原圖 1254 × 1254 像素為準。更換手部插圖時，請同步調整輪廓與翅膀的旋轉軸。

| 檔案 | 用途 |
|---|---|
| `index.html` | 內文、響應式樣式、主題切換、講座捷徑與圖片檢視器 |
| `motion.html` | 第三版的靜態頁面，由 `design/render.py` 產生 |
| `assets/hand-crane.*` | 紙雕手與紙鶴，含透明背景 WebP 與 PNG |
| `assets/ting-han-tai-portrait-*` | 原版深淺色形象照，預設深色並記住訪客選擇 |
| `assets/lecture-20261216-*` | 講座海報與流程表 |
| `assets/xinhan-clinic.*` | 新翰骨科診所簡介 |
| `assets/news-*` | 六張原創示意圖 |
| [CONTENT-SOURCES.md](CONTENT-SOURCES.md) | 來源、編輯說明與原創配圖紀錄 |

講座、診所與新聞插圖以同尺寸 WebP 顯示，保留原始 PNG。圖片檢視器提供放大及原圖連結。停用 JavaScript 時仍可直接開啟三張原圖。

## 發布

[GitHub Actions 工作流程](.github/workflows/pages.yml) 由維護人員在 Actions 手動執行 `Deploy website to GitHub Pages`。一般推送不會觸發部署。發布範圍僅為 `index.html`、`motion.html`、`.nojekyll` 和 `assets/`。更新說明或驗收紀錄時不必重新部署。
