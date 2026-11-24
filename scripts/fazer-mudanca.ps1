<#
  Cria uma cópia isolada do projeto (worktree) para mexer em algo sem risco de
  quebrar o que está publicado:
    powershell -ExecutionPolicy Bypass -File scripts\fazer-mudanca.ps1 -Nome "ajuste no tema do Luis"
  A cópia nasce numa pasta nova ao lado do projeto (nextlevel-<assunto>) e numa
  branch própria. Nada é publicado: só quando você pedir e a mudança for aprovada.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$Nome,
  [string]$Branch = '',
  [switch]$SemInstalar,
  [switch]$SemConfirmacao
)

. "$PSScriptRoot\comum.ps1"
$raiz = Get-RaizProjeto
Set-Location $raiz

$slug = Get-Slug $Nome
if ([string]::IsNullOrWhiteSpace($slug)) { Write-Falha 'Dê um nome simples para a mudança.'; exit 1 }
$destino = Join-Path (Split-Path -Parent $raiz) ('nextlevel-' + $slug)
if ([string]::IsNullOrWhiteSpace($Branch)) { $Branch = 'mudanca/' + $slug }

Write-Titulo 'Nova cópia de trabalho (worktree)'
$base = Invoke-Comando git @('rev-parse', '--abbrev-ref', 'HEAD')
Write-Host ('Pasta nova: ' + $destino)
Write-Host ('Branch nova: ' + $Branch + ' (nascendo de ' + $base.Saida + ')')

if (Test-Path -LiteralPath $destino) { Write-Falha 'Essa pasta já existe. Escolha outro nome.'; exit 1 }
$existeBranch = Invoke-Comando git @('rev-parse', '--verify', '--quiet', ('refs/heads/' + $Branch))
if ($existeBranch.Codigo -eq 0) { Write-Falha ('A branch ' + $Branch + ' já existe. Escolha outro nome ou informe -Branch.'); exit 1 }

if (-not $SemConfirmacao) {
  $resposta = Read-Host 'Confirma a criação desta cópia? (s/n)'
  if ($resposta -notmatch '^[sSyY]') { Write-Aviso 'Cancelado.'; exit 0 }
}

$criar = Invoke-Comando git @('worktree', 'add', '-b', $Branch, $destino, $base.Saida)
if ($criar.Codigo -ne 0) { Write-Falha 'Não consegui criar a cópia.'; Write-Host $criar.Saida; exit 1 }
Write-Ok 'Cópia criada.'

if (-not $SemInstalar) {
  Write-Host 'Instalando as dependências na cópia nova (pode demorar)…'
  Push-Location $destino
  $ci = Invoke-Comando npm @('ci')
  Pop-Location
  if ($ci.Codigo -ne 0) { Write-Aviso 'A instalação falhou. A cópia existe, mas talvez precise instalar depois.'; Write-Host $ci.Saida }
  else { Write-Ok 'Dependências instaladas.' }
}

Write-Titulo 'Como usar'
Write-Host ('Abra a pasta no VS Code:  File > Open Folder > ' + $destino)
Write-Host 'No Agent Manager, crie uma sessão nessa pasta e peça o trabalho.'
Write-Host ('Quando a mudança estiver pronta e aprovada, una à publicação com: git pull --rebase origin mudanca/' + $slug)
Write-Host 'Para apagar a cópia depois:  git worktree remove "' + $destino + '"'
Write-Host ''
