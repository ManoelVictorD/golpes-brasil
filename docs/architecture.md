# Arquitetura — Golpes Brasil

## Decisão central: dado com procedência, ou não entra

O produto é a confiança no número. Por isso a arquitetura separa três
camadas e impede, por teste, que número sem fonte chegue à vitrine:

```
src/data.mjs        fonte única: INDICADORES (vitrine) + FONTES (método)
                    + A_VERIFICAR (fora da vitrine)
        │
src/analytics.mjs   funções puras: formatação pt-BR, conversão do
                    funil, simulador com coeficientes do INCC, busca,
                    CSV/JSON, validação estrutural
        │
src/app.mjs         interface: só textContent, zero rede
data/               CSV/JSON gerados (scripts/export-data.mjs)
```

## Modelo de dados

Cada indicador: `id`, `grupo`, `rotulo`, `valor`, `unidade`,
`periodo`, `fonte` (chave em `FONTES`). Cada fonte: nome, descrição do
método (o que mede de verdade) e URL onde o número foi conferido.
`validarDados()` reprova indicador sem fonte conhecida, sem URL https,
com valor não finito ou id duplicado — roda nos testes e no exportador.

Regras de integridade:

1. **Nenhum número inventado.** Sem página lida, vai para `A_VERIFICAR`
   com motivo e onde foi visto.
2. **Fontes não se somam.** Vitimização, boletim, perda do setor e
   MED medem coisas diferentes; a interface nunca soma entre fontes.
3. **Derivado é rotulado.** Conversão do funil, ritmo por hora e
   simulador são contas sobre números publicados, ditas como derivadas
   onde aparecem.

## Por que site estático sem build

- Custo zero e superfície mínima: sem back-end não há dado de visitante
  para vazar, sessão para sequestrar nem servidor para invadir.
- Zero dependência de runtime: nada de CDN (sem SRI para gerenciar,
  sem terceiro executando na página), fontes do sistema.
- A única devDependency é `playwright-core`, para verificar o console
  silencioso (A39) em Chromium headless real no CI.

## Identidade visual

Dossiê editorial: papel quente pautado, tinta, vermelho de carimbo,
mostarda de marca-texto, verde de arquivo; serifada de jornal para
títulos, mono para números. Paleta própria, distinta dos projetos
irmãos e de qualquer marca institucional.

## Reuso em BI

`data/indicadores.csv` (separador `;`, decimal com vírgula) abre direto
em Power BI/Excel; `data/indicadores.json` serve a DuckDB/Superset/
notebooks. Regenerar com `npm run export-data` após editar
`src/data.mjs` — nunca editar o CSV à mão.
