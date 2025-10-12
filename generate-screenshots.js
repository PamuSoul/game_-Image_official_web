// 動態生成截圖的工具腳本
// 這個腳本會掃描 images 資料夾中的 screenshot 圖片並生成對應的 HTML

const fs = require('fs');
const path = require('path');

// 截圖描述對應表
const screenshotDescriptions = {
    'screenshot1.jpg': { alt: '戰鬥畫面', title: '激烈戰鬥' },
    'screenshot2.jpg': { alt: '美麗場景', title: '絕美場景' },
    'screenshot3.jpg': { alt: '角色互動', title: '情緣邂逅' },
    'screenshot4.jpg': { alt: '技能展示', title: '華麗技能' },
    'screenshot5.jpg': { alt: '戰鬥畫面2', title: '戰鬥系統' },
    'screenshot6.jpg': { alt: '美麗場景2', title: '風景如畫' },
    'screenshot7.jpg': { alt: '角色互動2', title: '社交系統' },
    'screenshot8.jpg': { alt: '技能展示2', title: '終極技能' }
};

// 掃描 images 資料夾
function scanScreenshots() {
    const imagesDir = path.join(__dirname, 'images');
    const files = fs.readdirSync(imagesDir);
    
    // 篩選出 screenshot 檔案
    const screenshots = files
        .filter(file => file.startsWith('screenshot') && (file.endsWith('.jpg') || file.endsWith('.png')))
        .sort((a, b) => {
            // 按照數字排序
            const numA = parseInt(a.match(/\d+/)[0]);
            const numB = parseInt(b.match(/\d+/)[0]);
            return numA - numB;
        });
    
    return screenshots;
}

// 生成截圖 HTML
function generateScreenshotHTML() {
    const screenshots = scanScreenshots();
    
    let html = '';
    screenshots.forEach((screenshot, index) => {
        const desc = screenshotDescriptions[screenshot] || { 
            alt: `遊戲截圖${index + 1}`, 
            title: `遊戲畫面${index + 1}` 
        };
        
        html += `                        <div class="screenshot-item">
                            <img src="images/${screenshot}" alt="${desc.alt}" loading="lazy">
                            <div class="screenshot-overlay">
                                <h4>${desc.title}</h4>
                            </div>
                        </div>
`;
    });
    
    return html;
}

// 生成指示器 HTML
function generateIndicatorsHTML() {
    const screenshots = scanScreenshots();
    
    let html = '';
    screenshots.forEach((_, index) => {
        const activeClass = index === 0 ? ' active' : '';
        html += `                <span class="indicator${activeClass}" data-slide="${index}"></span>
`;
    });
    
    return html;
}

// 輸出結果
console.log('發現的截圖檔案:');
console.log(scanScreenshots());

console.log('\n生成的截圖 HTML:');
console.log(generateScreenshotHTML());

console.log('\n生成的指示器 HTML:');
console.log(generateIndicatorsHTML());

// 如果需要，可以直接修改 HTML 檔案
function updateHTMLFile() {
    const htmlPath = path.join(__dirname, 'index.html');
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    // 替換截圖部分 (這裡需要根據實際的 HTML 結構調整)
    const screenshotHTML = generateScreenshotHTML();
    const indicatorHTML = generateIndicatorsHTML();
    
    console.log('\n如果要自動更新 HTML，請手動複製上面的內容');
}

updateHTMLFile();