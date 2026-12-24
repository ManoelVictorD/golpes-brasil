# Produto: Golpes Brasil

Dashboard público dos golpes no Brasil com fonte citada em cada número (GASA, INCC, FBSP, Banco Central, Febraban, DataSenado). Site estático, zero dependência de runtime, nenhum número inventado.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): números de golpes citados por terceiros com fonte, período e método conferidos a partir do dashboard, definição registrada sem telemetria coletada hoje.

Oportunidades a partir da dor real:
- dados de golpes vivem espalhados e medem coisas diferentes sem o leitor perceber
- manchete soma vitimização, boletim de ocorrência e perda bancária como se fossem o mesmo número
- número sem fonte circula e ninguém sabe o que foi verificado
- quem quer agir não sabe em que etapa do funil a prevenção rende mais

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| dashboard estático com fonte citada em cada número e seção a verificar | adotada | transparência de método é o produto, não enfeite |
| relatório em PDF anual fechado | adiada como derivado | envelhece rápido e não permite filtrar nem exportar |
| raspagem automática de notícias com números novos | descartada | importaria número não verificado para a vitrine, contra a regra do projeto |
| calculadora de risco pessoal por perfil | descartada | exigiria dado pessoal e prometeria precisão que as fontes não sustentam |

Hipótese: mostrar método e período ao lado de cada número reduz a leitura errada de que as fontes se contradizem. Teste de suposição: apresentar os três totais de vítimas a 5 leitores e pedir explicação da diferença; limiar hipotético de 4 em 5 citando método distinto. Sem amostra coletada.

## ESP-01 Produto: Kano (hipótese, sem amostra)

Classificação hipotética de produto, sem questionário aplicado e sem coeficiente inventado. Regra: funcionalidade Obrigatória incompleta reprova o lançamento; Indiferente e Reversa só permanecem com a justificativa registrada na tabela.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| fonte citada em cada número com período e método | Obrigatória | sem isso o dashboard vira mais uma manchete |
| seção a verificar fora da vitrine como fato | Obrigatória | número não confirmado não pode parecer fato |
| funil do golpe com conversão derivada rotulada | Unidimensional | quanto mais clara a derivação, maior o entendimento |
| tabela completa filtrável com exportação CSV e JSON | Unidimensional | reuso dos dados cresce com a facilidade de filtrar e baixar |
| simulador de impacto no PIB com coeficientes publicados | Atrativa | traduz o agregado para um valor hipotético compreensível |
| relógio derivado do ritmo anual de registros | Atrativa | torna a escala temporal palpável sem inventar dado |
| site estático sem coleta de dados | Indiferente | o leitor não percebe, mas é coerente com o tema; justificado por privacidade e custo zero |
| gráficos decorativos sem dado novo | Indiferente | não mudam a decisão do leitor; mantidos só onde carregam número |
| ranking de cidades mais golpeadas sem base comparável | Reversa | criaria comparação injusta entre métodos diferentes; recusado |
| alerta em tempo real de golpe novo | Reversa | exigiria fonte contínua verificada que não existe; prometeria o que não entrega |

## ESP-01 Produto: CD3 (custo de atraso dividido pela duração)

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto (unidade relativa de 1 a 10), sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| página de método comparando as quatro medições em linguagem simples | 9 | 1 | 9,00 |
| exportação de citação pronta por número com fonte e data | 8 | 2 | 4,00 |
| série histórica do funil quando nova edição da pesquisa sair | 6 | 2 | 3,00 |
| versão imprimível de uma página para palestra e escola | 5 | 2 | 2,50 |
| alerta de frescor quando uma fonte passar de 12 meses | 7 | 3 | 2,33 |

## ESP-01 Produto: pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas e a resposta de cada uma:

- Causa: leitor soma os totais de vítimas e divulga número errado citando o dashboard. Resposta: mitigação: tabela quem mede o quê e avisos de não soma junto aos totais; dono: mantenedor.
- Causa: fonte atualiza o número e o dashboard fica desatualizado sem ninguém notar. Resposta: sinal precoce: data de verificação visível por fonte; decisão: revisão programada a cada nova edição; dono: mantenedor.
- Causa: valor derivado é lido como medido. Resposta: mitigação: rótulo de derivado onde aparece; dono: mantenedor.
- Causa: número a verificar é capturado em imagem e circula como fato. Resposta: mitigação: rotulagem visual distinta e fora da vitrine; dono: mantenedor.
- Causa: simulador de PIB é usado como previsão oficial. Resposta: mitigação: coeficientes publicados citados e hipótese declarada na tela; dono: mantenedor.
