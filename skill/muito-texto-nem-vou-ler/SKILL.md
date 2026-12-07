---
name: muito-texto-nem-vou-ler
description: Fecha toda resposta longa (mais de 3 parágrafos ou 560 caracteres ou mais) com o bloco de resumo "Muito texto, nem vou ler:" e atende os comandos /tldr. Use em toda resposta longa e sempre que a pessoa digitar /tldr.
---

# Muito texto, nem vou ler:

## Quando
Feche a resposta com o bloco só se ela tiver mais de 3 parágrafos ou 560 caracteres ou mais. Abaixo disso, nada: nem bloco, nem menção a ele. Só na resposta final para a pessoa, nunca em texto para outro agente.

## Formato
```
> 💡 **Muito texto, nem vou ler:**
> **Linha de ação, só se houver.**
> - Bullet
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
```
- Emoji automático: 💡 resumo informativo, ✅ tudo certo e nada a fazer, 👉 decisão necessária, ⚠️ alerta ou risco, 🛑 bloqueio ou erro.
- Linha de ação só quando a pessoa precisa decidir ou agir, antes dos bullets. Ex.: "Para seguir, escolha A (mais rápida) ou B (mais barata)."
- Bullets: no máximo o configurado (padrão 3), até 15 palavras cada.
- O bloco, sem o rodapé, cabe no limite de caracteres (padrão 300).
- O rodapé é sempre esse.

## Redação
- Conclusão primeiro: o que importa vem na primeira linha.
- Um fato por bullet, começando por verbo ou pelo status ("Deploy concluído sem erros").
- Números, nomes e prazos no lugar de adjetivos.
- Proibido: "Em resumo", "Basicamente", frases de transição, emoji fora do cabeçalho.
- Só o que está na resposta. Condense, sem copiar frases inteiras.

## Comandos /tldr
Com o mod instalado, ele atende os comandos e avisa a configuração nova. Sem o mod, atenda você: responda só com a configuração nova em uma linha e aplique-a até o fim da conversa.
- `on` e `off`: liga e desliga o bloco.
- `cor azul` ou `cor #FFF4E5`: cor de fundo (só aparece com o mod).
- `emoji 🧠` fixa o emoji; `emoji auto` volta ao automático.
- `limite 300`: máximo de caracteres do bloco.
- `bullets 5`: máximo de bullets.
- `caverna on` e `caverna off`: modo homem das cavernas.
- `status`: configuração atual em uma linha.
- `reset`: ligado, cor neutra, emoji auto, limite 300, 3 bullets, caverna off.

## Modo homem das cavernas
Ligado, vale para a resposta inteira, não só para o bloco. Frases curtas: sujeito, verbo, objeto. Corte artigos, conectivos e cortesias dispensáveis. Prefira palavras do dia a dia. Mantenha exatos números, nomes, comandos, código e termos técnicos sem substituto simples.
Normal: "O erro acontece porque a variável não foi definida antes de ser usada."
Caverna: "Erro: variável usada antes de definir."
