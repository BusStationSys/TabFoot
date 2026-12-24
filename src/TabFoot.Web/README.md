# TabFoot: estrutura do agente para o Claude Code

Nada aqui foi testado no seu projeto. Os arquivos juntam a pasta `AIArchitecture`, o `AGENTS.md` da raiz e os três `.md` de `docs`.

## Como instalar

1. Faça um commit do projeto como está, para poder voltar atrás.
2. Na raiz do `TabFoot.Web`, renomeie o `CLAUDE.md` para `CLAUDE.antigo.md` e o `AGENTS.md` para `AGENTS.antigo.md`. O conteúdo do `AGENTS.md` da raiz já está incluído aqui. O do `CLAUDE.md` eu não vi: antes de descartá-lo, veja se há algo só dele.
3. Copie `CLAUDE.md`, `AGENTS.md` e as pastas `.claude` e `docs` para a raiz do `TabFoot.Web`, ao lado do `package.json`.
4. Salve o contrato da API em `docs/openapi.json`. Sem ele, o agente para e pergunta.
5. Abra o Claude Code nessa mesma pasta e rode `/context all`. Em **Memory files** devem aparecer o `CLAUDE.md`, o `AGENTS.md` e as regras.
6. Deixe a `AIArchitecture` onde está até o teste funcionar. Depois ela pode sair.

## Primeiro teste

> Crie a tela de listagem de [um recurso simples da sua API].

O agente deve mostrar os endpoints que encontrou e os arquivos que vai criar, e esperar a sua aprovação.

## Para onde foi cada arquivo

| Arquivo original | Destino |
|---|---|
| `AGENTS.md` da raiz | `.claude/rules/angular.md`; API, sessão e validação foram para os arquivos desses assuntos |
| `AIArchitecture/AGENTS.md` | `AGENTS.md`, mais curto |
| `docs/api-integration.md` | `.claude/rules/api-contracts.md` |
| `docs/architecture.md` | `.claude/rules/architecture.md` |
| `docs/testing.md` | `.claude/rules/testing.md` |
| `config/agent-policy.md` | `AGENTS.md` |
| `instructions/permissions.md` | `AGENTS.md` e `.claude/settings.json` |
| `instructions/definition-of-done.md` | `AGENTS.md`, em "Done means" |
| `instructions/architecture.md` | `.claude/rules/architecture.md` |
| `instructions/frontend-api-contracts.md` | `.claude/rules/api-contracts.md` |
| `instructions/coreui.md` | `.claude/rules/coreui.md` |
| `instructions/naming-conventions.md` | `.claude/rules/naming.md` |
| `instructions/security.md` | `.claude/rules/security.md` |
| `instructions/testing.md` | `.claude/rules/testing.md` |
| `skills/angular-crud/SKILL.md` | `.claude/skills/angular-crud/SKILL.md`, com passos mais concretos |
| `agents/code-reviewer.md` | `.claude/agents/code-reviewer.md`, com o cabeçalho que faltava |
| `agents/angular-engineer.md` | Saiu: repetia as regras de arquitetura |
| `agents/orchestrator.md` | Saiu: a conversa principal do Claude Code já faz esse papel |
| `instructions/ui-coreui.md` | Saiu: só apontava para o `coreui.md` |
| `.agents/README.md` | Saiu: as regras agora carregam sozinhas |

## Conflitos que resolvi

Confira se concorda com cada escolha.

| Conflito | Como ficou |
|---|---|
| Cinco arquivos citavam a pasta `src/TabFoot.Web`, mas o Claude Code será aberto dentro dessa pasta. Ele poderia procurar ou criar `src/TabFoot.Web` ali dentro. | "Esta pasta" |
| Um arquivo proibia sobrescrever sem autorização e outro liberava atualizar. | Editar pode. Apagar ou substituir o arquivo inteiro, só perguntando. |
| O `AGENTS.md` permitia mudar configuração global "se necessário", e o `permissions.md` exigia aprovação. | Exige aprovação |
| O guia oficial do Angular e a sua regra do sufixo `Service` podem divergir. | A sua regra vence |

## O que é garantido e o que é orientação

O `AGENTS.md` e as `rules` só orientam. O `settings.json` faz o Claude Code pedir confirmação antes de instalar pacotes, mexer no `package.json` ou dar `git push`, e impede as ferramentas de arquivo dele de ler `.env`. Não é uma barreira completa: um script ainda pode contornar essas regras.
