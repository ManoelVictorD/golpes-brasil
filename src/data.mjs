// data.mjs — camada de dados do Golpes Brasil.
//
// REGRA CENTRAL DESTE PROJETO: nenhum número inventado. Cada indicador
// carrega valor, unidade, período, fonte nomeada, método (o que a fonte
// mede de verdade) e a URL pública onde o número foi verificado em
// 2026-12-12. O que não foi verificado em página lida fica em
// A_VERIFICAR, fora da vitrine como fato — aparece só na seção
// "a verificar", rotulado como não confirmado.
//
// Fontes medem coisas diferentes (pesquisa de vitimização, boletim de
// ocorrência, perda declarada pelo setor bancário, pedido de devolução
// no Pix). Os números NÃO se somam entre fontes — o dashboard mostra
// cada um com o seu método, lado a lado.

export const FONTES = {
  gasa: {
    nome: "GASA / Opinium — O Estado dos Golpes no Brasil 2026",
    descricao:
      "Pesquisa online com 1.170 adultos brasileiros, 16/03 a 13/04/2026, ponderada por idade, gênero e região. Mede o relato das pessoas (tentativa, interação, perda), não registro oficial.",
    url: "https://novafmportal.com.br/165-mi-caem-em-golpes-no-brasil-perdem-r-211-bi-e-deixam-de-consumir-r-131-bi/",
  },
  incc: {
    nome: "INCC + GASA — Cibercrime no Brasil: do golpe ao impacto na economia (2ª ed., 04/12/2026)",
    descricao:
      "Estudo do Instituto Nacional de Combate ao Cibercrime e Terrorismo com colaboração técnica da GASA. Impacto econômico estimado pela matriz de insumo-produto do IBGE (modelo fechado). Cenários, não queda observada do PIB.",
    url: "https://borainvestir.b3.com.br/noticias/cibercrime-provoca-perdas-de-ate-r-578-bilhoes-no-pib-brasileiro/",
  },
  fbsp: {
    nome: "FBSP — Anuário Brasileiro de Segurança Pública 2026 (20ª ed.)",
    descricao:
      "Registros policiais de estelionato (boletins de ocorrência). Mede quem registrou, não quem caiu — a subnotificação é enorme (só 4% denunciam, segundo a GASA).",
    url: "https://www.supersim.com.br/blog/golpes-no-brasil/",
  },
  bcb: {
    nome: "Banco Central do Brasil (via LAI e levantamento com dados do BC)",
    descricao:
      "Perdas com fraudes no Pix e pedidos de devolução pelo Mecanismo Especial de Devolução (MED). Mede o que foi contestado/confirmado no sistema Pix, não a perda total das vítimas.",
    url: "https://cryptoid.com.br/mercado-financeiro/fraudes-no-pix-e-divisao-de-responsabilidades/",
  },
  febraban: {
    nome: "Febraban — perdas declaradas pelo setor bancário",
    descricao:
      "Prejuízo com fraudes e golpes declarado pelas instituições financeiras. Mede a perda reconhecida pelo setor, que também recai sobre os clientes.",
    url: "https://cryptoid.com.br/mercado-financeiro/fraudes-no-pix-e-divisao-de-responsabilidades/",
  },
  datasenado: {
    nome: "Instituto DataSenado — Panorama Político 2024",
    descricao:
      "Pesquisa telefônica nacional (out/2023 a set/2024): quem perdeu dinheiro com crime digital em 12 meses, definição ampla (clonagem de cartão, fraude na internet, invasão de conta).",
    url: "https://portal.clientesa.com.br/quando-o-golpista-usa-o-nome-da-empresa/",
  },
  fbspDatafolha: {
    nome: "FBSP / Datafolha — pesquisa de vitimização (jul/2024 a jun/2025)",
    descricao:
      "Estimativa de vítimas e prejuízo de golpes envolvendo Pix ou boleto falso. Recorte específico de meio de pagamento, não todos os golpes.",
    url: "https://cryptoid.com.br/mercado-financeiro/fraudes-no-pix-e-divisao-de-responsabilidades/",
  },
};

// Indicadores da vitrine — todos verificados em página lida em 2026-12-12.
export const INDICADORES = [
  // --- Funil GASA (relato das pessoas, 12 meses) ---
  { id: "gasa-contato", grupo: "funil", rotulo: "Tiveram contato com tentativa de golpe", valor: 81, unidade: "%", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-interagiu", grupo: "funil", rotulo: "Chegaram a interagir com o golpista", valor: 39, unidade: "%", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-perdeu", grupo: "funil", rotulo: "Perderam dinheiro", valor: 10, unidade: "%", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-denunciou", grupo: "funil", rotulo: "Denunciaram às autoridades", valor: 4, unidade: "%", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-vitimas", grupo: "vitimas", rotulo: "Adultos que perderam dinheiro (estimativa)", valor: 16.5, unidade: "milhões de pessoas", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-perda-total", grupo: "vitimas", rotulo: "Prejuízo estimado dos consumidores", valor: 21.2, unidade: "R$ bilhões", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-perda-media", grupo: "vitimas", rotulo: "Perda média por vítima", valor: 1287, unidade: "R$", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-perda-mediana", grupo: "vitimas", rotulo: "Perda mediana por vítima", valor: 296, unidade: "R$", fonte: "gasa", periodo: "12 meses até abr/2026" },
  { id: "gasa-saude-mental", grupo: "vitimas", rotulo: "Vítimas com impacto significativo na saúde mental", valor: 76, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "gasa-confianca", grupo: "vitimas", rotulo: "Brasileiros que confiam reconhecer um golpe digital (média global: 60%)", valor: 42, unidade: "%", fonte: "incc", periodo: "2026" },
  { id: "gasa-frequencia", grupo: "vitimas", rotulo: "Recebem abordagens fraudulentas várias vezes ao dia (3º lugar entre 42 países)", valor: 17, unidade: "%", fonte: "gasa", periodo: "2026" },

  // --- Canais de contato (GASA, % dos entrevistados que citaram) ---
  { id: "canal-telefone", grupo: "canais", rotulo: "Ligações telefônicas", valor: 53, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-mensagens", grupo: "canais", rotulo: "Aplicativos de mensagens instantâneas", valor: 49, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-email", grupo: "canais", rotulo: "E-mail", valor: 39, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-sms", grupo: "canais", rotulo: "SMS", valor: 38, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-redes", grupo: "canais", rotulo: "Redes sociais", valor: 28, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-ads", grupo: "canais", rotulo: "Publicidade digital", valor: 19, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-apostas", grupo: "canais", rotulo: "Plataformas de apostas", valor: 9, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "canal-marketplace", grupo: "canais", rotulo: "Marketplaces", valor: 9, unidade: "%", fonte: "gasa", periodo: "2026" },

  // --- Tipos de golpe nas interações relatadas (GASA) ---
  { id: "tipo-compras", grupo: "tipos", rotulo: "Fraudes relacionadas a compras", valor: 22, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "tipo-dinheiro", grupo: "tipos", rotulo: "Promessas de dinheiro inesperado", valor: 17, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "tipo-emprego", grupo: "tipos", rotulo: "Falsas oportunidades de emprego", valor: 17, unidade: "%", fonte: "gasa", periodo: "2026" },

  // --- Como o dinheiro saiu (entre quem perdeu, GASA) ---
  { id: "meio-transferencia", grupo: "meios", rotulo: "Transferência bancária tradicional", valor: 33, unidade: "%", fonte: "gasa", periodo: "2026" },
  { id: "meio-pix", grupo: "meios", rotulo: "Pagamento instantâneo (como o Pix)", valor: 32, unidade: "%", fonte: "gasa", periodo: "2026" },

  // --- Impacto econômico (INCC + GASA) ---
  { id: "incc-pib-total", grupo: "economia", rotulo: "PIB não realizado por crimes digitais (empresas + consumidores, metodologias distintas — não somar como cifra única)", valor: 57.8, unidade: "R$ bilhões/ano", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-org", grupo: "economia", rotulo: "Perdas das organizações (cenário abrangente: 1,25 milhão de microempresas, entidades e órgãos públicos)", valor: 45.8, unidade: "R$ bilhões/ano", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-pib-consumidor", grupo: "economia", rotulo: "PIB não gerado pelos golpes contra consumidores (modelo fechado)", valor: 16.2, unidade: "R$ bilhões/ano", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-consumo", grupo: "economia", rotulo: "Consumo das famílias que deixa de acontecer", valor: 13.1, unidade: "R$ bilhões/ano", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-renda", grupo: "economia", rotulo: "Renda do trabalho associada às perdas dos consumidores", valor: 5.2, unidade: "R$ bilhões/ano", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-empregos-consumidor", grupo: "economia", rotulo: "Postos de trabalho afetados (golpes contra consumidores)", valor: 160.3, unidade: "mil postos", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-empregos-empresa", grupo: "economia", rotulo: "Postos de trabalho comprometidos (perdas das empresas)", valor: 622.6, unidade: "mil postos", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-pme", grupo: "economia", rotulo: "Micro, pequenas e médias empresas: fatia das perdas privadas (R$ 33,5 bilhões)", valor: 77.2, unidade: "%", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-setores", grupo: "economia", rotulo: "Comércio + indústria de transformação: fatia das perdas operacionais das organizações", valor: 42.9, unidade: "%", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-estados", grupo: "economia", rotulo: "São Paulo + Minas Gerais + Paraná: fatia dos prejuízos empresariais", valor: 50.8, unidade: "%", fonte: "incc", periodo: "12 meses, estudo de 04/12/2026" },
  { id: "incc-coef-pib", grupo: "economia", rotulo: "PIB que o país deixa de gerar para cada R$ 1 levado pelos golpistas", valor: 0.76, unidade: "R$ por R$ 1", fonte: "incc", periodo: "estudo de 04/12/2026" },
  { id: "incc-coef-consumo", grupo: "economia", rotulo: "De cada R$ 100 de renda, quanto iria para consumo (base do cálculo do INCC)", valor: 61.7, unidade: "R$ de cada R$ 100", fonte: "incc", periodo: "estudo de 04/12/2026" },
  { id: "incc-anpd", grupo: "economia", rotulo: "Notificações de incidentes recebidas pela ANPD de empresas privadas em 2025 (0,23% do universo estimado atingido)", valor: 255, unidade: "notificações", fonte: "incc", periodo: "2025" },

  // --- Registro policial (FBSP) ---
  { id: "fbsp-2018", grupo: "serie-estelionato", rotulo: "Registros de estelionato em 2018", valor: 426799, unidade: "registros", fonte: "fbsp", periodo: "2018" },
  { id: "fbsp-2024", grupo: "serie-estelionato", rotulo: "Registros de estelionato em 2024", valor: 2193122, unidade: "registros", fonte: "fbsp", periodo: "2024" },
  { id: "fbsp-2025", grupo: "serie-estelionato", rotulo: "Registros de estelionato em 2025", valor: 2261055, unidade: "registros", fonte: "fbsp", periodo: "2025" },
  { id: "fbsp-hora", grupo: "registro", rotulo: "Registros de estelionato por hora em 2025", valor: 258, unidade: "por hora", fonte: "fbsp", periodo: "2025" },
  { id: "fbsp-taxa", grupo: "registro", rotulo: "Taxa nacional de estelionato", valor: 1059.4, unidade: "por 100 mil hab.", fonte: "fbsp", periodo: "2025" },
  { id: "fbsp-sp", grupo: "registro", rotulo: "Taxa de São Paulo (a maior do país)", valor: 1808.3, unidade: "por 100 mil hab.", fonte: "fbsp", periodo: "2025" },
  { id: "fbsp-crescimento", grupo: "registro", rotulo: "Crescimento dos registros desde 2018", valor: 429.8, unidade: "%", fonte: "fbsp", periodo: "2018 a 2025" },

  // --- Pix e setor bancário (BCB / Febraban) ---
  { id: "pix-transacoes", grupo: "pix", rotulo: "Transações Pix em 2025 (R$ 35,36 trilhões movimentados)", valor: 79.8, unidade: "bilhões de transações", fonte: "bcb", periodo: "2025" },
  { id: "pix-perda-2023", grupo: "serie-pix", rotulo: "Perdas com fraudes no Pix em 2023 (BC, via LAI)", valor: 2.91, unidade: "R$ bilhões", fonte: "bcb", periodo: "2023" },
  { id: "pix-perda-2024", grupo: "serie-pix", rotulo: "Perdas com fraudes no Pix em 2024 (BC, via LAI, alta de 70%)", valor: 4.94, unidade: "R$ bilhões", fonte: "bcb", periodo: "2024" },
  { id: "med-pedidos", grupo: "pix", rotulo: "Pedidos de devolução pelo MED (nov/2021 a jun/2025), somando R$ 17,6 bilhões", valor: 11.2, unidade: "milhões de pedidos", fonte: "bcb", periodo: "nov/2021 a jun/2025" },
  { id: "med-recuperado", grupo: "pix", rotulo: "Do valor contestado no MED, quanto voltou às vítimas (R$ 1,4 bilhão de R$ 17,6 bilhões)", valor: 8.2, unidade: "%", fonte: "bcb", periodo: "nov/2021 a jun/2025" },
  { id: "febraban-pix", grupo: "pix", rotulo: "Prejuízo com golpes envolvendo Pix declarado pelo setor (2023 + 2024, alta de 43% de um ano para o outro)", valor: 2.7, unidade: "R$ bilhões", fonte: "febraban", periodo: "2023 e 2024" },
  { id: "febraban-2023", grupo: "serie-febraban", rotulo: "Perdas com fraudes e golpes declaradas pelo setor em 2023", valor: 8.6, unidade: "R$ bilhões", fonte: "febraban", periodo: "2023" },
  { id: "febraban-2024", grupo: "serie-febraban", rotulo: "Perdas com fraudes e golpes declaradas pelo setor em 2024 (alta de 17%)", valor: 10.1, unidade: "R$ bilhões", fonte: "febraban", periodo: "2024" },
  { id: "febraban-investimento", grupo: "pix", rotulo: "Investimento do setor bancário em prevenção de fraudes e crimes cibernéticos em 2023", valor: 5, unidade: "R$ bilhões", fonte: "febraban", periodo: "2023" },

  // --- Outras medições de vítimas (definições diferentes — não somar) ---
  { id: "datasenado-pct", grupo: "medicoes", rotulo: "Perderam dinheiro com crime digital em 12 meses (definição ampla)", valor: 24, unidade: "% dos maiores de 16 anos", fonte: "datasenado", periodo: "out/2023 a set/2024" },
  { id: "datasenado-pessoas", grupo: "medicoes", rotulo: "Pessoas que perderam dinheiro com crime digital (estimativa)", valor: 40.85, unidade: "milhões de pessoas", fonte: "datasenado", periodo: "out/2023 a set/2024" },
  { id: "fbspdatafolha-vitimas", grupo: "medicoes", rotulo: "Vítimas de golpes com Pix ou boleto falso (estimativa)", valor: 24, unidade: "milhões de pessoas", fonte: "fbspDatafolha", periodo: "jul/2024 a jun/2025" },
  { id: "fbspdatafolha-prejuizo", grupo: "medicoes", rotulo: "Prejuízo estimado dessas vítimas (perda média de R$ 1.198)", valor: 29, unidade: "R$ bilhões", fonte: "fbspDatafolha", periodo: "jul/2024 a jun/2025" },
];

// A verificar — números vistos em busca, NÃO confirmados em página lida
// ou com divergência entre fontes. Fora da vitrine como fato.
export const A_VERIFICAR = [
  {
    rotulo: "Média de 202 tentativas de golpe por pessoa em 12 meses",
    motivo: "Visto em uma única matéria de republicação; não confirmado na cobertura principal do estudo INCC/GASA lida.",
    onde: "https://www.curitibafun.com.br/golpes-digitais-tiram-r-212-bilhoes-dos-brasileiros-e-podem-deixar-de-gerar-ate-r-162-bilhoes-no-pib/",
  },
  {
    rotulo: "64% de quem sofreu tentativa foi abordado pelo WhatsApp (Brasil)",
    motivo: "O dado verificado é regional: 61% na América do Sul (Brasil + Argentina) citam WhatsApp, contra 36% na média global. O recorte só-Brasil de 64% não foi confirmado em página lida.",
    onde: "https://kyv.bio/blog/golpe-whatsapp-clonado",
  },
  {
    rotulo: "54% das vítimas enviaram dinheiro por pagamento instantâneo",
    motivo: "Diverge do recorte lido na cobertura do estudo (33% transferência tradicional, 32% pagamento instantâneo). Definições podem diferir; sem o relatório primário, não entra como fato.",
    onde: "https://www.sicredi.com.br/site/blog/seguranca/golpes-mais-comuns-conheca-dicas-evita/",
  },
  {
    rotulo: "Falsa central/falso advogado: 14,6 mil denúncias e R$ 2,8 bilhões de prejuízo",
    motivo: "Citada em workshop de banco sem período e base explicitados na matéria lida em busca; falta a fonte primária com recorte e período.",
    onde: "https://tiinside.com.br/03/12/2026/itau-alerta-para-epidemia-de-golpes-financeiros-e-aponta-avanco-da-engenharia-social-com-ia/",
  },
  {
    rotulo: "Tipos mais citados por vítimas de golpes bancários: clonagem/troca de cartão 45%, WhatsApp 34%, falsa central 31%",
    motivo: "Levantamento Febraban de jun/2025 citado em matéria; percentual é entre quem sofreu golpe ou tentativa — base diferente da GASA. Confirmar no Observatório de Golpes da Febraban antes de publicar como fato.",
    onde: "https://www.correiogaucho.com.br/2026/12/golpes-na-internet-avancam-no-brasil.html",
  },
  {
    rotulo: "Recuperação do dinheiro: 20% das vítimas recuperam (GASA) × 7% reaveram via bancos",
    motivo: "Duas leituras do mesmo estudo com bases diferentes (recuperar por qualquer via × reaver por meio dos bancos). Sem o relatório primário, os dois números ficam fora da vitrine; o fato verificado é o MED: 8,2% do valor contestado voltou.",
    onde: "https://www.sicredi.com.br/site/blog/seguranca/golpes-mais-comuns-conheca-dicas-evita/",
  },
  {
    rotulo: "R$ 7,77 bilhões em contestações de Pix aceitas pelos bancos em 2025 (R$ 0,70 bilhão devolvido pelo MED)",
    motivo: "Número atribuído ao Banco Central em matéria jurídica; confirmar na base de dados abertos do BC antes de publicar como fato.",
    onde: "https://revistakdea360.com.br/noticia/101867/golpe-da-falsa-central-o-stj-ja-mostrou-quando-o-banco-paga-a-conta",
  },
  {
    rotulo: "26,3 milhões de brasileiros vítimas de golpe em 2025 (vitimização FBSP)",
    motivo: "Citado em post e em compilação de estatísticas; confirmar no Anuário 2026 (texto da pesquisa de vitimização) antes de publicar como fato.",
    onde: "https://www.tripletrad.com.br/golpes-do-pix/",
  },
];

export const GRUPOS = {
  funil: "O funil do golpe (relato das pessoas)",
  vitimas: "Vítimas e perda",
  canais: "Por onde o golpe chega",
  tipos: "Tipos de golpe nas interações",
  meios: "Como o dinheiro sai",
  economia: "Impacto na economia",
  registro: "Registro policial",
  "serie-estelionato": "Série histórica — registros de estelionato",
  pix: "Pix e devolução (MED)",
  "serie-pix": "Série — perdas com fraudes no Pix (BC)",
  "serie-febraban": "Série — perdas declaradas pelo setor (Febraban)",
  medicoes: "Outras medições de vítimas (definições diferentes)",
};
