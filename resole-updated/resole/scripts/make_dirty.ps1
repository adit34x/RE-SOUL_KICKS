Add-Type -AssemblyName System.Drawing

$srcPath = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\clean-after.jpg"
$destPath = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\dirty-before.jpg"

$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)
$w = $bmp.Width
$h = $bmp.Height

$dirtyBmp = New-Object System.Drawing.Bitmap $w, $h
$g = [System.Drawing.Graphics]::FromImage($dirtyBmp)
$g.DrawImage($bmp, 0, 0, $w, $h)

$rand = New-Object System.Random 42

# 1. Mud and street dirt splatters along midsole and lower half
$splatterCount = 600
for ($i = 0; $i -lt $splatterCount; $i++) {
    $x = $rand.Next([int]($w * 0.12), [int]($w * 0.88))
    $y = $rand.Next([int]($h * 0.42), [int]($h * 0.90))
    $radius = $rand.Next(2, 18)
    
    $alpha = $rand.Next(40, 210)
    $r = $rand.Next(40, 100)
    $gCol = $rand.Next(30, 80)
    $b = $rand.Next(15, 55)
    
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb($alpha, $r, $gCol, $b))
    $g.FillEllipse($brush, $x - $radius/2, $y - $radius/2, $radius, [int]($radius * ($rand.NextDouble() * 0.7 + 0.5)))
    $brush.Dispose()
}

# 2. Scuff streaks along the rubber midsole
$scuffCount = 45
for ($i = 0; $i -lt $scuffCount; $i++) {
    $x1 = $rand.Next([int]($w * 0.18), [int]($w * 0.82))
    $y1 = $rand.Next([int]($h * 0.62), [int]($h * 0.86))
    $x2 = $x1 + $rand.Next(15, 75)
    $y2 = $y1 + $rand.Next(-6, 9)
    
    $alpha = $rand.Next(70, 200)
    $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb($alpha, 35, 30, 25), $rand.Next(2, 7))
    $g.DrawLine($pen, $x1, $y1, $x2, $y2)
    $pen.Dispose()
}

# 3. Grime and discoloration patches on toe box and midsole
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$path.AddEllipse([float]($w * 0.12), [float]($h * 0.40), [float]($w * 0.76), [float]($h * 0.50))
$pathBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $path
$pathBrush.CenterColor = [System.Drawing.Color]::FromArgb(85, 75, 60, 45)
$pathBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 0, 0, 0))
$g.FillPath($pathBrush, $path)
$pathBrush.Dispose()
$path.Dispose()

# 4. Toe box dark scuff / dirt accumulation
$toePath = New-Object System.Drawing.Drawing2D.GraphicsPath
$toePath.AddEllipse([float]($w * 0.58), [float]($h * 0.50), [float]($w * 0.28), [float]($h * 0.30))
$toeBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $toePath
$toeBrush.CenterColor = [System.Drawing.Color]::FromArgb(120, 85, 65, 48)
$toeBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 0, 0, 0))
$g.FillPath($toeBrush, $toePath)
$toeBrush.Dispose()
$toePath.Dispose()

# Clean up
$g.Dispose()
$bmp.Dispose()

# Save JPEG
$dirtyBmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$dirtyBmp.Dispose()

Write-Host "Successfully generated dirty-before.jpg with zero errors!"
