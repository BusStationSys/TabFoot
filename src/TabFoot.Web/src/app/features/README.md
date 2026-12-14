# Features

Cada pasta representa uma capacidade de negócio independente.

Uma feature deve manter seus modelos, serviços de data access, páginas, estado e
rotas em seu próprio diretório. Rotas devem ser lazy-loaded. Comunicação HTTP deve
ficar nos serviços, e os contratos somente devem ser criados após serem confirmados
pela API.
