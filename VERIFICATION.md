# 戴廷翰官網驗收紀錄

## 2026 年 12 月 13 日 · 指尖紙鶴起飛

[紙鶴版](https://johnshhuang.github.io/ting-han-tai-website/motion.html)已發布[網站版本 `5c5931e`](https://github.com/johnshhuang/ting-han-tai-website/commit/5c5931e48050f4b1172ece4f1e276b5bf66de04e)。[部署紀錄](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49098388145)顯示成功，公開網站的兩頁及 24 個素材均回應 HTTP 200，檔案雜湊與本機相同。

- 紙鶴載入後自動起飛，8.4 秒後停回指尖。Chromium 與 WebKit 分別在本機及公開網址測試桌機深色與手機淺色，整趟保持捲動位置為零。重播、暫停、切換主題、繼續及系統減少動態偏好均通過。本機另核對停用 JavaScript 或無法繪製 Canvas 時的靜態備援。
- 以 28 種寬度、每 50 毫秒一次檢查飛行邊界。兩版共 392 組排版、第三版 158 項既有互動測試通過，另檢視 22 張全頁及分段截圖。原版、網站文案、連結及所有圖片均未更動。
- 手機為瀏覽器模擬，未測實體裝置。[逐項資料](verification.json)中的 flight 記錄本次驗收，既有內容檢查沿用下方前一版紀錄。

## 2026 年 12 月 13 日 · 第三版「紙鶴」

[原版](https://johnshhuang.github.io/ting-han-tai-website/)與[紙鶴版](https://johnshhuang.github.io/ting-han-tai-website/motion.html)均已部署。[網站版本 `1d17b17`](https://github.com/johnshhuang/ting-han-tai-website/commit/1d17b17805954d64216161788a8af1fa4bbbe654)的 [GitHub Pages 工作流程](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49096202945)成功。兩頁與 24 個素材檔在未登入的公開網址皆回應 HTTP 200，SHA-256 與發布版本一致。[逐檔結果](verification.json)

- 確認「第三版」緊鄰明暗模式右側，兩頁可往返並保留主題。新頁保留經歷、四項專長、八篇研究、七則新聞與講座、各院所資訊和外部連結。
- 在 Chromium、WebKit 測試 49 種寬度（320 至 2560 像素），兩頁深淺主題共 392 組版面。檢視 46 張定稿截圖，兩頁靜態檢查均無錯誤或警告。
- 兩頁各 158 項互動測試、39 項內容與版本比對通過。紙鶴版的八張頁內 WebP 均測過 PNG 備援。公開頁另測桌機鍵盤、手機觸控模擬、四個摺紙圖案、掛號入口及講座流程表。攔截 Facebook 出站請求核對兩個貼文網址，未送出預約或操作社群帳號。
- 手機採瀏覽器模擬，尚未測試實機。既有醫療文案的核稿與索引設定維持原狀。

## 2026 年 12 月 13 日 · 講座 Facebook 按鈕

[12 月 16 日講座](https://johnshhuang.github.io/ting-han-tai-website/#lecture-20261216)已更新至[版本 `cc96dfc`](https://github.com/johnshhuang/ting-han-tai-website/commit/cc96dfc0b360197d1953df7dbb539f0e42d0aadf)。[GitHub Pages 部署](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49091441418)成功，首頁與 22 個素材均回應 HTTP 200，逐檔 SHA-256 一致。[完整驗收結果](verification.json)

- 中時新聞網和健康療天室並列於講座時間、地點下方，保留原始貼文網址。兩篇公開預覽均有發布者、講座名稱及戴廷翰醫師姓名。其餘網站內容與樣式維持不變。
- Chromium 與 WebKit 在 320 至 1728 像素的 34 種寬度分別檢查深色和淺色模式。136 組畫面中，按鈕皆等寬並列，高度至少 52 像素，文字對比至少 5.5 倍。已檢視 24 張截圖及 4 張線上畫面。
- 23 項內容與公開版本比對及 158 項互動檢查通過。以桌機鍵盤與模擬手機觸控操作線上按鈕，攔截外部請求核對兩個新分頁的網址。另以未登入的公開請求核對貼文預覽。

## 2026 年 12 月 13 日 · 萬芳醫院經歷與兩篇講座宣傳

[公開網站](https://johnshhuang.github.io/ting-han-tai-website/)已部署[版本 `ffe972c`](https://github.com/johnshhuang/ting-han-tai-website/commit/ffe972c480b2a35fb691df9d4bca2ffb58d31853)。[GitHub Actions](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49090523482) 執行成功。以未登入的公開網址取回首頁及 22 個素材檔，23 個檔案皆回應 HTTP 200，SHA-256 全部符合本次發布的檔案。[逐檔結果](verification.json)保留在原始碼庫。

- 萬芳醫院與合杏骨科診所均列為前職。比對前後兩版，除新增職務、兩篇貼文與講座卡片的相關樣式外，其餘網頁內容一致。
- [12 月 16 日講座](https://johnshhuang.github.io/ting-han-tai-website/#lecture-20261216)的兩個 Facebook 連結均保留原始網址。兩篇貼文的公開預覽均回應 HTTP 200，含發布者名稱、戴廷翰及「預防醫學 強骨樂活」。
- 公開頁以 Chromium 桌機鍵盤及 WebKit 手機觸控模擬，分別驗證兩個連結的另開分頁目標。測試攔截外站分頁的導向請求，比對網址。貼文預覽另以未登入的公開請求查核。
- 21 項內容及線上比對、92 組版面和 158 項互動檢查通過。檢視深淺兩種主題共 24 張全頁及分段截圖。靜態檢查無錯誤或警告。

## 2026 年 12 月 13 日 · 新翰骨科診所與健康講座（前版）

[公開網站](https://johnshhuang.github.io/ting-han-tai-website/)已部署[版本 `5169705`](https://github.com/johnshhuang/ting-han-tai-website/commit/516970574b8ae4f3444caa27f48fe54c65205934)。[GitHub Actions](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/49082736451) 執行成功。以未登入的公開網址取回首頁及 22 個素材檔，23 個檔案皆回應 HTTP 200，SHA-256 全部符合本次發布的檔案。[逐檔結果](verification.json)保留在原始碼庫。

| 檢查範圍 | 結果 |
|---|---|
| 版本與來源 | 核對既有 Pages 網址、主分支與手動工作流程。三份醫師提供的原圖均逐一比對，內容一致。 |
| 醫師與門診 | 新翰列現職院長，合杏僅列前職。七個院所連結的回應及標題均符合目的地，未填表或送出預約。 |
| 活動與新聞 | 講座標題、日期、場次、時間及地址與提供資料一致。模擬講座結束前後的臺灣時間，確認首頁捷徑隱藏，新聞稿與原圖連結保留。原六則報導和八篇發表保留。 |
| 版面及互動 | 29 項內容與連結檢查、92 組版面與 150 項互動檢查通過。檢視雙主題共 24 張全頁及分段截圖。靜態檢查無錯誤或警告。 |
| 圖片 | 九張網頁圖合計由 16,068,118 降至 1,446,648 bytes，保留同尺寸 PNG。模擬 WebP 失敗、兩種格式皆無法載入及恢復後重開。兩種瀏覽器皆通過。 |
| 講座直連 | 以預設動畫設定直接開啟分享網址，確認網頁字型載入後講座標題位於固定導覽列下方。兩種瀏覽器各測試 392 px 及 1440 px 寬度。 |
| 上線回測 | Chromium 桌機 1440 × 960 深色、WebKit 手機模擬 390 × 844 淺色。兩者均實際開啟及放大三張圖，確認首頁、新聞與院所入口。 |

版面測試以 Chromium 與 WebKit 在 320–1728 px 間各取 23 種寬度，涵蓋深淺兩種主題。手機檢查採瀏覽器模擬。未測試實體手機、掛號完成流程或醫師實際出診。頁尾待核稿與禁止索引設定照舊。

## 2026 年 10 月 26 日 · 歷史紀錄

| 需求 | 完成與驗收 |
|---|---|
| R1 六則集中整理 | 導覽與區塊皆改為「新聞稿」；六個不重複的媒體／活動連結完整保留。 |
| R2 第六則標題 | 逐字使用「車禍瘀青腫脹遲未消退？醫師提醒當心閉合性去套傷」。使用者確認歸屬；合杏官網同題公告直接連到相同 AdID。未把診所公告日冒充媒體發布日。 |
| R3 自行製作配圖 | 內建 imagegen 產生六張一致的暖色編輯配圖，分別呼應手部照護、PRP、夾傷、拇指、健康生活與交通事故後照護。全部逐張檢視與解碼；網站標明原創主題示意。原始 PNG 複製到 assets，未使用新聞或病患照片。 |
| R4 深淺模式與手機版 | 45 項瀏覽器檢查通過，零頁面錯誤；art-class audit 0 FAIL／0 WARN。雙主題全頁、桌面與手機共 24 張截圖均檢視。修掉舊響應式規則造成的雙重卡片內距。 |

## 新聞配圖版保留與驗證（歷史紀錄）

- 主頁、關於醫師、專長、研究與診所五個區塊與本次修改前 DOM 相同。
- 醫師照片與使用者原始 PNG 的 SHA-256 相同。
- 兩間院所簡介與官方掛號連結保留；研究區仍為五篇回顧（其中兩篇含 meta-analysis）與三篇 NEJM Images，未改動文章類型。
- 320、390、680、768、900、901、1024、1440 px 雙主題無橫向溢出；主題保存、導覽、行動選單、鍵盤與專長展開正常。
- 六張圖片全部可解碼，含替代文字與延後載入；六個文章網址無分享／追蹤網址重複。
- 所有文章外連具 noopener，11 個站內 anchor 有效；文字 token 與各背景對比均達 4.5:1。

## 驗證範圍

中時第六則原文與發布日仍無法自動擷取；網站只依提供標題寫簡短主題介紹。合杏預約入口已依使用者提供網址更新為 Hixcare，確認 HTTP 200 與正確診所標題；未送出實際掛號。新版線上站已確認首頁與八個圖片／圖示檔 HTTP 200，SHA-256 與本機相同；未另測其他瀏覽器引擎或實體手機。網站仍為待醫師核稿的設計提案。

來源、圖片檔名與完整最終 prompt 見 CONTENT-SOURCES.md；機器驗證結果見 verification.json。

## 新聞配圖版公開部署驗收（前版）

- 網址：https://johnshhuang.github.io/ting-han-tai-website/
- 網站部署 commit：`029b18b6cb4cef586877b56e9800103a99d117b3`。
- [GitHub Actions run 40324845589](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/40324845589)：success。
- R1 完整網站與六張配圖已推送；R2 Pages workflow 成功；R3 公開 URL 的 9 個檔案逐位元雜湊核對通過。
- 詳細線上讀回時間、各檔 URL、HTTP 狀態與雜湊記錄在 verification.json 的 deployment 欄位。

## 合杏掛號連結修正（2026-10-26）

- R1：僅將「合杏診所線上預約」按鈕的 href 改為 https://hcbone-booking.hixcare.tw/，其餘 HTML 逐位元不變。
- R2：已推送 commit `0bb8e0ee231ef0b8edabcbcf76917967c234eefc`；[Pages run 40341917220](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/40341917220) 成功。
- R3：線上首頁 HTTP 200，SHA-256 與本機一致（`da2dc274bd72ded9b20ed74a4953da1f3db7e540307d8991553af421d65de0ed`）；已讀回新連結，目標 HTTP 200 與診所標題正確。
- 本次為連結修正，未重跑前版 45 項視覺／互動檢查；沒有送出預約或個資。

## 深淺模式醫師照片更新（2026-10-26）

- R1：淺色模式使用 `S__70639723.jpg`，深色模式使用 `專業骨科醫師肖像.png`；網站兩張副本與來源 SHA-256 完全一致。舊主照片已移出現行網站並保存在工作備份與 Git 歷史。
- R2：照片使用既有主題狀態切換，固定外框並靠上構圖。47 項瀏覽器檢查通過，包含主題對應照片、重載保存、8 種寬度無溢出及原有導覽；audit 0 FAIL／0 WARN。雙主題完整頁面與切片 24 張、另 4 張首頁桌機手機構圖已檢視。
- R3：部署 commit `c224794095d32e5195ade388ae01e186fb08e5ed`，[Pages run 40346743342](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/40346743342) 成功；線上首頁與兩張新照片 HTTP 200 且 SHA-256 逐一相同。
- 姓名、文案、六則新聞、八篇論文及所有連結未改；合杏 Hixcare 入口保留。未測實體手機或其他瀏覽器引擎；無阻塞項。

## Light mode 最後照片更新（2026-10-26）

- R1：改用 `親切專業的骨科醫師肖像.png`，網站副本 `assets/ting-han-tai-portrait-light.png` 與來源雜湊相同；深色照片、文字與連結保持不變。
- R2：47 項瀏覽器檢查通過，audit 0 FAIL／0 WARN；本次淺色版完整頁面與切片 12 張、首頁桌機／手機 2 張均已檢視。
- R3：部署 commit `bf143f4a8ac7cbda56351dc03f532edfe9027aaf`，[Pages run 40348763841](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/40348763841) success；線上 HTML 與深淺照片皆 HTTP 200 且逐位元相同。
- 原始 PNG 未修圖；未測實體手機或其他瀏覽器引擎，無阻塞項。

## 還原原版 light mode 照片（2026-10-26）

- R1：依「原版的照片比較好，幫我改回去」，還原 `S__70639723.jpg`；來源與網站 JPG hash 相同，黑底照不變。
- R2：首頁與每個公開圖片檔逐位元等同 `c224794` 已驗證版本，沿用該版 47 項瀏覽器檢查與截圖，本次未重跑。其他文字及連結未改。
- R3：部署 commit `3e62f5fa5e8c360a7b9ee742fa302ebad618579f`，[Pages run 40349945719](https://github.com/johnshhuang/ting-han-tai-website/actions/runs/40349945719) success；線上 HTML、原版淺色 JPG 及深色 PNG 均 HTTP 200、hash 與本機相同。
- 無阻塞；本次沒有啟動任何瀏覽器控制程序。
