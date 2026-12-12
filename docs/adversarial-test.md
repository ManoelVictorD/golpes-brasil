# Teste adversário — Golpes Brasil (antes da publicação)

Vetores tentados contra a interface e as funções puras, com o resultado
esperado e onde está a prova (teste automatizado roda no CI).

| Vetor | Resultado | Prova |
|---|---|---|
| XSS pela busca (`<script>`, `{{7*7}}`, `${7*7}`) | Texto tratado como texto; nenhum HTML interpretado | `tests/fuzz.test.js` (2.000 entradas) + renderização só com `textContent` (`tests/security.test.js`) |
| Injeção de fórmula no CSV (`=cmd|...`, `+2+2`, `@SUM`) | Célula neutralizada com apóstrofo e aspas | `tests/analytics.test.js`, `tests/fuzz.test.js` |
| Simulador com negativo, `NaN`, `1e400`, objeto, array | Retorna `null` e a interface pede valor válido; nunca exibe `NaN` | `tests/analytics.test.js`, `tests/fuzz.test.js` |
| Busca com NUL, emoji, 10 mil caracteres, path traversal | Lista vazia ou filtrada, sem exceção | `tests/fuzz.test.js` |
| Número sem fonte tentando entrar na vitrine | `validarDados()` reprova; exportador aborta | `tests/data.test.js` |
| Framing do dashboard em site de terceiro | Frame-buster tenta sair do frame; sem header no Pages, é a compensação registrada | `src/app.mjs`, THREAT-MODEL |
| Script/estilo inline ou CDN adulterado | Não existem; CSP `script-src 'self'` + `connect-src 'none'` barra o resto | `tests/security.test.js` |
| Action de CI trocada por tag móvel | Toda `uses:` fixada por SHA de 40 hex; `actions.lock` verificado no CI | `tests/security.test.js` + job `lockfile` |
| Segredo commitado por engano | Gitleaks (com trava A51) + TruffleHog verificado + push protection + pre-commit | workflows `ci.yml`/`secret-scan.yml`/`pre-commit.yml` |
| Console com mensagem escondida (info/warning) | Chromium headless real com interação completa; qualquer mensagem reprova | `scripts/console-check.mjs` + job `console` (A39) |

Nenhum vetor produziu execução de código, quebra de layout com perda de
conteúdo ou número sem fonte na vitrine.
