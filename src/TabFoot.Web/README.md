# TabFoot.Web

Frontend do TabFoot, em Angular 22 com CoreUI. Consome a `TabFoot.Api`.

## Como rodar

1. Suba a `TabFoot.Api` com o perfil `TabFoot.Api.DEV`.
2. Nesta pasta, rode:

```powershell
npm install
npm start
```

3. Abra `http://localhost:4200`.

O `npm install` só é necessário na primeira vez ou quando as dependências mudarem.

As chamadas para `/api` são encaminhadas à API pelo `proxy.conf.json`.

## Comandos

| Comando | Para que serve |
|---|---|
| `npm start` | Rodar em desenvolvimento |
| `npm run build` | Gerar a versão de produção |
| `npm test -- --watch=false` | Rodar os testes uma vez |

## Documentação

| Arquivo | Conteúdo |
|---|---|
| `docs/openapi.json` | Contrato da API. Gerado pela API, nunca editado à mão |
| `docs/screens` | Uma especificação por tela |
| `docs/paletas.md` | Opções de cores em votação |

## Inteligência artificial

Abra o Claude Code na **raiz do repositório**, não nesta pasta. As instruções começam no
`CLAUDE.md` da raiz. As regras próprias do Angular estão em `.claude/rules`.