Add-Type -AssemblyName System.Drawing

# BADDIES split & banner: high-fashion sneaker aesthetic
$srcBaddies = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\products\samba-og-009-1.jpg"
$destBaddiesSplit = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\editorial\baddies-split.jpg"
$destBaddiesBanner = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\editorial\baddies-banner.jpg"

Copy-Item $srcBaddies $destBaddiesSplit
Copy-Item $srcBaddies $destBaddiesBanner
Write-Host "Prepared Baddies editorial photography"

# BROSKI split & banner: bold heavyweight retro basketball icon
$srcBroski = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\products\aj3-retro-016-1.jpg"
$destBroskiSplit = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\editorial\broski-split.jpg"
$destBroskiBanner = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\editorial\broski-banner.jpg"

Copy-Item $srcBroski $destBroskiSplit
Copy-Item $srcBroski $destBroskiBanner
Write-Host "Prepared Broski editorial photography"
