# English Story Shelf 英文故事書櫃（v2）

家用英文伴讀繪本。故事改編自公有領域寓言，文字與插圖為原創。

## 檔案
| 檔案 | 用途 | 新增書時要改嗎 |
|---|---|---|
| `index.html` | 書櫃首頁 | 不用 |
| `reader.html` | 閱讀器（網址 `reader.html?book=<id>`） | 不用 |
| `app.js` | 共用引擎：中文輔助切換、朗讀、字卡、測驗 | 不用 |
| `art.js` | 共用繪圖庫（角色、樹、場景） | 有新角色時才加 |
| `styles.css` | 樣式 | 不用 |
| `books/catalog.js` | 書目清單 | 加一行 |
| `books/<id>.js` | 一本書的資料 | 新增 |
| `videos/<id>.mp4` | 說故事影片（小於 25 MB） | 新增 |

## 新增一本書
1. 把 `books/<id>.js` 和 `videos/<id>.mp4` 上傳到對應資料夾。
2. 在 `books/catalog.js` 的清單加一行 `'books/<id>.js',`。

## 書本資料格式（books/<id>.js）
- `pages[]`：`art`（插圖）、`e`（Easy）、`c`（Challenge）、`z`（中文）
  - 文字分段格式：`[["n","旁白"],["t","角色台詞"]]`，角色代號定義在 `cast`
- `dict`：每個出現的字都要有 `{ipa, en, zh}`；`k:1` 的字會列入單字卡
- `quiz`：`[題目, 中文, [[英,中],...], 正解 index]`
- `plan`：五天陪讀計畫

## 注意
- 這個 repo 是公開的：不要放孩子的姓名、照片，也不要放原書的拍照檔。
