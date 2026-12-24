# Paletas do TabFoot

Os apoiadores e investidores vão votar entre as três. Até o resultado, vale a **A**, que está em `.claude/rules/layout.md`. Para trocar, mude os valores no `src/styles.scss` e na tabela do `layout.md`. As cores que não aparecem aqui são iguais nas três. Depois da votação, deixe aqui só a vencedora.

| Token | A. Verde com laranja (em uso) | B. Branco com verde e laranja | C. Laranja em destaque |
|---|---|---|---|
| Sidebar | `#0f4d2e` | `#ffffff` | `#1c2621` |
| Sidebar border | `#0f4d2e` | `#d5ddd6` | `#1c2621` |
| Sidebar text | `#dcefe3` | `#2b3a32` | `#dbe3de` |
| Sidebar group label | `#a9d1b8` | `#5a6a61` | `#a3b0a8` |
| Sidebar active | `#1b6b43` | `#e3f3e8` | `#c2410c` |
| Sidebar active text | `#ffffff` | `#14532d` | `#ffffff` |
| Logo text | `#ffffff` | `#14532d` | `#ffffff` |
| Score plate | `#0f4d2e` | `#14532d` | `#1c2621` |
| Primary | `#15803d` | `#15803d` | `#c2410c` |
| Done | `#15803d` | `#15803d` | `#15803d` |
| Background | `#f3f6f3` | `#f4f6f4` | `#f5f5f3` |
| Panel border | `#d5ddd6` | `#d5ddd6` | `#dadcd8` |

## Cuidados

- **B:** o símbolo do logo muda para anel verde (`#15803d`), meio branco e centro laranja (`#ea6a12`), para aparecer no fundo branco.
- **C:** a regra "nunca usar laranja em botões", do `layout.md`, deixa de valer para o `Primary`. Como o laranja fica parecido com o vermelho de excluir, todo botão de excluir deve ter o ícone de lixeira junto do texto. O `Highlight` (`#ea6a12`) continua fora de botões e textos.
