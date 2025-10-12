# 截圖管理系統使用說明

## 目前狀況
✅ 已設置完成！您的網站目前包含 8 張截圖，全部正常顯示。

## 新增截圖的步驟

### 方法一：手動新增 (推薦)
1. 將新的截圖檔案放入 `images/` 資料夾
2. 檔案命名格式：`screenshot9.jpg`, `screenshot10.jpg` 等
3. 在 `index.html` 中的截圖區域新增對應的 HTML：
   ```html
   <div class="screenshot-item">
       <img src="images/screenshot9.jpg" alt="新截圖描述" loading="lazy">
       <div class="screenshot-overlay">
           <h4>新截圖標題</h4>
       </div>
   </div>
   ```
4. 在輪播指示器區域新增對應的指示器：
   ```html
   <span class="indicator" data-slide="8"></span>
   ```

### 方法二：使用自動生成工具
1. 將新的截圖檔案放入 `images/` 資料夾
2. 執行 `update-screenshots.bat`
3. 複製生成的 HTML 程式碼到 `index.html`

### 方法三：修改截圖描述
在 `generate-screenshots.js` 中的 `screenshotDescriptions` 物件中新增或修改：
```javascript
const screenshotDescriptions = {
    'screenshot1.jpg': { alt: '戰鬥畫面', title: '激烈戰鬥' },
    'screenshot2.jpg': { alt: '美麗場景', title: '絕美場景' },
    // ... 現有的項目
    'screenshot9.jpg': { alt: '新功能', title: '創新玩法' },
    'screenshot10.jpg': { alt: 'PVP', title: '競技場' }
};
```

## 技術細節

### 支援的檔案格式
- `.jpg`
- `.png`

### 檔案命名規則
- 必須以 `screenshot` 開頭
- 後面跟數字：`screenshot1`, `screenshot2`, etc.
- 副檔名：`.jpg` 或 `.png`

### 響應式設計
- 手機：顯示 1 張截圖
- 平板：顯示 2 張截圖  
- 桌面：顯示 4 張截圖

### JavaScript 自動處理
現有的 `initScreenshotGallery()` 函數會自動：
- 計算截圖總數
- 設置正確的輪播功能
- 處理響應式顯示
- 管理輪播指示器

## 檔案結構
```
├── images/
│   ├── screenshot1.jpg    ✅ 已設置
│   ├── screenshot2.jpg    ✅ 已設置
│   ├── screenshot3.jpg    ✅ 已設置
│   ├── screenshot4.jpg    ✅ 已設置
│   ├── screenshot5.jpg    ✅ 已設置
│   ├── screenshot6.jpg    ✅ 已設置
│   ├── screenshot7.jpg    ✅ 已設置
│   ├── screenshot8.jpg    ✅ 已設置
│   └── screenshot9.jpg    📝 您可以新增更多
├── generate-screenshots.js   🔧 自動生成工具
├── update-screenshots.bat    🔧 Windows 批次檔
└── index.html               📄 主要 HTML 檔案
```

## 疑難排解

### 新截圖沒有顯示
1. 檢查檔案命名是否正確
2. 確認檔案路徑是否正確
3. 檢查 HTML 語法是否正確
4. 確認輪播指示器數量是否匹配

### 輪播功能異常
1. 檢查 JavaScript 是否有錯誤
2. 確認所有截圖項目都有正確的 class
3. 檢查指示器的 data-slide 屬性是否正確

### 響應式問題
1. 檢查 CSS 中的 media queries
2. 確認截圖項目的寬度設置正確