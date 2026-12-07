# Backup harian database Pulau Pedia (jalankan dari folder root project).
# Usage: powershell -ExecutionPolicy Bypass -File docker\backup.ps1
# Jadwalkan lewat Task Scheduler tiap hari (mis. 21:00).

param(
  [string]$BackupDir = "backup-db"
)

$stamp = Get-Date -Format "yyyy-MM-dd_HHmmss"
$file = Join-Path $BackupDir "pulped_$stamp.sql"

if (-not (Test-Path $BackupDir)) { New-Item -ItemType Directory -Path $BackupDir | Out-Null }

docker exec pulped-db pg_dump -U postgres -d pulped | Out-File -Encoding utf8 $file

if ($LASTEXITCODE -eq 0 -and (Test-Path $file) -and (Get-Item $file).Length -gt 0) {
  Write-Host "OK: $file"
  # Simpan maksimal 14 backup terakhir
  Get-ChildItem "$BackupDir\pulped_*.sql" | Sort-Object LastWriteTime -Descending |
    Select-Object -Skip 14 | Remove-Item -Force
} else {
  Write-Host "GAGAL: backup tidak dihasilkan"
  exit 1
}
