# Privacidade — Golpes Brasil

- **Telemetria de terceiros: nenhuma.** Sem analytics, pixel ou fonte
  externa rastreável na demonstração.
- **Dado local fica local.** O que a interface guarda no navegador
  (localStorage/IndexedDB, quando usa) serve só ao funcionamento no
  próprio dispositivo, com expiração e caminho de apagar/exportar na
  própria interface quando há dado do usuário.
- **Minimização:** só o campo necessário à tarefa; nada de CPF, senha
  ou dado sensível em log, URL ou armazenamento em claro.
- **Base legal e finalidade:** execução da tarefa pedida pelo usuário;
  nenhum compartilhamento com terceiros além do serviço que o próprio
  usuário configurar explicitamente.
- **Direitos:** apagar os dados locais do navegador encerra o
  tratamento local; dúvidas pelo canal do SECURITY.md.

## Programa de governança em privacidade (LGPD, art. 50), 2026-12-27

Não há dado pessoal neste produto: os indicadores são agregados públicos com fonte e data, e o valor que a pessoa digita no simulador de impacto é calculado no navegador, sem envio, sem conta e sem histórico. O programa proporcional registra essa ausência a partir do fluxo real e mantém as salvaguardas que fazem sentido: nenhum rastreador, nenhuma requisição externa ao abrir, busca e filtro só sobre o dado estático e exportação gerada localmente. Risco residual é a pessoa digitar valor que a identifique em tela compartilhada; a mitigação é não persistir o valor e não colocá-lo em endereço ou título. Incidente: como não há base de titulares, vazamento de dado pessoal não tem origem aqui; se um dia entrar coleta, o programa exige avaliação de impacto, base legal e plano do art. 48 antes de subir. Efetividade: testes de segurança e de dado no CI e revisão desta seção a cada rotação.
