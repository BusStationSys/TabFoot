# Tela: Competições

O comportamento padrão está em `.claude/rules/screens.md`. Aqui está só o que é próprio desta tela.

- **Para que serve:** cadastrar os campeonatos de futebol de mesa.
- **Pasta da feature:** `competitions`
- **Rota da API:** `/api/competicoes`
- **Modos:** consulta, leitura, inclusão, edição, relatório
- **Menu:** "Competições", logo abaixo de "Visão geral"

Os nomes dos campos abaixo devem ser conferidos no `docs/openapi.json`. Se houver diferença, vale o contrato.

## Consulta

Filtros:

| Filtro | Campo | Como busca |
|---|---|---|
| Descrição | `descricao` | contém, sem diferenciar maiúsculas e acentos |
| Período | `dataInicio` e `dataTermino` | competições que acontecem dentro do período, mesmo que em parte |

Colunas do grid:

| Coluna | Campo | Ordena? |
|---|---|---|
| Descrição | `descricao` | sim |
| Início | `dataInicio` | sim |
| Término | `dataTermino` | sim |
| Vitória | `pontoVitoria` | não |
| Empate | `pontoEmpate` | não |

Ordem inicial: início, da mais recente para a mais antiga.

## Formulário

Aba **Dados**:

| Rótulo | Campo | Controle | Obrigatório | Valor inicial | Regra |
|---|---|---|---|---|---|
| Descrição | `descricao` | texto, largura total | sim | vazio | até 75 caracteres |
| Início | `dataInicio` | data | sim | vazio | |
| Término | `dataTermino` | data | sim | vazio | não pode ser antes do início |
| Pontos por vitória | `pontoVitoria` | número inteiro | sim | 3 | de 0 a 255 |
| Pontos por empate | `pontoEmpate` | número inteiro | sim | 1 | de 0 a 255 |

Por enquanto há um grupo só, então a tela não mostra abas.

Outras abas, **só quando a API tiver os endpoints**:

| Aba | O que lista | Colunas | Ações |
|---|---|---|---|
| Times | times que participam | nome | adicionar, remover |
| Etapas | rodadas ou fases, na ordem | ordem, descrição | adicionar, editar, remover |

## Relatório

- **Título:** Relação de competições
- **Colunas:** descrição, início, término, vitória e empate
- **Folha:** A4 em pé

## Regras próprias desta tela

- Pontos por vitória deve ser maior que pontos por empate.
- A API pagina, filtra e ordena. Enviar `descricao`, `dataInicio`, `dataTermino`,
  `orderBy` (`Descricao`, `DataInicio` ou `DataTermino`), `descending`, `pageNumber`
  e `pageSize`. Não ordenar nem paginar no navegador.
- A alteração devolve 204, sem corpo. Depois de salvar, buscar o registro de novo.
- Relatório: buscar páginas de 200 até `hasNextPage` ser falso.
- Se a exclusão devolver 409, mostrar o `detail` da resposta.
- Se um número aparecer no contrato como `integer` ou `string`, usar `number`.