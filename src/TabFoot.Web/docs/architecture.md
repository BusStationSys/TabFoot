# Arquitetura do TabFoot Web

## Visão geral

O frontend usa Angular 22 em componentes standalone e permanece independente
da API ASP.NET Core. A organização é orientada a features.

```text
src/app/
├── core/        infraestrutura única da aplicação
├── features/    capacidades de negócio e rotas lazy
├── layout/      estruturas visual e navegação
└── shared/      elementos reutilizáveis e sem dependência de feature
```

## Limites

- `core` fornece configuração, interceptors, guards e serviços globais.
- `features` contém páginas e integrações específicas de cada domínio.
- `layout` compõe header, sidebar, footer e o espaço de conteúdo.
- Features não devem importar arquivos internos de outras features.
- Componentes consomem API por meio de serviços, nunca de `HttpClient` diretamente.

## Estado e formulários

- Signals representam estado local e sessão.
- `computed()` representa valores derivados.
- Signal Forms (`@angular/forms/signals`) são o padrão para novos formulários.
- A sessão fica em memória. Persistência do token somente deve ser introduzida
  após decisão de segurança.

## Rotas

As rotas públicas usam `PublicLayout` e as rotas privadas usam `MainLayout`.
Features são carregadas com `loadChildren()` ou `loadComponent()`.
Guards funcionais melhoram a navegação, mas não substituem autorização no backend.
