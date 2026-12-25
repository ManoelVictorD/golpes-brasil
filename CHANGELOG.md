# Changelog — Golpes Brasil

## [Não publicado]

### Corrigido
- Afirmações do placeholder de número inválido atualizadas de travessão para hífen, acompanhando o texto visível atual (auditoria quíntupla de 2026-12-25).

## 1.0.0 — 2026-12-12

- Dashboard público dos golpes no Brasil com fonte citada em cada
  número: funil GASA (81% → 39% → 10% → 4%), canais e tipos, registro
  policial FBSP (2.261.055 em 2025), Pix/MED (Banco Central, 8,2% de
  devolução), impacto econômico INCC+GASA com simulador de
  coeficientes, comparativo “quem mede o quê”, tabela completa com
  filtro/busca/exportação CSV e JSON.
- Seção “a verificar” com números não confirmados fora da vitrine.
- Site estático sem build, zero dependência de runtime, identidade
  visual própria (dossiê editorial), CSP estrita, console silencioso
  verificado, CI completo de segurança e Pages via workflow.

- Publicação verificada em 12/12/2026: CI verde (10 jobs + dependency
  review em PR), Pages 200, ZAP sem finding HIGH, branch protection
  ativa no `main` (checks obrigatórios, sem exigência de PR) e este
  commit como prova de push via API com a proteção ativa.
