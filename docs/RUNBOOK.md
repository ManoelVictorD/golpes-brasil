# Runbook de operacao: Golpes Brasil

Procedimento derivado do README, dos workflows em `.github/workflows/`
e de `docs/SLO.md` e `docs/ROLLBACK.md` deste repositorio. Nada aqui
foi inventado: sem endpoint, contato ou etapa que o repositorio nao
tenha.

## Escopo

Dashboard publico e estatico dos golpes no Brasil, com fonte citada
em cada numero, publicado no GitHub Pages. Sem back-end, sem banco,
sem autenticacao e sem coleta de dados de visitante, como registra
`SECURITY.md`.

## Subida local

Comandos do README, na raiz do repositorio:

```bash
node scripts/serve.mjs 4173
npm test
```

O servidor local serve em http://127.0.0.1:4173/ e `npm test` roda a
suite node:test. `npm run serve` e o atalho do mesmo servidor.

## Publicacao

O workflow `pages.yml` publica o site no GitHub Pages a partir da
branch principal. Publicacao so com `ci.yml` verde no commit: a
suite, o console-check e o design-lint fazem parte da verificacao.

## Saude e verificacao

- Uptime: `uptime.yml` verifica o site publicado.
- DAST: `zap.yml` roda o OWASP ZAP baseline contra o Pages.
- CI de push: `ci.yml`, `secret-scan.yml`, `scorecard.yml`,
  `socket.yml` e `pre-commit.yml`. Mutacao agendada: `elevacao.yml`.
- Numero sem fonte verificada nao entra na vitrine: fica na secao
  a verificar, como manda o README.
- Objetivo de `docs/SLO.md`: demonstracao ou servico disponivel e
  integro, com orcamento de erro mensal de 1% das verificacoes de
  uptime quando ha uptime. Falha de deteccao so fecha com recuperacao
  verificada, nunca por silencio.
- Nunca acesse a URL do canario A49, em nenhuma hipotese: ela existe
  para detectar acesso indevido, nao para teste.

## Incidente

- Site fora do ar ou adulterado: reverta para o ultimo commit
  integro e republica pelo `pages.yml`; nao edite o artefato
  publicado.
- Numero errado publicado: corrija na fonte do dado no
  repositorio, com a fonte citada, e registre no CHANGELOG.
- Plano completo em `INCIDENT-RESPONSE.md`, com exercicio tabletop
  registrado e proximo exercicio trimestral ali datado.
- Registre o observado, o commit em producao e o horario antes de
  corrigir. Correcao entra pelo fluxo normal, com CI verde, nunca por
  edicao direta no artefato publicado.
- Vulnerabilidade ou segredo exposto nunca vai para issue publica:
  siga o canal privado de `SECURITY.md`. Duvida de uso e bug sem
  detalhe exploravel seguem os templates citados em `SUPPORT.md`.

## Rollback

1. Identifique a ultima release ou tag boa em GitHub Releases.
2. Restaure o artefato dela sem tocar dado do usuario.
3. Verifique a demonstracao abrindo, o console limpo e a suite verde
   no commit restaurado.
4. Registre causa e correcao no CHANGELOG antes de nova release.
Pages: redeploy do commit da tag boa pelo workflow de publicacao.
Drill: exercitar este roteiro a cada release maior, como manda
`docs/ROLLBACK.md`.
