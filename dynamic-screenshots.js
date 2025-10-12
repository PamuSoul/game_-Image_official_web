// 動態載入截圖的 JavaScript 功能
// 這個函數會自動偵測並載入所有可用的截圖

// 截圖描述配置
const SCREENSHOT_CONFIG = {
    'screenshot1.jpg': { alt: '戰鬥畫面', title: '激烈戰鬥' },
    'screenshot2.jpg': { alt: '美麗場景', title: '絕美場景' },
    'screenshot3.jpg': { alt: '角色互動', title: '情緣邂逅' },
    'screenshot4.jpg': { alt: '技能展示', title: '華麗技能' },
    'screenshot5.jpg': { alt: '戰鬥畫面2', title: '戰鬥系統' },
    'screenshot6.jpg': { alt: '美麗場景2', title: '風景如畫' },
    'screenshot7.jpg': { alt: '角色互動2', title: '社交系統' },
    'screenshot8.jpg': { alt: '技能展示2', title: '終極技能' },
    'screenshot9.jpg': { alt: '新功能展示', title: '創新玩法' },
    'screenshot10.jpg': { alt: 'PVP對戰', title: '競技場' },
    // 可以繼續添加更多截圖配置
};

// 動態載入截圖的函數
async function loadScreenshotsDynamically() {
    const wrapper = document.getElementById('screenshotsWrapper');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    
    if (!wrapper || !indicatorsContainer) return;
    
    // 清空現有內容
    wrapper.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    
    const loadedScreenshots = [];
    
    // 嘗試載入截圖（從 1 開始，最多嘗試 20 張）
    for (let i = 1; i <= 20; i++) {
        const filename = `screenshot${i}.jpg`;
        const imagePath = `images/${filename}`;
        
        try {
            // 檢查圖片是否存在
            const exists = await checkImageExists(imagePath);
            if (exists) {
                loadedScreenshots.push({
                    filename,
                    path: imagePath,
                    config: SCREENSHOT_CONFIG[filename] || {
                        alt: `遊戲截圖${i}`,
                        title: `遊戲畫面${i}`
                    }
                });
            }
        } catch (error) {
            // 圖片不存在，跳過
            continue;
        }
    }
    
    // 生成截圖 HTML
    loadedScreenshots.forEach((screenshot, index) => {
        const screenshotItem = document.createElement('div');
        screenshotItem.className = 'screenshot-item';
        screenshotItem.innerHTML = `
            <img src="${screenshot.path}" alt="${screenshot.config.alt}" loading="lazy">
            <div class="screenshot-overlay">
                <h4>${screenshot.config.title}</h4>
            </div>
        `;
        wrapper.appendChild(screenshotItem);
        
        // 生成指示器
        const indicator = document.createElement('span');
        indicator.className = `indicator${index === 0 ? ' active' : ''}`;
        indicator.setAttribute('data-slide', index.toString());
        indicatorsContainer.appendChild(indicator);
    });
    
    console.log(`動態載入了 ${loadedScreenshots.length} 張截圖`);
    
    // 重新初始化輪播功能
    initScreenshotGallery();
}

// 檢查圖片是否存在的函數
function checkImageExists(imagePath) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = imagePath;
    });
}

// 在頁面載入時執行動態載入
document.addEventListener('DOMContentLoaded', function() {
    // 首先嘗試動態載入
    loadScreenshotsDynamically().then(() => {
        console.log('截圖動態載入完成');
    }).catch(error => {
        console.log('動態載入失敗，使用靜態內容:', error);
        // 如果動態載入失敗，保持使用現有的靜態內容
        initScreenshotGallery();
    });
});