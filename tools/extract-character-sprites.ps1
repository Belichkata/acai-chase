$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$sourcePath = "C:\Users\belic\Pictures\Screenshots\Screenshot 2026-05-23 181321.png"
$outputDir = Join-Path $PSScriptRoot "..\public\sprites\cortis"
[System.IO.Directory]::CreateDirectory([System.IO.Path]::GetFullPath($outputDir)) | Out-Null

$bitmap = [System.Drawing.Bitmap]::new($sourcePath)

$targets = @(
  @{ Name = "char-green"; Rect = [System.Drawing.Rectangle]::new(40, 24, 88, 112) }
  @{ Name = "char-cross"; Rect = [System.Drawing.Rectangle]::new(126, 24, 92, 112) }
  @{ Name = "char-blue"; Rect = [System.Drawing.Rectangle]::new(18, 144, 96, 112) }
  @{ Name = "char-orange"; Rect = [System.Drawing.Rectangle]::new(100, 144, 98, 112) }
  @{ Name = "char-hood"; Rect = [System.Drawing.Rectangle]::new(182, 144, 100, 112) }
)

function Get-BackgroundColor([System.Drawing.Bitmap]$crop) {
  $counts = @{}

  for ($x = 0; $x -lt $crop.Width; $x += 1) {
    foreach ($y in @(0, ($crop.Height - 1))) {
      $pixel = $crop.GetPixel($x, $y)
      if (($pixel.R + $pixel.G + $pixel.B) -lt 45) {
        continue
      }

      $key = "$($pixel.R),$($pixel.G),$($pixel.B)"
      if (-not $counts.ContainsKey($key)) {
        $counts[$key] = 0
      }
      $counts[$key] += 1
    }
  }

  for ($y = 1; $y -lt ($crop.Height - 1); $y += 1) {
    foreach ($x in @(0, ($crop.Width - 1))) {
      $pixel = $crop.GetPixel($x, $y)
      if (($pixel.R + $pixel.G + $pixel.B) -lt 45) {
        continue
      }

      $key = "$($pixel.R),$($pixel.G),$($pixel.B)"
      if (-not $counts.ContainsKey($key)) {
        $counts[$key] = 0
      }
      $counts[$key] += 1
    }
  }

  $winner = $counts.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 1
  if (-not $winner) {
    return [System.Drawing.Color]::FromArgb(255, 207, 19, 51)
  }

  $parts = $winner.Key.Split(",")
  return [System.Drawing.Color]::FromArgb(255, [int]$parts[0], [int]$parts[1], [int]$parts[2])
}

function Is-BackgroundPixel([System.Drawing.Color]$pixel, [System.Drawing.Color]$bg) {
  $distance = [Math]::Abs($pixel.R - $bg.R) + [Math]::Abs($pixel.G - $bg.G) + [Math]::Abs($pixel.B - $bg.B)
  return $distance -le 18
}

function Enqueue-IfBackground(
  [System.Collections.Generic.Queue[System.Drawing.Point]]$queue,
  [bool[,]]$visited,
  [System.Drawing.Bitmap]$crop,
  [System.Drawing.Color]$bg,
  [int]$x,
  [int]$y
) {
  if ($x -lt 0 -or $y -lt 0 -or $x -ge $crop.Width -or $y -ge $crop.Height) {
    return
  }

  if ($visited[$x, $y]) {
    return
  }

  $visited[$x, $y] = $true
  $pixel = $crop.GetPixel($x, $y)
  if (-not (Is-BackgroundPixel $pixel $bg)) {
    return
  }

  $queue.Enqueue([System.Drawing.Point]::new($x, $y))
}

function Enqueue-IfOpaque(
  [System.Collections.Generic.Queue[System.Drawing.Point]]$queue,
  [bool[,]]$visited,
  [System.Drawing.Bitmap]$crop,
  [int]$x,
  [int]$y
) {
  if ($x -lt 0 -or $y -lt 0 -or $x -ge $crop.Width -or $y -ge $crop.Height) {
    return
  }

  if ($visited[$x, $y]) {
    return
  }

  $pixel = $crop.GetPixel($x, $y)
  if ($pixel.A -eq 0) {
    $visited[$x, $y] = $true
    return
  }

  $visited[$x, $y] = $true
  $queue.Enqueue([System.Drawing.Point]::new($x, $y))
}

foreach ($target in $targets) {
  $crop = [System.Drawing.Bitmap]::new($target.Rect.Width, $target.Rect.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($crop)
  $graphics.DrawImage($bitmap, [System.Drawing.Rectangle]::new(0, 0, $target.Rect.Width, $target.Rect.Height), $target.Rect, [System.Drawing.GraphicsUnit]::Pixel)
  $graphics.Dispose()

  $background = Get-BackgroundColor $crop
  $visited = New-Object "bool[,]" $crop.Width, $crop.Height
  $queue = [System.Collections.Generic.Queue[System.Drawing.Point]]::new()

  for ($x = 0; $x -lt $crop.Width; $x += 1) {
    Enqueue-IfBackground $queue $visited $crop $background $x 0
    Enqueue-IfBackground $queue $visited $crop $background $x ($crop.Height - 1)
  }

  for ($y = 1; $y -lt ($crop.Height - 1); $y += 1) {
    Enqueue-IfBackground $queue $visited $crop $background 0 $y
    Enqueue-IfBackground $queue $visited $crop $background ($crop.Width - 1) $y
  }

  while ($queue.Count -gt 0) {
    $point = $queue.Dequeue()
    $crop.SetPixel($point.X, $point.Y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))

    Enqueue-IfBackground $queue $visited $crop $background ($point.X - 1) $point.Y
    Enqueue-IfBackground $queue $visited $crop $background ($point.X + 1) $point.Y
    Enqueue-IfBackground $queue $visited $crop $background $point.X ($point.Y - 1)
    Enqueue-IfBackground $queue $visited $crop $background $point.X ($point.Y + 1)
  }

  $componentVisited = New-Object "bool[,]" $crop.Width, $crop.Height
  $largestComponent = [System.Collections.Generic.List[System.Drawing.Point]]::new()

  for ($y = 0; $y -lt $crop.Height; $y += 1) {
    for ($x = 0; $x -lt $crop.Width; $x += 1) {
      if ($componentVisited[$x, $y]) {
        continue
      }

      $pixel = $crop.GetPixel($x, $y)
      if ($pixel.A -eq 0) {
        $componentVisited[$x, $y] = $true
        continue
      }

      $componentQueue = [System.Collections.Generic.Queue[System.Drawing.Point]]::new()
      $componentPoints = [System.Collections.Generic.List[System.Drawing.Point]]::new()
      Enqueue-IfOpaque $componentQueue $componentVisited $crop $x $y

      while ($componentQueue.Count -gt 0) {
        $componentPoint = $componentQueue.Dequeue()
        $componentPoints.Add($componentPoint)

        Enqueue-IfOpaque $componentQueue $componentVisited $crop ($componentPoint.X - 1) $componentPoint.Y
        Enqueue-IfOpaque $componentQueue $componentVisited $crop ($componentPoint.X + 1) $componentPoint.Y
        Enqueue-IfOpaque $componentQueue $componentVisited $crop $componentPoint.X ($componentPoint.Y - 1)
        Enqueue-IfOpaque $componentQueue $componentVisited $crop $componentPoint.X ($componentPoint.Y + 1)
      }

      if ($componentPoints.Count -gt $largestComponent.Count) {
        $largestComponent = $componentPoints
      }
    }
  }

  $keepMask = New-Object "bool[,]" $crop.Width, $crop.Height
  foreach ($point in $largestComponent) {
    $keepMask[$point.X, $point.Y] = $true
  }

  for ($y = 0; $y -lt $crop.Height; $y += 1) {
    for ($x = 0; $x -lt $crop.Width; $x += 1) {
      $pixel = $crop.GetPixel($x, $y)
      if ($pixel.A -gt 0 -and -not $keepMask[$x, $y]) {
        $crop.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
      }
    }
  }

  $destination = Join-Path $outputDir "$($target.Name).png"
  $crop.Save($destination, [System.Drawing.Imaging.ImageFormat]::Png)
  $crop.Dispose()
}

$bitmap.Dispose()
