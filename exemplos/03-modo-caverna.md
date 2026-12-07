# Exemplo 3: modo homem das cavernas

**Configuração:** `/tldr caverna on` (3 bullets, emoji automático).

**Pedido:** "Meu script Python quebra com este código: `print(total)` e depois `total = 10`. Explique em detalhes por que dá erro, diga o nome exato do erro, mostre o código corrigido e como evitar isso em projetos maiores."

**Por que este bloco:** com o modo caverna ligado, a resposta inteira sai em frases curtas. O nome do erro, a mensagem, o código e os comandos ficam exatos.

## Resposta

**Nome exato: `NameError`.**

Python mostra:

```
Traceback (most recent call last):
  File "script.py", line 1, in <module>
    print(total)
NameError: name 'total' is not defined
```

Nome do arquivo varia.

**Por que quebra**

- Python executa arquivo de cima para baixo, uma linha por vez.
- Linha 1 pede `total`. Python procura nome na memória. Nome ainda não existe.
- Linha 2 criaria `total`. Nunca roda: script morre na linha 1.
- Variável só existe depois que atribuição (`=`) roda. Python não procura definição mais abaixo no arquivo.
- Dentro de função, mesma ordem errada dá `UnboundLocalError`, filho de `NameError`. Python 3.11+ mostra `cannot access local variable 'total' where it is not associated with a value`. Versões antigas mostram `local variable 'total' referenced before assignment`.

**Código corrigido**

```python
total = 10
print(total)
```

Saída: `10`.

**Como evitar em projeto maior**

1. **Valor inicial primeiro.** Variável nasce no topo do bloco que usa: `total = 0`.
2. **Funções no lugar de variável solta.** Dado entra por parâmetro, sai por `return`.

```python
def calcular_total(valores):
    total = 0
    for valor in valores:
        total += valor
    return total


def main():
    print(calcular_total([4, 6]))


if __name__ == "__main__":
    main()
```

3. **Um ponto de entrada.** `main()` chamado no fim do arquivo. Ordem de execução fica clara.
4. **Linter antes de rodar.** `ruff check .` acusa nome indefinido (regra `F821`). VS Code com Pylance sublinha `total` antes de executar.
5. **Testes.** `pytest` roda cada função. Erro aparece no teste, não em produção.
6. **Jupyter: cuidado.** Célula rodada fora de ordem esconde erro. Variável fica na memória, some ao reiniciar. Antes de entregar: reiniciar kernel e rodar todas as células.

> 💡 **Muito texto, nem vou ler:**
>
> **Troque ordem: `total = 10` antes de `print(total)`.**
>
> - Erro: `NameError: name 'total' is not defined`.
>
> - Causa: `print` roda antes de `total` existir.
>
> - Prevenção: funções, `ruff check` e `pytest`.
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
