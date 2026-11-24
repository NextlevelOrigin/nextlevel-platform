<#
  Abre o dia de trabalho no NextLevel Commerce.
  Rode assim (na pasta do projeto):
    powershell -ExecutionPolicy Bypass -File scripts\iniciar-dia.ps1
  O que ele faz: atualiza a cópia, mostra o que está pendente, quantas publicações
  já foram hoje e se a verificação automática (montagem no Render) está verde.
  Ele NÃO publica nada e NÃO altera arquivos.
#>
[CmdletBinding()]
param([string]$Branch = 'claude/wonderful-cannon-5o38v5')

. "$PSScriptRoot\comum.ps1"
$raiz = Get-RaizProjeto
Set-Location $raiz

Write-Titulo 'Abrindo o dia — NextLevel Commerce'
Write-Host ('Pasta: ' + $raiz)

$atual = Invoke-Comando git @('rev-parse', '--abbrev-ref', 'HEAD')
if ($atual.Codigo -ne 0) { Write-Falha 'Esta pasta não parece um projeto Git.'; exit 1 }
if ($atual.Saida -ne $Branch) {
  Write-Aviso ('Você está na branch ' + $atual.Saida + ', não na de publicação (' + $Branch + ').')
} else {
  Write-Ok ('Branch de publicação: ' + $Branch)
}

Write-Titulo '1. Atualizando a cópia'
$pull = Invoke-Comando git @('pull', '--rebase', 'origin', $Branch)
if ($pull.Codigo -eq 0) { Write-Ok 'Cópia atualizada.' }
else {
  Write-Aviso 'Não consegui atualizar sozinho. Isto costuma ser alteração local sem commit.'
  Write-Host $pull.Saida
}

Write-Titulo '2. O que está pendente nesta cópia'
$st = Invoke-Comando git @('status', '--short')
$linhas = @()
if (-not [string]::IsNullOrWhiteSpace($st.Saida)) { $linhas = @($st.Saida -split "`n") }
if ($linhas.Count -eq 0) {
  Write-Ok 'Nada pendente: a cópia está limpa.'
} else {
  Write-Host ('Arquivos mexidos e ainda não commitados: ' + $linhas.Count)
  $linhas | Select-Object -First 15 | ForEach-Object { Write-Host ('  ' + $_) }
  if ($linhas.Count -gt 15) { Write-Host ('  ... e mais ' + ($linhas.Count - 15) + '.') }
}

Write-Titulo '3. Publicações de hoje (cada uma publica no Render e custa minutos)'
Mostrar-Publicacoes $Branch

Write-Titulo '4. Verificação automática (a montagem no Render)'
Mostrar-CI $Branch

Write-Titulo 'Resumo e próximo passo'
$ci = Get-CI -Branch $Branch
$cota = Get-EstadoPublicacao -Branch $Branch

if ($ci.Estado -eq 'failure') {
  Write-Falha 'Prioridade número 1: deixar a verificação verde (consertar os testes que estão falhando).'
  Write-Host '  Enquanto ela estiver vermelha, nenhuma publicação é segura.'
  Write-Host '  Peça: "conserta a verificação automática".'
} elseif ($ci.Estado -eq 'success') {
  Write-Ok 'A verificação está verde: dá para seguir com o próximo trabalho.'
} else {
  Write-Aviso 'Não deu para saber o estado da verificação. Peça: "como está a verificação?".'
}

if ($linhas.Count -gt 0) {
  Write-Host ('Há ' + $linhas.Count + ' arquivo(s) mexido(s) nesta cópia. Peça: "termina e publica esta mudança".')
}
if ($cota -and -not $cota.passou) {
  Write-Aviso ('Cota do dia usada: ' + $cota.publicacoes + ' de ' + $cota.limite + ' publicações. Não publique mais hoje sem autorizar.')
}
Write-Host ''
