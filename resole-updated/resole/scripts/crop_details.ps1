Add-Type -AssemblyName System.Drawing

# 1. STITCHING: Crop crisp double-needle stitching lines from the 5152x3864 Air Force 1 photo
$srcAf1 = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\products\af1-low-006-2.jpg"
$destStitching = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\details\detail-stitching.jpg"

$bmpAf1 = [System.Drawing.Bitmap]::FromFile($srcAf1)
# The swoosh and eyestay double-needle stitching is located near center-right (around x: 2100, y: 1400)
$cropStitching = New-Object System.Drawing.Bitmap 1200, 1500
$g1 = [System.Drawing.Graphics]::FromImage($cropStitching)
$g1.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g1.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$srcRect1 = New-Object System.Drawing.Rectangle 2000, 1300, 1600, 2000
$destRect1 = New-Object System.Drawing.Rectangle 0, 0, 1200, 1500
$g1.DrawImage($bmpAf1, $destRect1, $srcRect1, [System.Drawing.GraphicsUnit]::Pixel)
$cropStitching.Save($destStitching, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g1.Dispose()
$cropStitching.Dispose()
$bmpAf1.Dispose()
Write-Host "Created detail-stitching.jpg"

# 2. UPPERS: Crop genuine leather creasing, perforated toe box, and material texture from Samba or AF1
$srcSamba = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\products\samba-og-009-1.jpg"
$destUppers = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\details\detail-uppers.jpg"

$bmpSamba = [System.Drawing.Bitmap]::FromFile($srcSamba)
$cropUppers = New-Object System.Drawing.Bitmap 1200, 1500
$g2 = [System.Drawing.Graphics]::FromImage($cropUppers)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
# Samba toe box & suede T-overlay
$srcRect2 = New-Object System.Drawing.Rectangle 800, 600, 1400, 1750
$destRect2 = New-Object System.Drawing.Rectangle 0, 0, 1200, 1500
$g2.DrawImage($bmpSamba, $destRect2, $srcRect2, [System.Drawing.GraphicsUnit]::Pixel)
$cropUppers.Save($destUppers, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g2.Dispose()
$cropUppers.Dispose()
$bmpSamba.Dispose()
Write-Host "Created detail-uppers.jpg"
