# Crops the source photo to a 4:5 portrait centred on the subject,
# applies a mild contrast/brightness lift, and writes a web-sized JPEG.
Add-Type -AssemblyName System.Drawing

$src = "c:\Prakriti\profile_builder\shared image.jfif"
$outDir = "c:\Prakriti\profile_builder\public"
$out = Join-Path $outDir "prakriti.jpg"

if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$img = [System.Drawing.Image]::FromFile($src)

# Crop window in source pixels (source is 1744 x 2320).
$cropX = 470
$cropY = 878
$cropW = 1000
$cropH = 1250

$destW = 800
$destH = 1000

$bmp = New-Object System.Drawing.Bitmap($destW, $destH)
$bmp.SetResolution(144, 144)

$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

# Midpoint-preserving contrast (c) with a small brightness lift (b).
$c = 1.10
$b = 0.03
$t = ((1 - $c) / 2) + $b

$matrix = New-Object System.Drawing.Imaging.ColorMatrix
$matrix.Matrix00 = $c
$matrix.Matrix11 = $c
$matrix.Matrix22 = $c
$matrix.Matrix33 = 1.0
$matrix.Matrix40 = $t
$matrix.Matrix41 = $t
$matrix.Matrix42 = $t
$matrix.Matrix44 = 1.0

$attrs = New-Object System.Drawing.Imaging.ImageAttributes
$attrs.SetColorMatrix($matrix)

$destRect = New-Object System.Drawing.Rectangle(0, 0, $destW, $destH)
$g.DrawImage($img, $destRect, $cropX, $cropY, $cropW, $cropH, [System.Drawing.GraphicsUnit]::Pixel, $attrs)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 90L)

$bmp.Save($out, $codec, $encParams)

$g.Dispose(); $bmp.Dispose(); $img.Dispose(); $attrs.Dispose()

Write-Host ("SAVED " + $out + " (" + (Get-Item $out).Length + " bytes)")
