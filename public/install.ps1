# Khong dau: Windows PowerShell 5.1 doc sai UTF-8 khi tai bang irm.
# Cai phan mem cua VN 360plus tren Windows (PowerShell):
#   $env:VN360_APP='retro-browser'; irm https://vn360plus.com/install.ps1 | iex
# Tai tep, kiem ma SHA-256 roi chay bo cai.
& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

    $app = $env:VN360_APP
    $suffix = @{ 'buzz-messenger' = 'win-x64-setup.exe'; 'retro-browser' = 'x64-setup.exe' }["$app"]
    if (-not $suffix) { throw "Chon phan mem truoc: `$env:VN360_APP='buzz-messenger' hoac 'retro-browser'" }

    $site = if ($env:VN360_BASE) { $env:VN360_BASE } else { 'https://vn360plus.com' }
    $base = "$site/storage/downloads/$app"
    $tmp = Join-Path ([IO.Path]::GetTempPath()) ([IO.Path]::GetRandomFileName())
    New-Item -ItemType Directory -Path $tmp | Out-Null
    try {
        Invoke-WebRequest -UseBasicParsing "$base/SHA256SUMS" -OutFile "$tmp\SHA256SUMS"
        $line = Get-Content "$tmp\SHA256SUMS" | Where-Object { $_.EndsWith($suffix) } | Select-Object -First 1
        if (-not $line) { throw "May chu chua co tep $suffix." }
        $sha, $path = $line -split '\s+', 2
        $file = Join-Path $tmp (Split-Path $path -Leaf)
        Write-Host "Dang tai $(Split-Path $file -Leaf) ..."
        Invoke-WebRequest -UseBasicParsing "$base/$path" -OutFile $file
        if ((Get-FileHash $file -Algorithm SHA256).Hash -ne $sha) { throw 'Ma SHA-256 khong khop, da huy cai dat.' }
        Write-Host 'Dang mo bo cai ...'
        Start-Process -FilePath $file -Wait
        Write-Host 'Xong.'
    }
    finally {
        Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
    }
}
