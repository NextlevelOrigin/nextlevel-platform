<#
  Mostra como está o projeto agora, em português simples:
    powershell -ExecutionPolicy Bypass -File scripts\ver-estado.ps1
  Não altera nada e não publica nada.
#>
[CmdletBinding()]
param([string]$Branch = 'claude/wonderful-cannon-5o38v5')

. "$PSScriptRoot\comum.ps1"
Set-Location (Get-RaizProjeto)

Write-Titulo 'Estado do NextLevel Commerce'

$atual = Invoke-Comando git @('rev-parse', '--abbrev-ref', 'HEAD')
$ultimo = Invoke-Comando git @('log', '-1', '--pretty=%h %s (%cr)')
$remoto = Invoke-Comando git @('rev-list', '--left-right', '--count', "origin/$Branch...HEAD")

Write-Host ('Branch: ' + $atual.Saida)
Write-Host ('Último envio na cópia: ' + $ultimo.Saida)
if ($remoto.Codigo -eq 0 -and -not [string]::IsNullOrWhiteSpace($remoto.Saida)) {
  $partes = $remoto.Saida -split "\s+"
  if ($partes.Count -ge 2) {
    Write-Host ('Comparado com o servidor: ' + $partes[1] + ' envio(s) à frente, ' + $partes[0] + ' atrás.')
  }
}

Write-Titulo 'Publicações de código hoje'
Mostrar-Publicacoes $Branch

Write-Titulo 'Verificação automática'
Mostrar-CI $Branch

Write-Titulo 'Cópias de trabalho (worktrees) nesta máquina'
$wt = Invoke-Comando git @('worktree', 'list')
if ($wt.Codigo -eq 0) {
  @($wt.Saida -split "`n") | Where-Object { -not [string]::IsNullOrWhiteSpace($_) } | ForEach-Object { Write-Host ('  ' + $_) }
} else {
  Write-Aviso 'Não consegui listar as cópias.'
}

Write-Titulo 'O que está pendente nesta cópia'
$st = Invoke-Comando git @('status', '--short')
if ([string]::IsNullOrWhiteSpace($st.Saida)) { Write-Ok 'Nada pendente.' }
else { @($st.Saida -split "`n") | ForEach-Object { Write-Host ('  ' + $_) } }
Write-Host ''
