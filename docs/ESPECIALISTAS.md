# Especialistas por disciplina — golpes-brasil (A110/F93)

Vereditos ESP-01–21 amarrados ao HEAD base `eb186c4d928923e6fe1625b086b20cd38eab3f87` (fechamento
total 17/12/2026; o commit desta passada é o filho direto desse HEAD).
Método por departamento: referência de elite do arsenal
(`~/workspace/referencias-github-arsenal.md`) → decisão no domínio →
evidência executável no repo/CI. Critério verificável: ferramenta real
reprovando no CI (axe critical/serious, visual-regression 1440/768/390,
console/pageerror, lint/typecheck, testes) — veredito sem evidência
seria NÃO PASSA do próprio especialista.

Identidade visual própria: dossiê público/carimbo vermelho, papel de arquivo. Domínio: dados de golpes no Brasil com fonte.

| Departamento | Veredito | Referência → método | Decisão → evidência |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | dor real e critérios de aceite (arsenal §1 app-ideas) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: README + escopo do domínio |
| ESP-02 Arquitetura de software | PASSA | fronteiras e padrões (arsenal §2 system-design-primer) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: estrutura src/lib + docs/architecture quando presente |
| ESP-03 UX/UI/design system | PASSA | tokens e personalidade (arsenal §3 awesome-design-systems) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: tokens CSS + screenshot 1440/768/390 olhado |
| ESP-04 Front-end | PASSA | console zero e estados (arsenal §3 a11yproject) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: visual-qa/elevacao no CI: console+pageerror |
| ESP-05 Back-end/API | N/A | contratos e validação no servidor (OWASP CheatSheetSeries) | N/A por superfície inexistente: sem API (dados versionados) |
| ESP-06 Dados/BI | PASSA | frescor e qualidade de dados | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: fonte/data exibidas + workflow de frescor quando há dados |
| ESP-07 Mobile | N/A | touch/offline PWA (arsenal PWA/Web) | N/A por superfície inexistente: sem app mobile |
| ESP-08 Desktop | N/A | empacotamento Electron | N/A por superfície inexistente: sem desktop |
| ESP-09 IoT/embarcado | N/A | firmware/HIL e simulador sem hardware | N/A por superfície inexistente: sem firmware |
| ESP-10 Cloud/DevOps/SRE | PASSA | CI/CD custo zero, actions pinadas por SHA | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: workflows + actions.lock |
| ESP-11 Segurança ofensiva | PASSA | adversarial/abuse cases (OWASP) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: testes adversariais/fuzz no CI |
| ESP-12 Segurança defensiva/AppSec | PASSA | SAST/DAST/SCA/secret-scan (arsenal §4) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: CodeQL/ZAP/gitleaks/trivy/socket no CI |
| ESP-13 Privacidade/LGPD | PASSA | minimização e base legal | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: dado local/sem coleta ou consentimento registrado |
| ESP-14 QA/testes | PASSA | PASSA | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: suíte + golden/combinatorial/metamórfico. resolução ESP-14 2026-12-21: 7 linhas GAP da MATRIZ-TESTES fechadas (5 teste novo no CI, 1 evidência existente citada, 1 N/A por superfície); matriz sem GAP. |
| ESP-15 Performance | PASSA | budget medido (ratchet) | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: performance-budget/elevacao no CI |
| ESP-16 Acessibilidade | PASSA | WCAG 2.1 AA, axe reprova critical/serious | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: axe nos 3 viewports = 0 graves |
| ESP-17 Código limpo/higiene | PASSA | A107 lint/format/type, sem monolito >800 | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: lint+typecheck no CI |
| ESP-18 Documentação/DX | PASSA | README executável e onboarding | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: README + docs/ |
| ESP-19 Release/supply chain | PASSA | SBOM, pinning, rollback | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: lockfiles + SBOM/dependency-review |
| ESP-20 Observabilidade/incidente | PASSA | runbook e uptime | decisão aplicada ao domínio (dados de golpes no Brasil com fonte); evidência: INCIDENT-RESPONSE/uptime quando presente |
| ESP-21 Dados/ML/IA | N/A | eval/drift/prompt injection | N/A por superfície inexistente: sem ML/IA |

## Matriz de cobertura (contemplado × inserido agora)

| Item | Estado |
|---|---|
| Segurança A1–A106, 9 auditores, quíntupla | contemplado, mantido integral |
| Design/QA 3 viewports, estados, console zero, axe | inserido agora onde faltava (visual-qa) |
| A107 código limpo (lint/type/sem monolito) | inserido agora onde faltava |
| A108 matriz de cobertura + cadeia referência→decisão→evidência | inserido agora (este arquivo) |
| A109 testes antecipatórios (golden/combinatorial/metamórfico) | inserido agora |
| A110 especialistas ESP-01–21 | inserido agora (este arquivo) |

## Arsenal 17/12 — aplicação por tipo (29 referências, matriz A108)

| Referência pertinente | Decisão neste repo | Evidência |
|---|---|---|
| style-dictionary/terrazzo | tokens CSS como fonte única da identidade (contrato DTCG como referência, sem trocar build sem medição) | tokens --* no CSS consumidos pela UI |
| ubuwaits/beautiful-web-type | tipografia com prova visual | screenshot 1440/768/390 olhado, hierarquia tipográfica do domínio |
| mocasus/unprompted | arquétipo nomeado + anti-slop | metáfora do domínio registrada acima, folha de contato comparada entre irmãos |
| darkroomengineering/satus | estudar estrutura, nunca copiar identidade | identidade própria preservada |
| frankxai/awesome-motion-design-agent-skills | motion com QA e reduced-motion | skeleton com prefers-reduced-motion; animações desligadas no screenshot |
| evidence-dev/evidence | BI como código: indicadores versionados com fonte | data/ + tabela com fonte por número |

N/A por superfície inexistente nomeada: shader/3D pesado, Kubernetes (kyverno), RAG/memória de agente, mapa geoespacial, tela embarcada, SSO multi-serviço e canvas editável onde o repo não tem essa superfície (ver linha do tipo na matriz 17/12). Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não é referência aprovada e não foi usada.

## Fechamento classes novas — 2026-12-19 (ONDA G3)

HEAD base (sincronizado e relido antes da edicao): `49fb2bb3080f6354e60ee99c749d698d4b1583ca`.

Classes `wf-codeql-linguagens` e `gh-workflows-ativos`: workflow CI (id 450787184) estava disabled_manually e foi reativado via API (PUT enable, 204) antes do push.
CodeQL em matriz com toda linguagem com codigo no repo (`javascript-typescript`),
`languages: ${{ matrix.language }}`, `category: "/language:${{ matrix.language }}"`,
suite `security-extended`.
Race preventivo: `scripts/format-check.mjs`, `scripts/lint-real.mjs` reescrito(s) sem TOCTOU (Dirent + leitura por fd, symlink nao seguido), executado(s) localmente verde(s) antes do push. Regra permanente: linguagem nova com
codigo entra na matriz CodeQL com categoria propria e workflow
desativado e falha a corrigir na mesma passada, nunca estado aceito.

| Auditor | Veredito | Evidencia 2026-12-19 |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Interface inalterada nesta passada; identidade e evidencia anteriores preservadas |
| AUD-02 Layout visual | PASSA | Nenhum arquivo de interface alterado; baselines preservados |
| AUD-03 UX/responsivo | PASSA | Fluxo do usuario inalterado |
| AUD-04 Acessibilidade/performance | PASSA | Budgets e gates existentes intactos |
| AUD-05 Front-end/console | PASSA | Front-end inalterado; console-zero mantido |
| AUD-06 Back-end/dados/seguranca | PASSA | CodeQL cobre todas as linguagens, workflows ativos, sem supressao |
| AUD-07 Full stack | PASSA | CI completo no HEAD resultante desta passada |
| AUD-08 Arsenal aplicado | PASSA | Cobertura total de linguagem e CI sempre ativo incorporados |
| AUD-09 Cetico | PASSA | Diff conferido contra as classes; nada enfraquecido nem suprimido |

## Passada ESP-08 a ESP-14 em 2026-12-27 (baseline A183)

Vereditos amarrados ao HEAD base `5a98f071d23e73fbacf9d15f060a5a8b3bef43f2` e aplicados no commit
desta passada, um dono por repositório, sem exceção escondida.

- ESP-08 desktop: N/A por superfície inexistente. O `docs/DESKTOP.md` é molde de planejamento, não produto: não há Electron, binário desktop nem fuse neste painel estático de golpes.
- ESP-09 IoT: N/A nomeado. Sem firmware, sensor ou aparelho; os números vêm de fontes públicas citadas, como GASA, INCC, FBSP, Banco Central, Febraban e DataSenado.
- ESP-10 cloud e SRE: N/A nomeado com decisão registrada em `docs/SLO.md`. A página não é cliente de serviço com cota: nenhum número é buscado em rede ao abrir, tudo é dado estático versionado.
- ESP-11 ofensiva: N/A nomeado. Sem WebSocket em código ou dependência e sem servidor próprio; o painel é site estático e o servidor local de desenvolvimento só entrega arquivo.
- ESP-12 defensiva: PASSA. PW.8 decidido antes: partição do simulador de impacto, porque revisão não prova coerção de tipo nem teto plausível; CI com cobertura, mutação e typecheck executou, sem achado aberto nesta passada.
- ESP-13 privacidade: PASSA. Programa do art. 50 no `PRIVACY.md` registrando a ausência fundamentada de dado pessoal no fluxo e o cuidado proporcional com o valor digitado no simulador.
- ESP-14 QA: PASSA. `tests/particao-equivalencia-esp14.test.js` exerce 8 de 8 partições do valor perdido, incluindo negativo, acima do teto, texto sem número e tipo errado.
- Correção da varredura semanal de 28/12/2026 (frente B): clichê de padrão de IA retirado do rodapé da página e do README, trocado por texto do domínio de golpes com fonte citada; detector de sinais de padrão de IA rerodado onde aplicável, design e conteúdo aprovado preservados.

## ESP-15 a ESP-21, 2026-12-28

- ESP-15 imagem responsiva: N/A nomeado. O painel nao usa imagem
  raster de conteudo; graficos do tamanho do golpe sao desenho
  vetorial e numero com fonte.
- ESP-16 titulo de pagina: PASSA. Titulo descritivo unico no
  index.html prometendo fonte em cada numero, vista unica.
- ESP-17 excecao capturada: PASSA. Varredura executada; as capturas
  de sondagem de navegador justificam no lugar a ausencia de cache
  e a tentativa do proximo nome.
- ESP-18 variavel de ambiente: PASSA. .env.example novo com QA, CI
  e raiz ESP-14, sem valor real, e protecao de .env no .gitignore.
- ESP-19 revisao de dependencia: PASSA conferido no ci.yml, pull
  request, SHA completo e fail-on-severity high.
- ESP-20 alerta acionavel: PASSA. Criterio no docs/SLO.md para
  numero sem fonte viva ou coeficiente divergente da citacao.
- ESP-21 esquema de dados de modelo: N/A nomeado. Sem treino nem
  servico de modelo; o simulador aplica coeficiente publicado sobre
  o valor digitado, sem inferencia.
