# Muito texto, nem vou ler:

Quando o Claude escreve uma resposta longa, este complemento põe um resumo curto no final. Você lê três linhas e já sabe o que importa.

*English summary at the end.*

## O que ele faz

Se a resposta tem **mais de 3 parágrafos** ou **560 letras ou mais** (o tamanho de dois tweets), ela termina assim:

> 👉 **Muito texto, nem vou ler:**
>
> **Para seguir, escolha entre a opção A (mais rápida) ou B (mais barata).**
>
> - Uma informação por linha, com número, nome ou prazo
>
> - No máximo 3 linhas, de até 15 palavras cada
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>

- **Resposta curta fica como está.** Sem resumo.

- **O emoji mostra o tipo de resumo:** 💡 informação, ✅ tudo certo, 👉 você precisa decidir, ⚠️ cuidado, 🛑 algo travou.

- **O que você precisa decidir vem primeiro**, em negrito.

- **O resumo não inventa nada.** Ele só junta o que já está na resposta.

- **No app do Claude, o resumo vira um cartão colorido**, fácil de ler no tema claro e no escuro.

- **Modo homem das cavernas** (se você quiser): a resposta inteira em frases bem curtas.

## Antes e depois

**Antes.** Você pede ao Claude um relatório e recebe cinco parágrafos:

> A nova versão do site da loja foi publicada hoje e está no ar desde as 14h10. (...)
>
> Antes da publicação, o build passou e os 42 testes automáticos deram verde. (...)
>
> Depois da publicação, o monitoramento seguiu estável. (...) O tempo de carregamento caiu de 3,1 s para 1,8 s. (...)

**Depois.** Os mesmos cinco parágrafos e, no final:

> ✅ **Muito texto, nem vou ler:**
>
> - Site no ar desde 14h10, estável há 2 horas, sem erros
>
> - Build aprovado, 42 testes verdes
>
> - Carregamento caiu de 3,1 s para 1,8 s
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>

A resposta inteira e mais dois exemplos estão na pasta [exemplos](exemplos/).

## Como instalar

Escolha o caminho pelo lugar onde você usa o Claude.

| Onde você usa o Claude | Caminho | Suas escolhas ficam guardadas? |
| --- | --- | --- |
| App do Claude no computador, aba **Code** | **A. Mod** (o melhor) | Sim, em todas as conversas |
| claude.ai, ou o app na aba **Chat** | **B. Skill** | Só até o fim da conversa |
| Qualquer lugar, sem instalar | **C. Preferências** | Só até o fim da conversa |

### A. Mod (app do Claude, aba Code)

Um **mod** é um complemento que você instala no Claude. Este endereço do GitHub já tem tudo que o app precisa.

1. Abra o app do Claude e clique na aba **Code**.

2. Clique no **+**, ao lado da caixa onde você escreve.
   *Print sugerido: a caixa de mensagem com o + destacado.*

3. Passe o mouse em **Plugins** e clique em **Gerenciar plugins**.

4. Clique em **Adicionar**, depois em **Adicionar marketplace** e em **Adicionar de um repositório**.

5. Escreva `trafegocompedro/muito-texto-nem-vou-ler`. Clique em **Usar** e depois em **Sincronizar**.
   *Print sugerido: o campo preenchido com o endereço.*

6. Em *muito-texto-nem-vou-ler*, clique em **Adicionar a este computador** e depois em **Continuar**.

7. Abra uma conversa nova. O mod já vem ligado.

8. Para conferir, escreva `/tldr status`. A resposta deve ser `ligado · cor neutra · emoji auto · limite 300 · 3 bullets · caverna off`.

**Se você usa o Claude Code no terminal**, escreva isto numa conversa:

```
/plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler
```

Responda `y` e aperte Enter. Fora do Claude Code, num terminal comum, o comando é:

```bash
claude plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler
```

### B. Skill (claude.ai)

Uma **skill** é um arquivo com instruções que o Claude segue. Aqui ela vem num arquivo `.zip`.

1. Baixe o arquivo [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip). Na página que abrir, clique no botão de baixar (a seta para baixo, à direita).
   *Print sugerido: a página do arquivo com o botão de baixar destacado.*

2. No claude.ai, clique no seu nome (canto de baixo, à esquerda) e em **Configurações**.

3. Abra **Capacidades**. Confira se **Execução de código e criação de arquivos** está ligada. A skill precisa dela.

4. Na parte **Skills**, clique em **Enviar skill** e escolha o `.zip` que você baixou. Não precisa abrir o arquivo.
   *Print sugerido: a parte Skills com o botão de enviar.*

5. Ligue a chave da skill **muito-texto-nem-vou-ler**.

6. Abra uma conversa nova e peça algo longo.

Os nomes dos menus podem mudar um pouco com o tempo. Se não achar, procure "Skills" nas configurações.

### C. Sem instalar nada (Preferências)

1. Abra o arquivo [skill/muito-texto-nem-vou-ler/SKILL.md](skill/muito-texto-nem-vou-ler/SKILL.md) e copie o texto a partir da linha `# Muito texto, nem vou ler:`.

2. No claude.ai, clique no seu nome, em **Configurações** e em **Perfil**.

3. Cole o texto no campo de preferências e salve.

Esse caminho vale em todas as conversas, mas ocupa o campo de preferências.

## Comandos

Escreva na caixa de mensagem, como uma mensagem comum.

| Comando | O que faz |
| --- | --- |
| `/tldr on` | Liga o resumo |
| `/tldr off` | Desliga o resumo |
| `/tldr cor azul` | Muda a cor do fundo. Cores: neutra, cinza, azul, verde, amarelo, laranja, vermelho, roxo, rosa |
| `/tldr cor #FFF4E5` | Muda a cor do fundo por código (hex) |
| `/tldr emoji 🧠` | Usa sempre o mesmo emoji |
| `/tldr emoji auto` | Volta a escolher o emoji sozinho |
| `/tldr limite 300` | Tamanho máximo do resumo, em letras (de 100 a 1.500) |
| `/tldr bullets 5` | Número máximo de linhas no resumo (de 1 a 10) |
| `/tldr caverna on` | Liga o modo homem das cavernas |
| `/tldr caverna off` | Desliga o modo homem das cavernas |
| `/tldr status` | Mostra suas escolhas em uma linha |
| `/tldr reset` | Volta tudo ao começo |

**Como vem de fábrica:** ligado, cor neutra, emoji automático, até 300 letras, 3 linhas, modo caverna desligado. Está no arquivo [config/padrao.json](config/padrao.json).

### Onde suas escolhas ficam guardadas

- **No mod (caminho A):** ficam guardadas no seu computador e valem em todas as conversas, até você mudar. O próprio mod responde o `/tldr`, sem gastar uma resposta do Claude.

- **Na skill e nas preferências (caminhos B e C):** quem responde o `/tldr` é o Claude. O claude.ai não deixa a skill guardar nada de uma conversa para outra. Então a escolha vale até o fim da conversa e, na próxima, volta ao começo.

- **A cor de fundo só aparece no mod.** No claude.ai, o resumo aparece como citação, com o rodapé em letra pequena.

## Modo homem das cavernas

Liga com `/tldr caverna on`. Vale para a resposta inteira, não só para o resumo. As frases ficam bem curtas e sem palavras sobrando. Números, nomes, comandos e código continuam exatos.

| Normal | Caverna |
| --- | --- |
| O erro acontece porque a variável não foi definida antes de ser usada. | Erro: variável usada antes de definir. |

## Quanto ele gasta

- As instruções têm menos de 400 palavras e entram uma vez por conversa.

- Com o resumo desligado (`/tldr off`), as instruções nem entram.

- Resposta curta não gera resumo.

- Os comandos `/tldr` do mod não chamam o Claude.

## Como desinstalar

**Mod, no app:** clique no **+**, passe o mouse em **Plugins**, clique em **Gerenciar plugins**, escolha *muito-texto-nem-vou-ler* e clique em **Remover**. Para só pausar, use `/tldr off`.

**Mod, no terminal:**

```bash
claude plugin uninstall muito-texto-nem-vou-ler@muito-texto-nem-vou-ler
```

**Skill:** em **Configurações**, **Capacidades**, **Skills**, desligue a chave ou apague a skill.

**Preferências:** apague o texto do campo de preferências.

## Como receber as novidades

O Claude Code não atualiza sozinho os mods que vêm de fora. Para receber cada versão nova sem fazer nada:

1. Numa conversa do Claude Code, escreva `/plugin`.

2. Abra a aba **Marketplaces** e escolha **muito-texto-nem-vou-ler**.

3. Ligue a atualização automática (*auto-update*).

A skill não se atualiza sozinha: baixe o `.zip` de novo e envie no lugar da antiga.

## Perguntas frequentes

**O resumo pode inventar coisa?**
Não deveria. As instruções proíbem pôr no resumo o que não está na resposta.

**Por que minha resposta não ganhou resumo?**
Ela era curta: até 3 parágrafos e menos de 560 letras. Isso é de propósito. No app, se o resumo vier numa resposta curta por engano, o mod esconde.

**Posso mudar o rodapé?**
O rodapé faz parte do projeto. Se você fizer uma versão sua (a licença MIT deixa), mantenha o aviso de direitos autorais.

**Dá para ler no tema escuro?**
Sim. A cor escolhida pelo nome fica clarinha, por cima do fundo do app, e o texto segue o tema. Com cor por código, o texto fica preto ou branco, o que aparecer mais.

**Funciona em inglês?**
O título é sempre "Muito texto, nem vou ler:". O resto segue o idioma da resposta.

**Funciona no celular?**
No claude.ai pelo celular, use a skill (caminho B) ou as preferências (caminho C).

**O mod mexe nos meus arquivos ou manda dados para fora?**
Não. Ele só lê dois arquivos dele mesmo (as instruções e a configuração de fábrica) e guarda suas escolhas no Claude Code. Não usa a internet.

**Funciona junto com outros mods?**
Sim. Só não instale outro mod que também use o comando `/tldr`.

## O que tem aqui

| Arquivo | Para que serve |
| --- | --- |
| [skill/muito-texto-nem-vou-ler/SKILL.md](skill/muito-texto-nem-vou-ler/SKILL.md) | As instruções. É o mesmo arquivo para o mod e para a skill. |
| [config/padrao.json](config/padrao.json) | A configuração de fábrica |
| [hooks/](hooks/) | O código do mod: comandos, quando mostrar e o desenho do cartão |
| [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip) | A skill pronta para enviar no claude.ai |
| [exemplos/](exemplos/) | Três respostas reais com o resumo |
| [scripts/empacotar-skill.sh](scripts/empacotar-skill.sh) | Gera o `.zip` de novo depois de mudar as instruções |

## Sobre o autor

**Pedro Simões**, Estrategista de Mídia da **[Tráfego Com Pedro](https://trafegocompedro.com.br)**. Tráfego pago e marketing digital, com IA no dia a dia de quem cuida de campanhas.

[Site](https://trafegocompedro.com.br) · [LinkedIn](https://www.linkedin.com/in/soupedrosimoes/) · [Instagram](https://www.instagram.com/trafegocompedro/)

## Licença

[MIT](LICENSE), em nome de Pedro Simões. Mantenha o aviso de direitos autorais quando compartilhar ou adaptar.

---

## English

**Muito texto, nem vou ler:** ("too long, won't read") adds a short summary at the end of every long Claude answer: more than 3 paragraphs, or 560 characters or more. Short answers stay as they are.

The summary has an emoji title (💡 info, ✅ all good, 👉 you need to decide, ⚠️ careful, 🛑 something is blocked), a bold line when you must decide or act, up to 3 short lines, and a small footer. It never adds facts that are not in the answer.

**Install.**

- *Claude app, Code tab (best):* click **+** next to the message box, then **Plugins**, **Manage plugins**, **Add**, **Add marketplace**, **Add from a repository**. Type `trafegocompedro/muito-texto-nem-vou-ler`, then **Use**, **Sync** and **Add to this computer**. In a terminal session: `/plugin install muito-texto-nem-vou-ler --marketplace trafegocompedro/muito-texto-nem-vou-ler`.

- *claude.ai:* download [baixar/muito-texto-nem-vou-ler.zip](baixar/muito-texto-nem-vou-ler.zip), then go to **Settings**, **Capabilities**, **Skills** and upload it.

**Commands.** `/tldr on|off`, `/tldr cor azul` or `/tldr cor #FFF4E5` (background color), `/tldr emoji 🧠|auto`, `/tldr limite 300` (max characters), `/tldr bullets 5` (max lines), `/tldr caverna on|off` ("caveman mode": very short sentences in the whole answer, numbers and code kept exact), `/tldr status`, `/tldr reset`.

**Your choices.** The mod saves them on your computer, for every conversation, and shows the summary as a colored card that reads well in light and dark themes. The skill keeps them only until the end of the conversation, and the summary shows as a quote.

**Uninstall.** Mod: **+**, **Plugins**, **Manage plugins**, remove it, or `claude plugin uninstall muito-texto-nem-vou-ler@muito-texto-nem-vou-ler`. Skill: turn it off or delete it in **Settings**, **Capabilities**.

MIT License, by Pedro Simões.
