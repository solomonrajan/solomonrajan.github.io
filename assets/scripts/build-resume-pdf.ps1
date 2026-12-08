$ErrorActionPreference = 'Stop'

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$resumeHtml = Join-Path $repoRoot 'resume.html'
$outputPdf = Join-Path $repoRoot 'assets\docs\resume.pdf'

$browsers = @(
  'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
  'C:\Program Files\Google\Chrome\Application\chrome.exe'
)
$browser = $browsers | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) {
  throw 'Neither Microsoft Edge nor Google Chrome was found.'
}

$tmpProfile = Join-Path ([System.IO.Path]::GetTempPath()) ("resume-pdf-profile-" + [System.Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmpProfile -Force | Out-Null

try {
  $fileUri = ([System.Uri]$resumeHtml).AbsoluteUri
  $args = @(
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--no-pdf-header-footer',
    "--user-data-dir=`"$tmpProfile`"",
    "--print-to-pdf=`"$outputPdf`"",
    "`"$fileUri`""
  )
  $proc = Start-Process -FilePath $browser -ArgumentList $args -Wait -PassThru
  if ($proc.ExitCode -ne 0 -or -not (Test-Path $outputPdf)) {
    throw "PDF generation failed with exit code $($proc.ExitCode)."
  }
  $size = (Get-Item $outputPdf).Length
  Write-Host "Generated $outputPdf ($size bytes)"
} finally {
  Remove-Item -Path $tmpProfile -Recurse -Force -ErrorAction SilentlyContinue
}
