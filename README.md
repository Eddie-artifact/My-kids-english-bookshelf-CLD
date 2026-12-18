# English Story Shelf 英文故事書櫃

家用的英文伴讀繪本和說故事影片。

## 資料夾
- `index.html`：書櫃首頁
- `books/<id>.html`：互動繪本
- `videos/<id>.mp4`：說故事影片（從 Claude 動畫的 Export 匯出）

## 新增一本書
1. 把繪本放進 `books/`，檔名例如 `new-story.html`。
2. 把影片放進 `videos/`，用同一個名字，例如 `new-story.mp4`。
3. 打開 `index.html`，在 `BOOKS` 陣列加一筆，`id` 填 `new-story`。

## 注意
- 這個 repo 是公開的：不要放孩子的姓名、照片，也不要放原書的拍照檔。
- 單一檔案要小於 100 MB。
