# Integração com a API C#

## Estado atual

O frontend está preparado para comunicação, mas não inventa endpoints, DTOs ou
propriedades ainda não fornecidas pela API ASP.NET Core.

`API_CONFIG` mantém a base URL. O valor inicial é `/api`, permitindo desenvolvimento
com proxy ou hosting conjunto. Esse valor pode ser substituído no bootstrap sem
alterar os consumidores.

## Cliente HTTP

`ApiService` centraliza URL e oferece operações tipadas `get`, `post`, `put` e
`delete`. As features devem criar serviços próprios sobre essa infraestrutura.

Exemplo futuro, após confirmação do contrato:

```ts
@Service()
export class CompetitionApiService {
  private readonly api = inject(ApiService);

  getAll(): Observable<CompetitionResponse[]> {
    return this.api.get<CompetitionResponse[]>('competitions');
  }
}
```

## Interceptors

- `authInterceptor` inclui o bearer token somente em requisições para a API.
- `api-error-interceptor` normaliza erros transportados sem registrar payloads.

## Processo para integrar um endpoint

1. Obter o contrato OpenAPI ou os DTOs do backend.
2. Confirmar verbo, rota, payload e códigos de resposta.
3. Criar o modelo tipado na feature correspondente.
4. Criar ou atualizar o serviço de data access da feature.
5. Implementar estados de carregamento, sucesso, vazio e erro.
6. Adicionar testes com `HttpTestingController`.

Não incluir segredos, tokens ou connection strings no frontend.
