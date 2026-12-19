# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/golpes-brasil/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: faixa de KPIs com caixas vazias (valores '—' e fonte vazia antes do JS/sem JS)
Correção: KPIs pré-renderizados (81%, 16,5 milhões, 2.261.055, 8,2%) com fonte nomeada e link no HTML; JS substitui sem duplicar
Regressão: tests/design-kpis-prerender.test.js

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `851ae2a` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 04) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (dossiê jornalístico de golpes com selo vermelho) na folha de contato 04; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 126 elementos interativos, foco de teclado em A:O funil, overflow 0px, erros de console 0; tablet: HTTP 200, 126 elementos interativos, foco de teclado em A:O funil, overflow 0px, erros de console 0; mobile: HTTP 200, 126 elementos interativos, foco de teclado em A:O funil, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Correção 2026-12-19 (AUD-02)

- HEAD base auditado: `49fb2bb3080f6354e60ee99c749d698d4b1583ca`.
- Erro confirmado visualmente: o campo de busca do filtro tinha largura automática de 255px, maior que a coluna flexível que o contém, e sobrepunha os botões Exportar CSV e Exportar JSON no desktop e no mobile.
- Correção na geometria: campo e seleção dentro de `.campo` com `width: 100%`, `min-width: 0` e `box-sizing: border-box`; a coluna de busca com `flex: 1 1 200px` e largura mínima limitada à tela.
- Evidência depois, servindo a raiz localmente nos 3 tamanhos: overflow horizontal zero, console com zero erros, nenhuma sobreposição entre o campo e os botões e screenshot mobile dos filtros olhado: campo e botões empilhados, sem sobreposição nem corte. O único par restante na asserção geométrica é o rodapé, onde o segundo link quebra em duas linhas e o retângulo unido encosta no primeiro; os retângulos por linha são disjuntos e o texto não se sobrepõe.
- Regressão nomeada pelo erro: `tests/regressao-filtro-sobreposicao-2026-12-19.test.js`.
- Na mesma passada, a suíte local expôs um teste desatualizado: ele exigia `default-src 'self'`, mas a CSP vigente usa `default-src 'none'`, mais restritivo. A asserção passou a aceitar os dois valores, sem afrouxar a CSP.
