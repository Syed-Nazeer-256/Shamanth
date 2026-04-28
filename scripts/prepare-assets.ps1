# GLB Asset Preparation Script
# Run this ONCE before deploying to compress all GLBs

$ErrorActionPreference = "Stop"
$SourceDir = "S:\GLB Modules"
$OutputDir = "S:\GLB Modules\portfolio\public\models"

Write-Host "=== GLB Showcase — Asset Preparation ===" -ForegroundColor Cyan
Write-Host ""

# Create output directory
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null

# Install gltf-transform CLI if not present
if (-not (Get-Command "gltf-transform" -ErrorAction SilentlyContinue)) {
    Write-Host "Installing @gltf-transform/cli..." -ForegroundColor Yellow
    npm install -g @gltf-transform/cli
}

# ─── Step 1: Extract ZIPs ───────────────────────────────────────────────
Write-Host "Step 1: Extracting ZIP archives..." -ForegroundColor Green
$zips = @(
    @{ zip = "3d-cartoon-earth-pack-2026-01-28-02-48-13-utc.zip"; outName = "earth.glb" },
    @{ zip = "orange-bicycle-with-blue-accents-2026-02-08-23-41-53-utc.zip"; outName = "bicycle.glb" },
    @{ zip = "white-airplane-with-four-engines-2026-02-09-00-26-16-utc.zip"; outName = "airplane.glb" },
    @{ zip = "travel-character-illustration-2026-02-09-03-43-47-utc.zip"; outName = "travel_character.glb" }
)

foreach ($z in $zips) {
    $zipPath = Join-Path $SourceDir $z.zip
    $extractDir = Join-Path $env:TEMP "glb_extract_$([System.IO.Path]::GetFileNameWithoutExtension($z.zip))"

    if (Test-Path $zipPath) {
        Write-Host "  Extracting $($z.zip)..." -ForegroundColor Gray
        Expand-Archive -Path $zipPath -DestinationPath $extractDir -Force

        # Find the first .glb in the extracted folder
        $glbFile = Get-ChildItem -Path $extractDir -Recurse -Filter "*.glb" | Select-Object -First 1
        if ($glbFile) {
            Write-Host "  Found: $($glbFile.FullName) to $($z.outName)" -ForegroundColor Gray
            Copy-Item $glbFile.FullName -Destination (Join-Path $SourceDir $z.outName) -Force
        } else {
            Write-Host "  WARNING: No .glb found in $($z.zip)" -ForegroundColor Red
        }
    } else {
        Write-Host "  WARNING: ZIP not found: $($z.zip)" -ForegroundColor Red
    }
}

# ─── Step 2: Draco Compress all GLBs ────────────────────────────────────
Write-Host ""
Write-Host "Step 2: Draco compressing GLBs..." -ForegroundColor Green

$glbFiles = @(
    "spy-hypersport.glb",
    "2025_mclaren_w1.glb",
    "f1_2022_generic.glb",
    "mclaren_f1_gtr_longtail__www.vecarz.com.glb",
    "mclaren_f1.glb",
    "batman_animation.glb",
    "batman_ben_affleck_from_the_flash_2023.glb",
    "superman_henry_cavill_batman_vs_superman_model.glb",
    "batman_v_superman_batmobile.glb",
    "batman_v_superman_-_character_collage.glb",
    "iron-man-with_no_rig.glb",
    "earth.glb",
    "airplane.glb",
    "travel_character.glb",
    "akira_guy_on_motorcycle_animated.glb",
    "bicycle.glb",
    "family_guy_characters.glb",
    "peter-griffin.glb",
    "peter_griffin.glb",
    "fortnite_x_family_guy_peter_griffin_skin.glb"
)

$totalBefore = 0
$totalAfter = 0

foreach ($file in $glbFiles) {
    $inputPath = Join-Path $SourceDir $file
    $outputPath = Join-Path $OutputDir $file

    if (Test-Path $inputPath) {
        $sizeBefore = (Get-Item $inputPath).Length
        $totalBefore += $sizeBefore

        Write-Host "  Compressing $file ($([math]::Round($sizeBefore/1MB, 1)) MB)..." -ForegroundColor Gray

        try {
            # Use gltf-transform compress with Draco
            & gltf-transform optimize $inputPath $outputPath --compress draco 2>&1 | Out-Null
            if (-not (Test-Path $outputPath)) {
                # Fallback: just copy
                Copy-Item $inputPath $outputPath -Force
            }
        } catch {
            Write-Host "    Compression failed, copying as-is..." -ForegroundColor Yellow
            Copy-Item $inputPath $outputPath -Force
        }

        if (Test-Path $outputPath) {
            $sizeAfter = (Get-Item $outputPath).Length
            $totalAfter += $sizeAfter
            $saving = [math]::Round((1 - $sizeAfter / $sizeBefore) * 100, 0)
            Write-Host "    Result: $([math]::Round($sizeAfter/1MB, 1)) MB ($saving percent saved)" -ForegroundColor Green
        }
    } else {
        Write-Host "  SKIP: $file not found" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "=== Summary ===" -ForegroundColor Cyan
Write-Host "Total before: $([math]::Round($totalBefore/1MB, 0)) MB"
Write-Host "Total after:  $([math]::Round($totalAfter/1MB, 0)) MB"
if ($totalBefore -gt 0) {
    Write-Host "Overall saving: $([math]::Round((1 - $totalAfter/$totalBefore)*100, 0))%"
}
Write-Host ""
Write-Host "All models ready in: $OutputDir" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Review models in public/models/"
Write-Host "  2. Run: npm run dev"
Write-Host "  3. When ready to deploy, upload models/ to Cloudflare R2"
Write-Host "  4. Set VITE_R2_BASE_URL in your .env"
