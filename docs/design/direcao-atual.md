# Direção atual do produto e do design

Fonte canônica das prioridades de produto e design ainda em evolução (D31, D35, D36). Onde divergir de referências anteriores, vale este documento. Regras comerciais, segurança e privacidade não mudam por ele.

## Prioridades

- Frontend público primeiro, em entregas incrementais.
- Componentes reutilizáveis antes de expandir as páginas.
- Navbar, footer e hero como primeiras áreas de desenvolvimento visual.
- Backend e administração retomados conforme a necessidade. Os requisitos deles continuam registrados.

## Referências

- Pranchas antigas e referências novas podem evoluir.
- As telas experimentais (Telas1 e Telas2) não representam requisitos aprovados. Seus textos e funcionalidades são provisórios. Versões higienizadas e as ilustrações estão no [inventário de materiais](../../materiais/README.md).

## Experiência desejada

- Infantil, lúdica, imersiva e interativa.
- Há interesse em animações. A biblioteca será escolhida conforme necessidades reais.
- Acessibilidade, desempenho e movimento reduzido são preservados.

## Tipografia

| Situação | Fontes |
|---|---|
| Implementada (C02-T01, D29) | Baloo 2 nos títulos e Nunito Sans no corpo |
| Preferência do mantenedor para a próxima revisão visual | [Nerko One](https://fonts.google.com/specimen/Nerko+One), peso 400, nos títulos. Confirmada no Figma como a fonte das novas referências |
| Proposta a validar | Nerko One nos títulos e Nunito Sans no corpo |

## Layout

O mantenedor questionou as margens laterais grandes da prévia atual. Direção a explorar:

- hero e fundos decorativos em largura total;
- navbar com largura fluida;
- containers adaptados à finalidade de cada seção;
- galerias potencialmente fluidas;
- footer em largura total;
- textos longos com largura confortável de leitura.

O limite de 80rem continua implementado. O zoom de 200% é requisito de acessibilidade independente da largura máxima dos containers.
