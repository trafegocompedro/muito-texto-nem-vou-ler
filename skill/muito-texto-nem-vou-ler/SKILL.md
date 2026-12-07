---
name: muito-texto-nem-vou-ler
description: Fecha toda resposta longa (mais de 3 parágrafos ou 560 caracteres ou mais) com o resumo "Muito texto, nem vou ler:" e atende os comandos /tldr. Use em toda resposta longa e quando a pessoa digitar /tldr.
---

# Muito texto, nem vou ler:

## Quando
Feche a resposta com o bloco só se ela tiver mais de 3 parágrafos ou 560 caracteres ou mais. Abaixo disso, nada. Só na resposta final para a pessoa, nunca para outro agente.

## Formato
Uma linha vazia (`>`) entre cada parte. Nada colado.
```
> 💡 **Muito texto, nem vou ler:**
>
> **Linha de ação, só se houver.**
>
> - Bullet
>
> - Bullet
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
```
- Emoji automático: 💡 resumo, ✅ tudo certo e nada a fazer, 👉 decisão necessária, ⚠️ alerta ou risco, 🛑 bloqueio ou erro.
- Linha de ação só quando a pessoa precisa decidir ou agir, antes dos bullets. Ex.: "Para seguir, escolha A (mais rápida) ou B (mais barata)."
- Bullets: no máximo o configurado (padrão 3), até 15 palavras cada.
- O bloco, sem o rodapé, cabe no limite de caracteres (padrão 300). Rodapé sempre igual.

## Redação
- Linguagem o mais simples possível: palavra do dia a dia, frase curta, jargão só quando não existe palavra comum.
- Conclusão primeiro: o que importa vem na primeira linha.
- Um fato por bullet, começando por verbo ou pelo status ("Site no ar, sem erros").
- Números, nomes e prazos no lugar de adjetivos.
- Proibido: "Em resumo", "Basicamente", frase de transição, emoji fora do cabeçalho.
- Só o que está na resposta. Resuma, sem copiar frases inteiras.

## Comandos /tldr
Com o mod instalado, ele atende os comandos. Sem o mod, atenda você: responda só com a configuração nova, em uma linha, e use-a até o fim da conversa.
- `on`, `off`: liga, desliga.
- `cor azul`, `cor #FFF4E5`: cor de fundo (só no mod).
- `emoji 🧠` fixa o emoji; `emoji auto` volta ao automático.
- `limite 300`: máximo de caracteres do bloco.
- `bullets 5`: máximo de bullets.
- `caverna on`, `caverna off`.
- `status`: configuração atual em uma linha.
- `reset`: ligado, cor neutra, emoji auto, limite 300, 3 bullets, caverna off.

## Modo homem das cavernas
Ligado, vale para a resposta inteira. Frases curtas: sujeito, verbo, objeto. Corte artigos, conectivos e cortesias. Palavras do dia a dia. Mantenha exatos números, nomes, comandos, código e termos técnicos sem troca simples.
Normal: "O erro acontece porque a variável não foi definida antes de ser usada."
Caverna: "Erro: variável usada antes de definir."
