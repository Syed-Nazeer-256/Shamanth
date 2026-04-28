# Simple GLB Mover
$SourceDir = "S:\GLB Modules"
$OutputDir = "S:\GLB Modules\portfolio\public\models"

if (!(Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Force -Path $OutputDir
}

$files = @(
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
    "akira_guy_on_motorcycle_animated.glb",
    "family_guy_characters.glb",
    "peter-griffin.glb",
    "peter_griffin.glb",
    "fortnite_x_family_guy_peter_griffin_skin.glb"
)

foreach ($f in $files) {
    $src = Join-Path $SourceDir $f
    $dest = Join-Path $OutputDir $f
    if (Test-Path $src) {
        Write-Host "Copying $f..."
        Copy-Item -Path $src -Destination $dest -Force
    } else {
        Write-Host "Skip $f (not found)"
    }
}

# Handle ZIPs separately by just looking for existing GLBs if they were already extracted
# Or just skip the extraction for this quick fix to get the site running
Write-Host "Done moving basic models."
