# PowerShell script to create basic icon files for PWA
# This creates simple placeholder SVG icons that can be converted to PNG later

$iconSizes = @(72, 96, 128, 144, 152, 192, 384, 512)
$iconsDir = "icons"

# Create SVG template for church icon
$svgTemplate = @"
<svg xmlns="http://www.w3.org/2000/svg" width="{0}" height="{0}" viewBox="0 0 {0} {0}">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0d6efd;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="{0}" height="{0}" fill="url(#grad1)" />
  <circle cx="{1}" cy="{1}" r="{2}" fill="#ffd700" stroke="#ffeb3b" stroke-width="{3}"/>
  <g stroke="#ffd700" stroke-width="{4}" stroke-linecap="round">
    {5}
  </g>
  <text x="{1}" y="{6}" text-anchor="middle" fill="white" font-family="Arial" font-size="{7}" font-weight="bold">{8}</text>
</svg>
"@

Write-Host "Creating PWA icons for World Lighters Church..."

foreach ($size in $iconSizes) {
    $center = $size / 2
    $sunRadius = $size * 0.15
    $rayLength = $size * 0.25
    $strokeWidth = [math]::Max(1, $size * 0.02)
    $rayStroke = [math]::Max(1, $size * 0.015)
    
    # Generate sun rays
    $rays = ""
    for ($i = 0; $i -lt 12; $i++) {
        $angle = $i * 30 * [math]::PI / 180
        $startX = $center + [math]::Cos($angle) * ($sunRadius + $size * 0.05)
        $startY = $center + [math]::Sin($angle) * ($sunRadius + $size * 0.05)
        $endX = $center + [math]::Cos($angle) * $rayLength
        $endY = $center + [math]::Sin($angle) * $rayLength
        
        $rays += "<line x1='$startX' y1='$startY' x2='$endX' y2='$endY'/>"
    }
    
    # Text settings
    $textY = $center + ($size * 0.4)
    $fontSize = [math]::Max(8, $size * 0.08)
    $text = if ($size -ge 192) { "WL" } else { "🌟" }
    
    # Create SVG content
    $svgContent = $svgTemplate -f $size, $center, $sunRadius, $strokeWidth, $rayStroke, $rays, $textY, $fontSize, $text
    
    # Save SVG file (as placeholder for PNG)
    $filename = "$iconsDir\icon-$size" + "x$size.svg"
    $svgContent | Out-File -FilePath $filename -Encoding UTF8
    
    Write-Host "Created: $filename"
}

Write-Host ""
Write-Host "Basic icon files created! To convert to PNG:"
Write-Host "1. Open create-icons.html in your browser"
Write-Host "2. Use the 'Download All Icons' button to get PNG files"
Write-Host "3. Or use an online SVG to PNG converter"
Write-Host "4. Save the PNG files in the icons/ folder with the correct names"