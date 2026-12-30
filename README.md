# 商場互動機台・後台管理系統

商場互動導覽機台的後台：管理機台上顯示的最新消息、品牌資料、樓層地圖、交通資訊、顧客服務、輪播與會員專區，並查看機台的人流與點擊數據。

## 功能

- **最新消息／會員專區**：新增、編輯、刪除，設定上架與活動時間，拖曳排序並預覽機台畫面
- **品牌資料**：品牌清單篩選（類別、樓層、棟別）、Logo 與形象圖、標籤
- **地圖指引**：上傳各樓層地圖、調整區域辨識色彩與圖標，送出後產生導覽路線
- **輪播管理**：主頁與待機畫面的輪播排序、播放秒數、待機影片
- **數據資料**：機台人流（年齡、性別、群體）、點擊排行、熱門時段熱力圖，匯出拍貼機名單

## 技術

Vue 3、Vite、Pinia、Vue Router、PrimeVue、ApexCharts、Tailwind CSS、SCSS、axios、xlsx

## 展示模式

線上展示版用的是**瀏覽器內的模擬後端**（`src/demo/mockApi.js`），所有資料都是虛構的，不會連到任何真實後端。
任何帳號密碼都能登入，修改的內容存在瀏覽器的 localStorage。

```bash
npm install
npm run dev:demo     # 本機用展示模式開發
npm run build:demo   # 建置展示版（GitHub Pages 用）
```

展示模式的開關寫在 `vite.config.js`（`--mode demo`）。一般的 `npm run dev`／`npm run build` 需要自備後端，用環境變數 `VITE_API_BASE` 設定網址，未設定時使用 `/api`。

## 素材與授權

- logo、示範廣場、機台預覽圖與人像圖示都是為展示版重新繪製的圖形；品牌、消息與統計數字皆為虛構，沒有使用真實商場或品牌的素材。
- 字型：[源泉圓體（GenSenRounded）](https://github.com/ButTaiwan/gensen-font) 與 Noto Sans TC，皆以 SIL Open Font License 1.1 授權。
