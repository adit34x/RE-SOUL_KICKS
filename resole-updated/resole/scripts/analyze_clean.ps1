Add-Type -AssemblyName System.Drawing

$src = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\clean-after.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)
$w = $bmp.Width
$h = $bmp.Height

Write-Host "Image size: ${w}x${h}"

# Check corner colors (background)
$tl = $bmp.GetPixel(10, 10)
$tr = $bmp.GetPixel($w - 10, 10)
$bl = $bmp.GetPixel(10, $h - 10)
$br = $bmp.GetPixel($w - 10, $h - 10)
Write-Host "Corners: TL=($($tl.R),$($tl.G),$($tl.B)) TR=($($tr.R),$($tr.G),$($tr.B)) BL=($($bl.R),$($bl.G),$($bl.B)) BR=($($br.R),$($br.G),$($br.B))"

# Scan bounding box of non-background pixels (brightness > 60 or saturation difference)
$minX = $w; $maxX = 0; $minY = $h; $maxY = 0

for ($y = 0; $y -lt $h; $y += 5) {
    for ($x = 0; $x -lt $w; $x += 5) {
        $c = $bmp.GetPixel($x, $y)
        $bright = ($c.R + $c.G + $c.B) / 3.0
        # background is dark studio charcoal/grey, sneaker is white leather / bright
        if ($bright -gt 55) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Host "Shoe bbox: X=[$minX, $maxX] Y=[$minY, $maxY]"
Write-Host "Shoe width: $($maxX - $minX) height: $($maxY - $minY)"
$bmp.Dispose()
