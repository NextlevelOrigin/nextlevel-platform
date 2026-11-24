# Automação do dia a dia (guia do dono)

Este guia é para você, sem termos técnicos. Ele mostra **4 comandos** que resolvem quase tudo e explica o que continua dependendo de você.

## O chefe de gabinete

O Kilo deste projeto tem um agente fixo chamado **chefe de gabinete** (`chefe-de-gabinete`), que já é o agente padrão. Ele:

- fala português simples, sem jargão;
- decide o que vem primeiro e executa;
- leva a você só o que é decisão sua (aprovar visual, autorizar publicação, decidir regra de negócio);
- não trava esperando você saber de tecnologia.

Se ele perder o fio da conversa, basta dizer: **"você é meu chefe de gabinete"**.

## Os 4 comandos

Abra o terminal do VS Code (`Ctrl + '`) e cole a linha. Sempre com a pasta do projeto aberta.

### 1. Abrir o dia

```powershell
powershell -ExecutionPolicy Bypass -File scripts\iniciar-dia.ps1
```

Atualiza a cópia, mostra o que ficou pendente, quantas publicações já foram hoje (de 3) e se a montagem no Render está verde ou vermelha. **Não altera nada e não publica nada.**

### 2. Ver como está (a qualquer hora)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\ver-estado.ps1
```

Retrato rápido: branch, último envio, publicações de hoje, verificação automática e cópias de trabalho.

### 3. Publicar com segurança

```powershell
powershell -ExecutionPolicy Bypass -File scripts\publicar-seguro.ps1 "o que esta mudança faz"
```

Ele confere a cota do dia, atualiza a cópia, junta as mudanças, roda tipos, estilo e testes, faz o commit e só então envia. **Se qualquer verificação falhar, ele para e não publica.** Antes de enviar, ele mostra o que vai e pede sua confirmação (`s` ou `n`).

Opções:

| Opção | Para quê |
|---|---|
| `-SoDocumentos` | envio só de documento: não publica no Render e não gasta minutos |
| `-Completo` | roda a bateria completa de testes (bem mais lento, cerca de 30 minutos) |
| `-Forcar` | passa por cima da cota de 3 publicações do dia — só com sua autorização |

### 4. Mexer sem risco (cópia isolada)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\fazer-mudanca.ps1 -Nome "ajuste no tema do Luis"
```

Cria uma pasta nova ao lado do projeto, com uma branch própria, para mexer sem risco de quebrar o que está no ar. Nada é publicado. Quando você aprovar, o trabalho é unido à branch de publicação.

## O que mudou nas travas automáticas

- O gancho `.githooks/pre-push` agora **também confere a cota do dia**: se as 3 publicações já foram usadas, o envio é barrado (a não ser com autorização, usando `NEXTLEVEL_IGNORAR_LIMITE=1`).
- Continua barrando push com erro de tipo ou de estilo, e continua impedindo que uma cópia de trabalho visual publique por engano.
- Quem conta as publicações é `scripts/contador-publicacoes.mjs`, que olha o histórico real da branch de publicação no GitHub (com reserva pelo histórico local, se estiver sem rede).

## Agentes que trabalham sozinhos

| Agente | O que faz |
|---|---|
| `chefe-de-gabinete` | o dia a dia: decide, executa e reporta em português simples |
| `engenheiro-nextlevel` | código, testes, commits e publicações |
| `visual-nextlevel` | telas, componentes, cores e layout |
| `qa-nextlevel` | testes, tipos, estilo, acessibilidade e montagem |
| `corretor-de-testes` | conserta teste que está falhando, sem apagar nem afrouxar nada |
| `gerador-de-migracao` | cuida da estrutura do banco (Drizzle) e das migrações |
| `registrador-de-decisao` | registra a decisão nova no histórico oficial do projeto |
| `revisor-visual` | tira print real da tela e confere acessibilidade |

Os procedimentos (retomar, publicar, encerrar, portão de publicação, qualidade visual, migração, abrir o dia) estão em `.kilo/skills/` e os atalhos de conversa em `.kilo/commands/`.

## O que continua dependendo de você

- **Aprovar o visual** de uma tela nova: olhar o print e dizer "ok".
- **Autorizar publicação**: cada envio publica no Render e custa minutos pagos (máximo 3 publicações de código por dia).
- **Decidir se uma regra de negócio mudou**: isso é do negócio, não do código.
- **Segredos**: nunca no chat. Senhas e chaves ficam no painel do Render ou no campo do conector.

## Se alguma coisa der errado

- "O envio foi barrado": a mensagem diz o motivo (cota do dia, erro de tipo, erro de estilo ou teste falhando). Nada se perde; o commit fica na cópia local.
- "A verificação está vermelha": peça **"conserta a verificação automática"** — o `corretor-de-testes` assume.
- "Perdi o histórico da conversa": o histórico fica registrado no banco do Kilo nesta máquina (`~/.local/share/kilo/kilo.db`). Peça para recuperar que o agente exporta em português.
