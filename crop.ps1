[Reflection.Assembly]::LoadWithPartialName('System.Drawing') | Out-Null
$src = 'C:\Informacion David\Desarrollo\salon_keidy\assets\design_reference.png'
$img = [System.Drawing.Bitmap]::FromFile($src)
$w = $img.Width
$h = $img.Height

function CropIt([double]$x, [double]$y, [double]$cw, [double]$ch, [string]$outPath) {
    $rect = New-Object System.Drawing.Rectangle([int]$x, [int]$y, [int]$cw, [int]$ch)
    $bmp = $img.Clone($rect, $img.PixelFormat)
    $bmp.Save($outPath)
    $bmp.Dispose()
}

CropIt 0 ($h * 0.05) ($w * 0.50) ($h * 0.25) 'C:\Informacion David\Desarrollo\salon_keidy\assets\hero_art.png'
CropIt ($w * 0.04) ($h * 0.505) ($w * 0.22) ($h * 0.135) 'C:\Informacion David\Desarrollo\salon_keidy\assets\nail1.png'
CropIt ($w * 0.27) ($h * 0.505) ($w * 0.22) ($h * 0.135) 'C:\Informacion David\Desarrollo\salon_keidy\assets\nail2.png'
CropIt ($w * 0.50) ($h * 0.505) ($w * 0.22) ($h * 0.135) 'C:\Informacion David\Desarrollo\salon_keidy\assets\nail3.png'
CropIt ($w * 0.73) ($h * 0.505) ($w * 0.22) ($h * 0.135) 'C:\Informacion David\Desarrollo\salon_keidy\assets\nail4.png'
CropIt ($w * 0.04) ($h * 0.68) ($w * 0.46) ($h * 0.125) 'C:\Informacion David\Desarrollo\salon_keidy\assets\salon.png'
CropIt ($w * 0.73) ($h * 0.90) ($w * 0.14) ($h * 0.06) 'C:\Informacion David\Desarrollo\salon_keidy\assets\map.png'

$img.Dispose()
Write-Host "DONE_CROPPING"
