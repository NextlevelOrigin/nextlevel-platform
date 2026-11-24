<#
  Publica uma mudança com segurança (para o dono não precisar saber de código):
    powershell -ExecutionPolicy Bypass -File scripts\publicar-seguro.ps1 "conserta o rótulo da tela de lojas"
  Opções:
    -SoDocumentos   marca o envio com [skip render] (não publica no Render, não gasta minutos)
    -Completo       roda a bateria completa de testes (bem mais lento, ~30 min)
    -Forcar         passa por cima da cota de 3 publicações do dia (só com autorização do dono)
    -SemConfirmacao não pergunta nada (use só em automação)
  O que ele faz, em ordem: confere a cota do dia, atualiza a cópia, junta as
  mudanças, roda tipos/estilo/testes, faz o commit e só então envia.
  Se qualquer verificação falhar, ele PARA e não publica.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true, Position = 0)][string]$Mensagem,
  [switch]$SoDocumentos,
  [switch]$Completo,
  [switch]$Forcar,
  [switch]$SemConfirmacao
)

. "$PSScriptRoot\comum.ps1"
$raiz = Get-RaizProjeto
Set-Location $raiz

$Branch = $BranchPublicacao

Write-Titulo 'Publicação segura — NextLevel Commerce'

$atual = Invoke-Comando git @('rev-parse', '--abbrev-ref', 'HEAD')
if ($atual.Saida -ne $Branch) {
  Write-Falha ('Você está na branch ' + $atual.Saida + ', e a publicação é só pela ' + $Branch + '.')
  Write-Host '  Nada foi alterado nem enviado.'
  exit 1
}

# 1. Cota do dia
$cota = Get-EstadoPublicacao -Branch $Branch
if ($cota) {
  Write-Host ('Publicações de código hoje: ' + $cota.publicacoes + ' de ' + $cota.limite + '.')
  if (-not $cota.passou) {
    if (-not $Forcar) {
      Write-Falha 'A cota de publicações de hoje acabou. Nada foi enviado.'
      Write-Host '  Espere o dia seguinte ou peça ao dono para usar -Forcar.'
      exit 1
    }
    Write-Aviso 'Cota estourada, mas seguindo porque você pediu -Forcar.'
  }
}

# 2. Atualiza a cópia antes de juntar as mudanças
Write-Titulo '1. Atualizando a cópia'
$pull = Invoke-Comando git @('pull', '--rebase', 'origin', $Branch)
if ($pull.Codigo -eq 0) { Write-Ok 'Cópia atualizada.' }
else { Write-Falha 'Não consegui atualizar a cópia (conflito?). Nada foi enviado.'; Write-Host $pull.Saida; exit 1 }

# 3. Junta só o que é do projeto (nada de lixo, nada de segredo)
Write-Titulo '2. Separando o que vai ser publicado'
Invoke-Comando git @('add', '-u') | Out-Null
$permitidos = @('src', 'tests', 'e2e', 'drizzle', 'scripts', 'docs', 'public', '.kilo', '.kilocode', '.github', '.githooks',
  'package.json', 'package-lock.json', 'kilo.jsonc', 'AGENTS.md', 'CLAUDE.md', 'README.md', 'next.config.ts', 'tsconfig.json')
foreach ($caminho in $permitidos) {
  if (Test-Path -LiteralPath $caminho) {
    $temMudanca = Invoke-Comando git @('status', '--porcelain', '--', $caminho)
    if (-not [string]::IsNullOrWhiteSpace($temMudanca.Saida)) {
      Invoke-Comando git @('add', '-A', '--', $caminho) | Out-Null
    }
  }
}

$preparados = Invoke-Comando git @('diff', '--cached', '--name-only')
if ([string]::IsNullOrWhiteSpace($preparados.Saida)) {
  Write-Aviso 'Não há nada novo para publicar. Nada foi enviado.'
  exit 0
}
Write-Host 'Vai no envio:'
@($preparados.Saida -split "`n") | ForEach-Object { Write-Host ('  ' + $_) }
if ($SoDocumentos) { Write-Host '  (só documentos: leva [skip render] e não publica no Render)' }

# 4. Confirmação do dono
if (-not $SemConfirmacao) {
  $resposta = Read-Host 'Confirma o envio destas mudanças? (s/n)'
  if ($resposta -notmatch '^[sSyY]') { Write-Aviso 'Cancelado. Nada foi enviado.'; exit 0 }
}

# 5. Tipos, estilo e testes
Write-Titulo '3. Verificando antes de enviar'
Write-Host 'Verificando tipos…'
$tsc = Invoke-Comando npx @('tsc', '--noEmit')
if ($tsc.Codigo -ne 0) { Write-Falha 'Erro de tipos. Nada foi enviado.'; Write-Host $tsc.Saida; exit 1 }
Write-Ok 'Tipos ok.'

Write-Host 'Verificando estilo…'
$eslint = Invoke-Comando npx @('eslint', 'src', 'e2e', 'tests', '--max-warnings=0')
if ($eslint.Codigo -ne 0) { Write-Falha 'Erro de estilo. Nada foi enviado.'; Write-Host $eslint.Saida; exit 1 }
Write-Ok 'Estilo ok.'

$mexeuEmLogica = @($preparados.Saida -split "`n") | Where-Object { $_ -match '^(src|tests|e2e)/' }
if ($mexeuEmLogica.Count -gt 0) {
  if ($Completo) {
    Write-Host 'Rodando a bateria completa de testes (isto demora)…'
    $testes = Invoke-Comando npm @('run', 'test')
  } else {
    Write-Host 'Rodando os testes dos arquivos mexidos…'
    $testes = Invoke-Comando npm @('run', 'test:rapido')
  }
  if ($testes.Codigo -ne 0) {
    Write-Falha 'Teste falhando. Nada foi enviado.'
    Write-Host $testes.Saida
    exit 1
  }
  Write-Ok 'Testes ok.'
} else {
  Write-Host 'Nenhum arquivo de lógica ou teste mudou: pulo os testes.'
}

# 6. Commit e envio
Write-Titulo '4. Gravando e enviando'
$textoCommit = $Mensagem
if ($SoDocumentos) { $textoCommit = ($textoCommit + ' [skip render]').Trim() }
$commit = Invoke-Comando git @('commit', '-m', $textoCommit)
if ($commit.Codigo -ne 0) { Write-Falha 'Não consegui gravar o commit. Nada foi enviado.'; Write-Host $commit.Saida; exit 1 }
Write-Ok 'Commit gravado.'
Write-Host $commit.Saida

if ($Forcar) { $env:NEXTLEVEL_IGNORAR_LIMITE = '1' }
$push = Invoke-Comando git @('push', 'origin', $Branch)
if ($push.Codigo -ne 0) {
  Write-Falha 'O envio falhou ou foi travado por uma verificação.'
  Write-Host $push.Saida
  Write-Host '  O commit já está gravado na sua cópia; nada se perdeu.'
  exit 1
}
Write-Ok 'Enviado. O Render começa a publicar em alguns minutos.'

Write-Titulo 'Como acompanhar'
Mostrar-CI $Branch
Write-Host 'A montagem leva de 3 a 6 minutos. Depois disso, peça: "como está a verificação?".'
Write-Host ''
