# TabFoot Web

Frontend Angular 22 do sistema TabFoot. A aplicação usa Standalone Components,
Signals, Signal Forms, lazy loading e `HttpClient`.

## Arquitetura

Consulte:

- [Arquitetura](docs/architecture.md)
- [Integração com a API C#](docs/api-integration.md)
- [Testes](docs/testing.md)

## Desenvolvimento

```bash
npm install
npm start
```

O frontend inicia em `http://localhost:4200/`.

## Validação

```bash
npm test
npm run build
```

Os endpoints e DTOs da API C# não são presumidos. Quando disponíveis, os contratos
devem ser adicionados primeiro aos models e serviços de `data-access` da feature.
