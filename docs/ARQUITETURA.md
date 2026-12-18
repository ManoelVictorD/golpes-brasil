# Arquitetura — Golpes Brasil

## C4 nível 1 — contexto
Dashboard público dos golpes no Brasil com fonte citada em cada número (GASA, INCC, FBSP, Banco Central, Febraban, DataSenado). Site estático, zero dependência de runtime, nenhum número inventado. atende a persona de `docs/PRODUTO.md`. Fronteiras:
usuário/navegador ou cliente da API de um lado; este repositório do
outro; serviços externos só os declarados no README, nenhum implícito.

## C4 nível 2 — contêineres
- Interface/serviço deste repositório (código-fonte na raiz/`src/`).
- Testes automatizados no CI como contêiner de verificação.
- Release fechada (tag SemVer → SBOM + atestação) como entrega.

## Regras (fitness)
Núcleo de regra puro e testável; borda (UI/rede/disco) depende do
núcleo. Timeout e erro genérico em toda chamada externa; idempotência
onde há escrita repetível. Decisões novas viram ADR em `docs/adr/`.
