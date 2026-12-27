# SLO e recuperação — Golpes Brasil

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Limitação adaptativa no cliente (ESP-10, A183), 2026-12-27

Decisão registrada: não existe cliente chamando serviço com cota ou rejeição por sobrecarga. Ao abrir, o painel não busca número em API alguma; indicadores, fontes e coeficientes do simulador são arquivo estático versionado, e a disponibilidade é a da hospedagem estática. Por isso não há contador de tentados e aceitos para inventar: se um dia entrar chamada externa com cota, a limitação adaptativa entra junto, com janela declarada e recusa local, antes de a chamada subir. Números próprios do produto seguem no orçamento de erro da demonstração acima.
