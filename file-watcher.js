// 自動監控截圖檔案變化並更新 HTML
const fs = require('fs');
const path = require('path');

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
    'screenshot11.jpg': { alt: '團隊副本', title: '協作戰鬥' },
    'screenshot12.jpg': { alt: '裝備強化', title: '裝備系統' },
};

// 掃描截圖檔案
function scanScreenshots() {
    const imagesDir = path.join(__dirname, 'images');
    
    if (!fs.existsSync(imagesDir)) {
        console.log('Images 資料夾不存在');
        return [];
    }
    
    const files = fs.readdirSync(imagesDir);
    
    const screenshots = files
        .filter(file => {
            return file.startsWith('screenshot') && 
                   (file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.jpeg'));
        })
        .sort((a, b) => {
            const numA = parseInt(a.match(/\d+/)?.[0] || '0');
            const numB = parseInt(b.match(/\d+/)?.[0] || '0');
            return numA - numB;
        });
    
    return screenshots;
}

// 生成截圖 HTML
function generateScreenshotHTML(screenshots) {
    let html = '';
    
    screenshots.forEach((screenshot, index) => {
        const config = SCREENSHOT_CONFIG[screenshot] || {
            alt: `遊戲截圖${index + 1}`,
            title: `遊戲畫面${index + 1}`
        };
        
        html += `                        <div class="screenshot-item">
                            <img src="images/${screenshot}" alt="${config.alt}" loading="lazy">
                            <div class="screenshot-overlay">
                                <h4>${config.title}</h4>
                            </div>
                        </div>
`;
    });
    
    return html;
}

// 生成指示器 HTML
function generateIndicatorsHTML(screenshots) {
    let html = '';
    
    screenshots.forEach((_, index) => {
        const activeClass = index === 0 ? ' active' : '';
        html += `                <span class="indicator${activeClass}" data-slide="${index}"></span>
`;
    });
    
    return html;
}

// 更新 HTML 檔案
function updateHTMLFile() {
    const htmlPath = path.join(__dirname, 'index.html');
    
    if (!fs.existsSync(htmlPath)) {
        console.log('index.html 不存在');
        return false;
    }
    
    const screenshots = scanScreenshots();
    console.log(`發現 ${screenshots.length} 張截圖:`, screenshots);
    
    if (screenshots.length === 0) {
        console.log('沒有找到截圖檔案');
        return false;
    }
    
    // 讀取 HTML 內容
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    // 生成新的 HTML
    const screenshotHTML = generateScreenshotHTML(screenshots);
    const indicatorHTML = generateIndicatorsHTML(screenshots);
    
    // 使用正則表達式替換截圖區域
    const screenshotRegex = /(<div class="screenshots-wrapper" id="screenshotsWrapper">)([\s\S]*?)(<\/div>\s*<\/div>)/;
    const indicatorRegex = /(<div class="carousel-indicators">)([\s\S]*?)(<\/div>)/;
    
    // 替換截圖內容
    if (screenshotRegex.test(htmlContent)) {
        htmlContent = htmlContent.replace(screenshotRegex, `$1
${screenshotHTML}                    $3`);
        console.log('✅ 截圖區域已更新');
    } else {
        console.log('❌ 找不到截圖區域');
        return false;
    }
    
    // 替換指示器內容
    if (indicatorRegex.test(htmlContent)) {
        htmlContent = htmlContent.replace(indicatorRegex, `$1
${indicatorHTML}            $3`);
        console.log('✅ 指示器已更新');
    } else {
        console.log('❌ 找不到指示器區域');
        return false;
    }
    
    // 寫入檔案
    try {
        fs.writeFileSync(htmlPath, htmlContent, 'utf8');
        console.log('✅ index.html 已自動更新！');
        console.log(`📊 總共包含 ${screenshots.length} 張截圖`);
        return true;
    } catch (error) {
        console.log('❌ 寫入檔案時發生錯誤:', error.message);
        return false;
    }
}

// 監控檔案變化 (簡單版本，不需要額外依賴)
function startWatching() {
    const imagesDir = path.join(__dirname, 'images');
    
    console.log('🚀 開始監控截圖檔案變化...');
    console.log(`📁 監控資料夾: ${imagesDir}`);
    
    // 初始更新
    updateHTMLFile();
    
    // 定期檢查 (每 5 秒檢查一次)
    let lastScreenshots = scanScreenshots();
    
    setInterval(() => {
        const currentScreenshots = scanScreenshots();
        
        // 檢查是否有變化
        if (JSON.stringify(currentScreenshots) !== JSON.stringify(lastScreenshots)) {
            console.log('📸 偵測到截圖檔案變化!');
            console.log('舊的:', lastScreenshots);
            console.log('新的:', currentScreenshots);
            
            if (updateHTMLFile()) {
                console.log('🎉 自動更新完成!');
            }
            
            lastScreenshots = currentScreenshots;
        }
    }, 5000); // 每 5 秒檢查一次
    
    console.log('⏰ 監控中... (每 5 秒檢查一次變化)');
    console.log('💡 提示: 新增或刪除截圖檔案後，系統會自動更新 HTML');
    console.log('🛑 按 Ctrl+C 停止監控');
}

// 處理退出信號
process.on('SIGINT', () => {
    console.log('\n🛑 停止監控截圖檔案');
    process.exit(0);
});

// 如果直接執行此腳本
if (require.main === module) {
    console.log('🎮 截圖自動更新系統');
    console.log('========================');
    
    // 檢查是否有命令行參數
    const args = process.argv.slice(2);
    
    if (args.includes('--once') || args.includes('-o')) {
        // 只執行一次更新
        console.log('📝 執行一次性更新...');
        updateHTMLFile();
    } else {
        // 開始監控
        startWatching();
    }
}

module.exports = {
    scanScreenshots,
    generateScreenshotHTML,
    generateIndicatorsHTML,
    updateHTMLFile,
    startWatching
};