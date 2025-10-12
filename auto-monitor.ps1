# PowerShell 截圖自動監控腳本
param(
    [string]$Path = ".\images",
    [int]$CheckInterval = 5
)

Write-Host "🎮 截圖自動監控系統 (PowerShell)" -ForegroundColor Green
Write-Host "=" * 40 -ForegroundColor Green
Write-Host "📁 監控路徑: $Path" -ForegroundColor Yellow
Write-Host "⏰ 檢查間隔: $CheckInterval 秒" -ForegroundColor Yellow
Write-Host "🛑 按 Ctrl+C 停止監控" -ForegroundColor Red
Write-Host ""

# 獲取截圖檔案列表
function Get-Screenshots {
    param([string]$FolderPath)
    
    if (-not (Test-Path $FolderPath)) {
        return @()
    }
    
    $screenshots = Get-ChildItem -Path $FolderPath -Name "screenshot*" -Include "*.jpg", "*.png", "*.jpeg" | Sort-Object {
        [int]($_ -replace 'screenshot(\d+).*', '$1')
    }
    
    return $screenshots
}

# 更新 HTML
function Update-HTML {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 🔄 正在更新 HTML..." -ForegroundColor Blue
    
    try {
        $result = & node "file-watcher.js" "--once" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] ✅ HTML 更新成功" -ForegroundColor Green
            return $true
        } else {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] ❌ HTML 更新失敗: $result" -ForegroundColor Red
            return $false
        }
    } catch {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] ❌ 執行更新時發生錯誤: $($_.Exception.Message)" -ForegroundColor Red
        return $false
    }
}

# 初始化
$lastScreenshots = Get-Screenshots -FolderPath $Path
Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 📊 初始截圖數量: $($lastScreenshots.Count)" -ForegroundColor Cyan

if ($lastScreenshots.Count -gt 0) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 📸 發現截圖:" -ForegroundColor Cyan
    $lastScreenshots | ForEach-Object { Write-Host "   - $_" -ForegroundColor Gray }
}

# 執行初始更新
Update-HTML | Out-Null

Write-Host ""
Write-Host "🚀 開始監控..." -ForegroundColor Green

# 監控循環
try {
    while ($true) {
        Start-Sleep -Seconds $CheckInterval
        
        $currentScreenshots = Get-Screenshots -FolderPath $Path
        
        # 比較截圖列表
        $hasChanges = $false
        
        if ($currentScreenshots.Count -ne $lastScreenshots.Count) {
            $hasChanges = $true
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 📈 截圖數量變化: $($lastScreenshots.Count) -> $($currentScreenshots.Count)" -ForegroundColor Yellow
        } else {
            # 檢查檔案名稱是否有變化
            $diff = Compare-Object -ReferenceObject $lastScreenshots -DifferenceObject $currentScreenshots
            if ($diff) {
                $hasChanges = $true
                Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 🔄 截圖檔案有變化" -ForegroundColor Yellow
            }
        }
        
        if ($hasChanges) {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 🎯 偵測到變化，開始更新..." -ForegroundColor Magenta
            
            # 顯示變化詳情
            if ($currentScreenshots.Count -gt 0) {
                Write-Host "   新的截圖列表:" -ForegroundColor Gray
                $currentScreenshots | ForEach-Object { Write-Host "   - $_" -ForegroundColor Gray }
            }
            
            if (Update-HTML) {
                Write-Host "[$(Get-Date -Format 'HH:mm:ss')] 🎉 自動更新完成!" -ForegroundColor Green
            }
            
            $lastScreenshots = $currentScreenshots
        } else {
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] ✓ 無變化 ($($currentScreenshots.Count) 張截圖)" -ForegroundColor DarkGreen
        }
    }
} catch [System.Management.Automation.PipelineStoppedException] {
    Write-Host ""
    Write-Host "🛑 監控已停止" -ForegroundColor Red
} catch {
    Write-Host ""
    Write-Host "❌ 發生錯誤: $($_.Exception.Message)" -ForegroundColor Red
} finally {
    Write-Host "👋 感謝使用截圖自動監控系統!" -ForegroundColor Green
}