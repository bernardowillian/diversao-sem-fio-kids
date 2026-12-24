# Protótipos navegáveis

Referências de navegação, **não são código de produção nem requisitos**. Copiados sem alteração da branch [`prototipo-navegavel-desktop`](https://github.com/bernardowillian/diversao-sem-fio-kids/tree/prototipo-navegavel-desktop) (commit `2affbaa`), que continua preservada.

| Arquivo | Conteúdo | SHA-256 (16) |
|---|---|---|
| [Desktop público](00_Prototipo_Navegavel_Desktop.html) | 16 telas | `1e3ccf66b87b0c5d` |
| [Mobile](00_Prototipo_Navegavel_Mobile.html) | 9 telas | `489e39934c01691e` |
| [Administrativo](00_Prototipo_Navegavel_Administrativo.html) | 17 telas | `15c74747c369c3ab` |

Baixe ou clone e abra o arquivo no navegador (o GitHub mostra só o código). Cada arquivo é autossuficiente: embute cópias das [pranchas](../referencias-html/README.md), que seguem sendo os originais. Login, envio e edição são simulados com dados fictícios.

Conferência em 24/12/2026 (Chromium headless, `file://`): todas as telas abriram, os cliques levaram a telas existentes, sem erros de script nem requisições externas. O teste de cliques usou cópias temporárias sem o `sandbox` do iframe. Não houve auditoria de acessibilidade.
