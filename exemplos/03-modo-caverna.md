# Exemplo 3: modo homem das cavernas

**Configuração:** `/tldr caverna on` (3 bullets, emoji automático).

**Pedido:** "Meu script Python quebra com este código: `print(total)` e depois `total = 10`. Explique em detalhes por que dá erro, diga o nome exato do erro, mostre o código corrigido e como evitar isso em projetos maiores."

**Por que este bloco:** com o modo caverna ligado, a resposta inteira sai em frases curtas. O nome do erro, a mensagem, o código e os comandos ficam exatos.

## Resposta

**Erro:** `NameError`. Mensagem exata:

```
NameError: name 'total' is not defined
```

Traceback aponta linha 1.

**Por que quebra**

- Python roda script de cima para baixo.
- Linha 1 pede valor de `total`.
- Python busca nome em 4 lugares, nesta ordem: local, função externa, global, `builtins` (regra LEGB).
- `total` não está em nenhum. Atribuição `total = 10` só roda na linha 2.
- Python compila arquivo inteiro antes. Variável só nasce quando atribuição executa.
- Linha 1 falha. Script para. Linha 2 nunca roda.

**Caso parecido dentro de função**

```python
total = 5

def calcular():
    print(total)
    total = 10
```

Erro vira `UnboundLocalError`, subclasse de `NameError`. Mensagem no Python 3.11+:

```
UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
```

Motivo: atribuição dentro da função torna `total` local na função inteira, inclusive antes da linha `total = 10`. Python ignora `total = 5` global.

**Código corrigido**

```python
total = 10
print(total)
```

Saída: `10`.

**Como evitar em projeto grande**

1. Defina antes de usar. Constantes e configuração ficam no topo do módulo.
2. Ponha lógica em funções. Chame `main()` dentro de `if __name__ == "__main__":` no fim do arquivo.
3. Passe valores por parâmetro e `return`. Evite variável global.
4. Inicialize antes de `if`, `for` e `try`. Exemplo: `total = 0` antes do laço. Caminho que pula atribuição gera mesmo erro.
5. Rode linter. `ruff check .` acusa `F821` (undefined name). `pylint` acusa `E0601` (used-before-assignment).
6. Use editor com checagem. VS Code com Pylance sublinha `"total" is unbound` antes de rodar.
7. Rode `pyright` ou `mypy` no CI. Teste caminhos raros com `pytest`.

> 💡 **Muito texto, nem vou ler:**
> **Mova `total = 10` para antes de `print(total)`.**
> - Dispara `NameError: name 'total' is not defined`.
> - Falha porque linha 1 lê `total` antes de existir.
> - Previna com variável no topo, `main()` e `ruff` (F821).
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
