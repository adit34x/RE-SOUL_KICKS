Add-Type -AssemblyName System.Drawing

$src = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\clean-after.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)
$w = $bmp.Width
$h = $bmp.Height

# Let's inspect along a few key X coordinates:
# X = 300 (Heel / ankle area)
# X = 650 (Midfoot / laces / quarter)
# X = 950 (Vamp / toe box)
# X = 1100 (Front toe tip)

$checkXs = @(250, 450, 650, 850, 1050)
foreach ($cx in $checkXs) {
    Write-Host "--- Scanning column X=$cx ---"
    for ($y = 150; $y -lt $h; $y += 30) {
        $c = $bmp.GetPixel($cx, $y)
        $bright = ($c.R + $c.G + $c.B) / 3.0
        if ($bright -gt 45) {
            Write-Host "Y=${y}: R=$($c.R) G=$($c.G) B=$($c.B) (Bright: $([int]$bright))"
        }
    }
}

$bmp.Dispose()
