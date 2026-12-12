# Modelo de Ameaças — Golpes Brasil

Site estático público (GitHub Pages), sem back-end, sem autenticação,
sem coleta de dados. O ativo principal é a **integridade dos números**
— um dashboard de golpes com número errado ou adulterado destrói a
credibilidade que ele existe para construir.

## Ativos

- Conteúdo publicado (números, fontes, método) e sua reputação;
- Repositório e cadeia de suprimentos do CI (Actions, dependências);
- Conta do mantenedor no GitHub.

## Ameaças e mitigações

| Ameaça | Mitigação |
|---|---|
| Número errado/inventado publicado como fato | Camada de dados com fonte+URL+período obrigatórios, validação estrutural em teste/CI, seção “a verificar” fora da vitrine, derivado rotulado |
| Adulteração do conteúdo publicado | Branch protection com checks obrigatórios, Actions fixadas por SHA + `actions.lock`, deploy só via workflow do `main` |
| XSS pela busca/simulador (entrada do visitante) | Renderização só com `textContent`, CSP estrita sem `unsafe-inline`, fuzz determinístico das funções de entrada |
| Clickjacking / framing do dashboard | Frame-buster em JS (Pages não permite header `frame-ancestors`; diretiva fora da meta para manter o console silencioso) |
| Segredo vazado no repo ou no histórico | Gitleaks com trava de configuração (A51) + TruffleHog com verificação de validade + secret scanning/push protection + pre-commit |
| Dependência ou Action comprometida | SHA pin + lockfile verificado, Dependabot, Socket (comportamento), Trivy, `npm audit`, dependency review em PR, permissões mínimas por job |
| Injeção de fórmula no CSV exportado | Escape de célula com prefixo anti-fórmula (`=`, `+`, `-`, `@`) e aspas duplicadas, coberto por teste/fuzz |
| Sondagem silenciosa do repositório | Canary de detecção do tipo URL (A49) plantada no README — alerta se acessada; nunca canary de credencial |
| Site fora do ar sem ninguém saber | Monitoramento horário de uptime com issue de alerta (A28), ZAP semanal contra o site publicado |

## Fora de escopo (com motivo)

- Autenticação, sessão, RLS, pagamentos, upload: não existem neste
  projeto (site estático sem dado de usuário) — itens de back-end da
  baseline não se aplicam porque não há back-end.
- Headers de segurança por HTTP: o GitHub Pages não permite header
  customizado; compensação é CSP via `<meta>`, frame-buster e ausência
  total de requisição de rede a partir da página. Findings de header
  do ZAP aparecem como MEDIUM/LOW e não bloqueiam; HIGH bloqueia.

## Canary (A49)

Criação tentada em 12/12/2026 pelo método do lote (POST ao endpoint
`generate` do canarytokens.org, tipo web): 3 tentativas, nenhuma
completou — a sessão de execução caiu durante a requisição e nenhum
token foi retornado (evidência no log do lote 12/12). A URL canary
será plantada no README e aqui assim que o token existir; nenhuma
URL falsa ocupa o lugar. Item de melhoria (A49), sem bloquear as
demais camadas, que estão todas ativas.
