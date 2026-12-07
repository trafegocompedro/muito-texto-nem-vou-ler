# Muito texto, nem vou ler:

Resposta longa do Claude ganha, no final, um resumo de três linhas. No padrão TL;DR das melhores newsletters e e-mails executivos: a conclusão primeiro, o que você precisa decidir antes de tudo, e nada que não esteja na resposta.

*English summary at the end.*

## O que ele faz

Quando a resposta do Claude tem **mais de 3 parágrafos** ou **560 caracteres ou mais** (dois tweets), ela termina com este bloco:

> 👉 **Muito texto, nem vou ler:**
> **Para seguir, escolha entre a opção A (mais rápida) ou B (mais barata).**
> - Status em uma linha, com número, nome ou prazo
> - No máximo 3 bullets, até 15 palavras cada
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>

- **Resposta curta não ganha bloco.** Nada muda nela.
- **O emoji diz o tipo:** 💡 resumo informativo, ✅ tudo certo e nada a fazer, 👉 você precisa decidir, ⚠️ alerta ou risco, 🛑 bloqueio ou erro.
- **Decisão vem antes de tudo.** Se você precisa escolher ou agir, isso aparece em negrito na primeira linha.
- **No app do Claude, o bloco vira um cartão colorido**, legível no tema claro e no escuro. No claude.ai, ele aparece como citação.
- **Modo homem das cavernas** (opcional): a resposta inteira em frases curtas, com números, código e termos técnicos intactos.

## Antes e depois

**Antes.** Você pede ao Claude um relatório do deploy e recebe cinco parágrafos:

> **Visão geral.** O deploy de hoje do site da loja terminou sem problemas. O site entrou no ar às 14h10 e funciona normalmente desde então. (...)
>
> **Build e testes.** O build passou sem falhas. Os 42 testes automatizados passaram e o processo terminou com 0 erros. (...)
>
> **Publicação e monitoramento.** (...) **Desempenho.** O tempo de carregamento caiu de 3,1 s para 1,8 s. (...) **Próximos passos.** (...)

**Depois.** Os mesmos cinco parágrafos, e no final:

> ✅ **Muito texto, nem vou ler:**
> - Site no ar desde 14h10, estável há 2 horas
> - Build aprovado: 42 testes verdes, 0 erros
> - Carregamento caiu de 3,1 s para 1,8 s
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>

A resposta inteira e mais dois exemplos reais estão na pasta [exemplos](exemplos/).

## Como instalar

São três caminhos. Escolha o que combina com o lugar onde você usa o Claude.

| Onde você usa o Claude | Caminho | Configuração fica salva? |
| --- | --- | --- |
| App do Claude no computador, aba **Code** (Claude Code) | **A. Mod** (recomendado) | Sim, entre conversas |
| claude.ai ou o app, aba **Chat** | **B. Skill** | Só até o fim da conversa |
| Qualquer lugar, sem instalar nada | **C. Preferências** | Só até o fim da conversa |

### A. Mod, no app do Claude (aba Code)

Um **mod** (ou *plugin*) é um complemento do Claude Code. Este repositório já é o mod e a lista de onde ele é instalado (o *marketplace*).

1. Abra o app do Claude e entre na aba **Code**.
2. Clique no **+** ao lado da caixa de mensagem.
   *Print sugerido: a caixa de mensagem com o + destacado.*
3. Passe o mouse em **Plugins** e clique em **Gerenciar plugins**.
4. Clique em **Adicionar**, depois em **Adicionar marketplace** e em **Adicionar de um repositório**.
5. Digite `trafegocompedro/muito-texto-nem-vou-ler` e clique em **Usar**, depois em **Sincronizar**.
   *Print sugerido: o campo do repositório preenchido.*
6. Em *muito-texto-nem-vou-ler*, clique em **Adicionar a este computador** e confirme em **Continuar**.
7. Abra uma conversa nova. Pronto: o mod já vem ligado.
8. Para conferir, digite `/tldr status`. A resposta deve ser `ligado · cor neutra · emoji auto · limite 300 · 3 bullets · caverna off`.

**No terminal**, numa sessão do Claude Code:

```
/plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler
```

Responda `y` para adicionar o marketplace e aperte Enter para instalar para o seu usuário. Fora do Claude Code, num terminal comum, o comando é:

```bash
claude plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler
```

### B. Skill, no claude.ai

Uma **skill** é um arquivo de instruções que o Claude lê quando precisa. Aqui ela vem num arquivo `.zip`.

1. Baixe o arquivo [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip): abra o link e clique no botão de download (a seta para baixo, no canto direito).
   *Print sugerido: a página do arquivo no GitHub com o botão de download destacado.*
2. No claude.ai, clique no seu nome (canto inferior esquerdo) e em **Configurações**.
3. Abra **Capacidades** e confira se **Execução de código e criação de arquivos** está ligada. As skills dependem dela.
4. Na seção **Skills**, clique em **Enviar skill** e escolha o `.zip` que você baixou. Não precisa abrir o arquivo.
   *Print sugerido: a seção Skills com o botão de envio.*
5. Ligue a chave da skill **muito-texto-nem-vou-ler**.
6. Abra uma conversa nova e peça algo longo.

Os nomes dos menus podem mudar um pouco conforme a versão do app. Se não achar, procure por "Skills" nas configurações. A skill vale em planos que têm skills liberadas.

### C. Sem instalar nada (Preferências)

1. Abra o arquivo [skill/muito-texto-nem-vou-ler/SKILL.md](skill/muito-texto-nem-vou-ler/SKILL.md) e copie o texto a partir da linha `# Muito texto, nem vou ler:`.
2. No claude.ai, clique no seu nome, em **Configurações** e depois em **Perfil**.
3. Cole o texto no campo de preferências pessoais e salve.

Esse caminho vale em toda conversa, mas ocupa o campo de preferências.

## Comandos

Digite na caixa de mensagem, como uma mensagem normal.

| Comando | O que faz |
| --- | --- |
| `/tldr on` | Liga o bloco |
| `/tldr off` | Desliga o bloco |
| `/tldr cor azul` | Cor de fundo por nome: neutra, cinza, azul, verde, amarelo, laranja, vermelho, roxo, rosa |
| `/tldr cor #FFF4E5` | Cor de fundo por código hex |
| `/tldr emoji 🧠` | Fixa o emoji do cabeçalho |
| `/tldr emoji auto` | Volta ao emoji automático |
| `/tldr limite 300` | Máximo de caracteres do bloco (100 a 1.500) |
| `/tldr bullets 5` | Máximo de bullets (1 a 10) |
| `/tldr caverna on` | Liga o modo homem das cavernas |
| `/tldr caverna off` | Desliga o modo homem das cavernas |
| `/tldr status` | Mostra a configuração atual em uma linha |
| `/tldr reset` | Volta ao padrão |

**Padrão:** ligado, cor neutra, emoji automático, limite de 300 caracteres, 3 bullets, modo caverna desligado. Está em [config/padrao.json](config/padrao.json).

### Onde a configuração fica salva

- **Mod (caminho A):** o comando `/tldr` é atendido pelo próprio mod, sem gastar uma resposta do Claude. A configuração fica salva no seu computador e vale em todas as conversas, até você mudar de novo.
- **Skill e Preferências (caminhos B e C):** quem atende o `/tldr` é o próprio Claude. O claude.ai não deixa uma skill guardar nada entre conversas, então a configuração vale até o fim da conversa. Na conversa seguinte, volta ao padrão.
- **A cor de fundo só aparece no mod.** O chat do claude.ai não tem cor de fundo em citação. Lá, o bloco aparece como citação, com o rodapé em letra pequena.

## Modo homem das cavernas

Liga com `/tldr caverna on`. Vale para a resposta inteira, não só para o bloco: frases curtas, sem artigos e cortesias dispensáveis, com palavras do dia a dia. Números, nomes, comandos, código e termos técnicos ficam exatos.

| Normal | Caverna |
| --- | --- |
| O erro acontece porque a variável não foi definida antes de ser usada. | Erro: variável usada antes de definir. |

## Quanto custa em tokens

- As instruções têm menos de 400 palavras e entram uma vez por conversa.
- Com o mod desligado (`/tldr off`), as instruções nem entram na conversa.
- Resposta curta não gera bloco nem processamento.
- Os comandos `/tldr` do mod não chamam o Claude.

## Como desinstalar

**Mod, no app:** clique no **+**, passe o mouse em **Plugins**, clique em **Gerenciar plugins**, escolha *muito-texto-nem-vou-ler* e clique em **Remover**. Para só pausar, use `/tldr off`.

**Mod, no terminal:**

```bash
claude plugin uninstall muito-texto-nem-vou-ler@muito-texto-nem-vou-ler
```

**Skill:** em **Configurações** > **Capacidades** > **Skills**, desligue a chave ou apague a skill.

**Preferências:** apague o texto do campo de preferências pessoais.

## Como receber as atualizações

O Claude Code não atualiza sozinho os mods de marketplaces de terceiros, como este. Para receber cada versão nova sem fazer nada:

1. Numa sessão do Claude Code, digite `/plugin`.
2. Abra a aba **Marketplaces** e escolha **muito-texto-nem-vou-ler**.
3. Ligue a atualização automática (*auto-update*).

A skill não se atualiza: baixe o `.zip` de novo e envie no lugar da antiga.

## Perguntas frequentes

**O resumo pode inventar coisa?**
As instruções proíbem trazer qualquer informação que não esteja na resposta. O bloco só condensa o que já foi dito.

**Por que minha resposta não ganhou o bloco?**
Ela tinha até 3 parágrafos e menos de 560 caracteres. Abaixo disso, o bloco não aparece, de propósito. No app, o mod esconde o bloco se ele vier por engano numa resposta curta.

**Posso mudar o texto do rodapé?**
O rodapé faz parte do projeto. Se você fizer uma versão sua (a licença MIT deixa), mantenha o aviso de direitos autorais.

**O cartão colorido fica legível no tema escuro?**
Sim. A cor por nome vira uma tinta translúcida sobre o fundo do app, e o texto segue o tema. Com cor por código hex, o texto fica preto ou branco, o que der mais contraste.

**Funciona em inglês?**
O cabeçalho é sempre "Muito texto, nem vou ler:". O resto do bloco segue o idioma da resposta.

**Funciona no celular?**
No app do Claude no celular, as conversas do claude.ai usam a skill (caminho B) ou as preferências (caminho C). As sessões do Claude Code abertas no celular mostram o cartão do mod.

**O mod lê meus arquivos ou manda dados para algum lugar?**
Não. Ele lê só dois arquivos dele mesmo (as instruções e a configuração padrão) e guarda a sua configuração no Claude Code. Não acessa a internet.

**Os comandos funcionam com outros mods instalados?**
Sim. Só não instale outro mod que também use o comando `/tldr`.

## O que tem neste repositório

| Arquivo | Para que serve |
| --- | --- |
| [skill/muito-texto-nem-vou-ler/SKILL.md](skill/muito-texto-nem-vou-ler/SKILL.md) | As instruções. É o mesmo arquivo para o mod e para a skill. |
| [config/padrao.json](config/padrao.json) | A configuração padrão |
| [hooks/](hooks/) | O código do mod: comandos, regra de quando mostrar e desenho do cartão |
| [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip) | A skill pronta para enviar no claude.ai |
| [exemplos/](exemplos/) | Três respostas reais com os blocos |
| [scripts/empacotar-skill.sh](scripts/empacotar-skill.sh) | Gera o `.zip` da skill de novo depois de mudar as instruções |

## Sobre o autor

**Pedro Simões**, Estrategista de Mídia da **[Tráfego Com Pedro](https://trafegocompedro.com.br)**. Tráfego pago e marketing digital, com IA aplicada ao dia a dia de quem trabalha com campanhas.

[Site](https://trafegocompedro.com.br) · [LinkedIn](https://www.linkedin.com/in/soupedrosimoes/) · [Instagram](https://www.instagram.com/trafegocompedro/)

## Licença

[MIT](LICENSE), em nome de Pedro Simões. Mantenha o aviso de direitos autorais quando compartilhar ou adaptar.

---

## English

**Muito texto, nem vou ler:** ("too long, won't read") adds a short TL;DR block at the end of every long Claude answer: more than 3 paragraphs, or 560 characters or more. Short answers get nothing.

The block has an emoji header (💡 info, ✅ all good, 👉 decision needed, ⚠️ warning, 🛑 blocked), an action line when you must decide or act, up to 3 status bullets of 15 words or less, and a small footer. It never adds facts that are not in the answer.

**Install.**
- *Claude app, Code tab (recommended):* click **+** next to the prompt box, then **Plugins** > **Manage plugins** > **Add** > **Add marketplace** > **Add from a repository**, type `trafegocompedro/muito-texto-nem-vou-ler`, then **Use**, **Sync** and **Add to this computer**. In a terminal session: `/plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler`.
- *claude.ai:* download [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip), then **Settings** > **Capabilities** > **Skills** > upload it.

**Commands.** `/tldr on|off`, `/tldr cor azul` or `/tldr cor #FFF4E5` (background color), `/tldr emoji 🧠|auto`, `/tldr limite 300` (max characters), `/tldr bullets 5`, `/tldr caverna on|off` ("caveman mode": short sentences for the whole answer, technical data kept exact), `/tldr status`, `/tldr reset`.

**Settings.** The mod saves them on your computer, across conversations, and draws the block as a colored card readable in light and dark themes. The skill keeps them until the end of the conversation only, and the block shows as a quote.

**Uninstall.** Mod: **+** > **Plugins** > **Manage plugins** > remove it, or `claude plugin uninstall muito-texto-nem-vou-ler@muito-texto-nem-vou-ler`. Skill: turn it off or delete it in **Settings** > **Capabilities**.

MIT License, by Pedro Simões.
