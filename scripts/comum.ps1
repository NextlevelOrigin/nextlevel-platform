<#
  Funções comuns dos scripts de automação do NextLevel Commerce (Windows PowerShell 5.1).
  Não rode este arquivo sozinho: ele é carregado pelos outros com ". "$PSScriptRoot\comum.ps1".
  Tudo aqui fala português simples, para o dono ler sem conhecimento técnico.
#>

$script:BranchPublicacao = 'claude/wonderful-cannon-5o38v5'

function Get-RaizProjeto {
  # A raiz do projeto é a pasta acima de "scripts".
  return (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
}

function Write-Titulo([string]$Texto) {
  Write-Host ''
  Write-Host ('=== ' + $Texto + ' ===') -ForegroundColor Cyan
}

function Write-Ok([string]$Texto) { Write-Host ('[ok] ' + $Texto) -ForegroundColor Green }
function Write-Aviso([string]$Texto) { Write-Host ('[!] ' + $Texto) -ForegroundColor Yellow }
function Write-Falha([string]$Texto) { Write-Host ('[x] ' + $Texto) -ForegroundColor Red }

function Invoke-Comando {
  # Roda um programa e devolve a saída e o código de saída, sem derrubar o script.
  param([string]$Programa, [string[]]$Argumentos = @())
  try {
    $saida = & $Programa @Argumentos 2>&1 | Out-String
    $codigo = $LASTEXITCODE
    if ($null -eq $codigo) { $codigo = 0 }
  } catch {
    return [pscustomobject]@{ Saida = $_.Exception.Message; Codigo = -1 }
  }
  return [pscustomobject]@{ Saida = "$saida".Trim(); Codigo = $codigo }
}

function Mostrar-Publicacoes([string]$Branch) {
  $r = Invoke-Comando node @('scripts/contador-publicacoes.mjs', "--branch=$Branch")
  if ($r.Codigo -eq 0) { Write-Host $r.Saida } else { Write-Aviso $r.Saida }
}

function Get-CI {
  # Devolve o estado da última verificação automática: success, failure, in_progress, unknown.
  param([string]$Branch)
  $r = Invoke-Comando gh @('run', 'list', '--branch', $Branch, '--limit', '1', '--json', 'status,conclusion,displayTitle,url')
  if ($r.Codigo -ne 0 -or [string]::IsNullOrWhiteSpace($r.Saida)) {
    return [pscustomobject]@{ Estado = 'unknown'; Titulo = ''; Url = '' }
  }
  try {
    $execucoes = @($r.Saida | ConvertFrom-Json)
  } catch {
    return [pscustomobject]@{ Estado = 'unknown'; Titulo = ''; Url = '' }
  }
  if ($execucoes.Count -eq 0) { return [pscustomobject]@{ Estado = 'unknown'; Titulo = ''; Url = '' } }
  $ultima = $execucoes[0]
  $estado = if ($ultima.status -eq 'completed') { $ultima.conclusion } else { $ultima.status }
  return [pscustomobject]@{ Estado = $estado; Titulo = $ultima.displayTitle; Url = $ultima.url }
}

function Mostrar-CI([string]$Branch) {
  $ci = Get-CI -Branch $Branch
  switch ($ci.Estado) {
    'success' { Write-Ok 'Verificação automática: VERDE (a última montagem passou).' }
    'failure' { Write-Falha 'Verificação automática: VERMELHA (a última montagem falhou).' }
    'in_progress' { Write-Aviso 'Verificação automática: rodando agora.' }
    'queued' { Write-Aviso 'Verificação automática: na fila.' }
    default { Write-Aviso 'Não consegui verificar o estado da montagem (sem rede ou sem gh).' }
  }
  if ($ci.Url) { Write-Host ('  Detalhes: ' + $ci.Url) }
}

function Get-EstadoPublicacao([string]$Branch) {
  $r = Invoke-Comando node @('scripts/contador-publicacoes.mjs', '--json', "--branch=$Branch")
  if ($r.Codigo -ne 0) { return $null }
  try { return ($r.Saida | ConvertFrom-Json) } catch { return $null }
}

function Get-Slug([string]$Texto) {
  # "Ajuste no tema do Luis" -> "ajuste-no-tema-do-luis"
  $normalizado = $Texto.Normalize([Text.NormalizationForm]::FormD)
  $semAcento = -join ($normalizado.ToCharArray() | Where-Object {
      [Globalization.CharUnicodeInfo]::GetUnicodeCategory($_) -ne [Globalization.UnicodeCategory]::NonSpacingMark
    })
  return (($semAcento -replace '[^a-zA-Z0-9]+', '-').Trim('-').ToLower())
}
