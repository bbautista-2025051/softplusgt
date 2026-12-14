param(
    [string]$ProjectPath = (Split-Path -Parent $PSScriptRoot),
    [string]$Server = "5.222.30.172",
    [string]$User = "root",
    [string]$Password = "HwJbwXXMnhnK",
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

$project = (Resolve-Path -LiteralPath $ProjectPath).Path
$helper = Join-Path $PSScriptRoot "deploy_sitio_2.py"

if (-not (Test-Path -LiteralPath $helper)) {
    throw "No se encontró el helper de despliegue: $helper"
}

if (-not $SkipBuild) {
    Write-Host "Compilando $project ..." -ForegroundColor Cyan
    $npm = Get-Command npm.cmd -ErrorAction SilentlyContinue
    if (-not $npm) {
        $npm = Get-Command npm -ErrorAction SilentlyContinue
    }
    if (-not $npm) {
        $fallback = "C:\Program Files\nodejs\npm.cmd"
        if (Test-Path -LiteralPath $fallback) {
            $npm = Get-Item -LiteralPath $fallback
        } else {
            throw "No se encontró npm. Instala Node.js o agrega npm al PATH."
        }
    }

    Push-Location -LiteralPath $project
    try {
        & $npm.Source run build
        if ($LASTEXITCODE -ne 0) {
            throw "El build falló con código $LASTEXITCODE."
        }
    } finally {
        Pop-Location
    }
}

$python = Get-Command python.exe -ErrorAction SilentlyContinue
if (-not $python) {
    $python = Get-Command python -ErrorAction SilentlyContinue
}
if (-not $python) {
    $fallback = "C:\Python315\python.exe"
    if (Test-Path -LiteralPath $fallback) {
        $python = Get-Item -LiteralPath $fallback
    } else {
        throw "No se encontró Python. Instala Python y paramiko (pip install paramiko)."
    }
}

Write-Host "Publicando en $User@$Server (particion sitio-2 / Cuevas de K'anba) ..." -ForegroundColor Cyan
& $python.Source $helper --project-path $project --server $Server --user $User --password $Password --skip-build
if ($LASTEXITCODE -ne 0) {
    throw "El despliegue falló con código $LASTEXITCODE."
}

Write-Host "Listo: https://softplusgt.5.222.30.172.sslip.io/" -ForegroundColor Green
