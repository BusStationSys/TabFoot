# Testes do frontend

## Comandos

```bash
npm test
npm run build
```

## Regras

- Testar componentes por comportamento visível.
- Testar guards e redirects de navegação.
- Testar interceptors com `HttpTestingController`.
- Não testar detalhes internos triviais de implementações.
- Não depender de uma API em execução nos testes unitários.
- Manter pelo menos um teste para cada integração HTTP central.

O build de produção é obrigatório antes da entrega.
