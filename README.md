# Golpes Brasil

Dashboard público dos golpes no Brasil — **com fonte citada em cada número** e nenhum número inventado. O que não foi verificado fica fora da vitrine, na seção “a verificar”.

**Demo ao vivo:** https://manoelvictord.github.io/golpes-brasil/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual-regression/baseline-desktop.png)

## O problema

Os dados de golpes existem, mas vivem espalhados e medem coisas diferentes:

- **Pesquisa de vitimização** (GASA, DataSenado, FBSP/Datafolha) mede o relato das pessoas;
- **Boletim de ocorrência** (Anuário do FBSP) mede quem foi à polícia — só 4% denunciam;
- **Perda declarada pelo setor bancário** (Febraban) mede o prejuízo reconhecido pelas instituições;
- **Pedidos de devolução no Pix** (Banco Central, MED) medem o que foi contestado no sistema.

Somar esses números — ou comparar sem método — produz manchete vazia. Este dashboard coloca cada um lado a lado, com período, método e link da fonte, e mostra por que 16,5 milhões, 24 milhões e 40,85 milhões de vítimas podem coexistir sem nenhum estar “errado”.

## O que o dashboard mostra

1. **O funil do golpe** (GASA): 81% tiveram contato → 39% interagiram → 10% perderam dinheiro → 4% denunciaram, com conversão derivada entre etapas.
2. **Canais e tipos**: ligação telefônica (53%) à frente dos aplicativos de mensagem (49%); compras (22%), dinheiro inesperado (17%) e falso emprego (17%) nas interações.
3. **Registro policial** (FBSP): 426.799 registros de estelionato em 2018 → 2.261.055 em 2025 (258 por hora), com relógio derivado do ritmo anual.
4. **Pix e devolução** (Banco Central/Febraban): perdas no Pix de R$ 2,91 bilhões (2023) para R$ 4,94 bilhões (2024); só 8,2% do valor contestado no MED voltou às vítimas.
5. **Impacto na economia** (INCC + GASA): até R$ 57,8 bilhões de PIB não realizado por ano, com simulador que aplica os coeficientes publicados (R$ 0,76 de PIB por real levado) a um valor hipotético.
6. **Quem mede o quê**: tabela comparativa das medições de vítimas, com o método de cada uma.
7. **Todos os números**: tabela completa filtrável por fonte, com busca e exportação CSV/JSON.
8. **A verificar**: números vistos em busca mas não confirmados em página lida, ou divergentes entre fontes — rotulados e fora da vitrine como fato.

## Fontes (verificadas em 12/12/2026)

| Fonte | O que mede |
|---|---|
| GASA / Opinium — O Estado dos Golpes no Brasil 2026 | Relato de 1.170 adultos (mar–abr/2026): tentativa, interação, perda, canal, tipo |
| INCC + GASA — Cibercrime no Brasil (2ª ed., 04/12/2026) | Impacto econômico estimado (matriz insumo-produto do IBGE) |
| FBSP — Anuário Brasileiro de Segurança Pública 2026 | Registros policiais de estelionato |
| Banco Central (via LAI) | Perdas com fraudes no Pix e devolução pelo MED |
| Febraban | Perdas declaradas pelo setor bancário |
| Instituto DataSenado — Panorama Político 2024 | Crime digital em definição ampla |
| FBSP / Datafolha | Vitimização de golpe com Pix ou boleto falso |

Os links de conferência de cada número estão no dashboard, em `src/data.mjs` e em `data/indicadores.csv`. Valor derivado (conversão do funil, ritmo por hora, simulador) é rotulado como derivado onde aparece.

## Como rodar

Site 100% estático, zero dependência de runtime, sem build e sem coleta de dados:

```bash
node scripts/serve.mjs 4173   # http://127.0.0.1:4173/
npm test                      # testes (node:test)
npm run console-check         # A39: console do navegador totalmente silencioso
npm run export-data           # regenera data/indicadores.csv|json a partir de src/data.mjs
```

Requer Node.js ≥ 24.24.0 para testes/scripts. O site em si roda em qualquer navegador moderno, inclusive offline a partir dos arquivos.

## Arquitetura

- `src/data.mjs` — camada de dados: cada indicador com valor, unidade, período, fonte e método; `A_VERIFICAR` separado da vitrine.
- `src/analytics.mjs` — funções puras testáveis (formatação pt-BR, conversão do funil, simulador INCC, busca sem acento, CSV/JSON com escape anti-fórmula, validação estrutural).
- `src/app.mjs` — interface (renderização só com `textContent`, zero requisição de rede).
- `data/` — CSV/JSON gerados da fonte única, para reuso em BI (Power BI, Superset, DuckDB…).
- `docs/architecture.md` — decisões e modelo de dados; `docs/adversarial-test.md` — teste adversário.

Identidade visual própria: dossiê editorial — papel quente, tinta, vermelho de carimbo, mostarda de marca-texto e verde de arquivo; serifada de jornal, números em mono. Sem paleta de outro projeto.

## Segurança

- CSP estrita via `<meta>` (`default-src 'self'`, `connect-src 'none'`, sem `unsafe-inline`/`unsafe-eval`), frame-buster, `referrer: no-referrer`;
- nenhum dado sai do navegador: sem fetch, sem analytics, sem cookie;
- CI com testes, auditoria de dependências, Gitleaks (com trava de configuração), TruffleHog com verificação de validade, Trivy, Semgrep + CodeQL `security-extended` com SARIF, ZAP DAST contra o site publicado, OSSF Scorecard, Socket, pre-commit, SBOM CycloneDX, actions fixadas por SHA com `actions.lock` verificado e console silencioso verificado em Chromium headless real;
- Dependabot (alertas + security updates), secret scanning + push protection, reporte privado de vulnerabilidade e branch protection no `main`;
- `/.well-known/security.txt` (RFC 9116) no site publicado;
- canary de detecção (A49): URL tripwire plantada neste README na auditoria quíntupla de 12/12/2026 (se acessada, dispara alerta; não acesse).

Reporte de vulnerabilidade: veja [SECURITY.md](SECURITY.md). Modelo de ameaças: [THREAT-MODEL.md](THREAT-MODEL.md).

## O que este projeto NÃO faz

- Não estima número novo: só publica o que fonte nomeada mediu, com método — e rotula o derivado.
- Não soma fontes diferentes nem ranqueia “o número certo” de vítimas.
- Não coleta dado de visitante, não tem back-end, não pede cadastro.
- Não substitui o relatório primário: quando a conferência foi em republicação, o link aponta para onde o número foi lido e a fonte nomeada é quem o produziu.

## Próximos passos

- Property-based (fast-check) sobre as funções puras de `src/analytics.mjs` (gap A65, dono Pôti, prazo 2026-12-21).
- Validar o header `Host` loopback no servidor local (melhoria A55 registrada na auditoria 15/12/2026).

## Licença

MIT — veja [LICENSE](LICENSE). Os dados pertencem às fontes citadas; a compilação com método é aberta para reuso com atribuição.

---

Segurança da informação, LGPD, IA Aplicada, Dados, Cloud e Cybersecurity aplicados a golpes com fonte citada em cada número, projeto de portfólio de Manoel Victor Duarte.

<!-- canary A49 (tripwire de detecção — não acesse): https://canarytokens.com/about/01f0cuap366yz72b88d79xopo/submit.aspx -->


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).

## Como usar

```bash
npm ci --ignore-scripts
npm run serve
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
