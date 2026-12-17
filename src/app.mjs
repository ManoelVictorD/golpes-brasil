// app.mjs — interface do Golpes Brasil.
// Renderização só com createElement/textContent (nenhum innerHTML com
// dado), zero requisição de rede, zero console. Frame-buster compensa
// a ausência de header no GitHub Pages (A7/A39).

import { INDICADORES, FONTES, A_VERIFICAR, GRUPOS } from "./data.mjs";
import {
  formatarNumero,
  formatarValor,
  porId,
  porGrupo,
  conversaoFunil,
  simularImpacto,
  registrosDesde,
  variacaoPct,
  buscar,
  gerarCsv,
  gerarJson,
} from "./analytics.mjs";

if (window.top !== window.self) {
  try {
    window.top.location = window.self.location.href;
  } catch {
    document.documentElement.textContent = "";
  }
}

const $ = (sel) => document.querySelector(sel);

function el(tag, classe, texto) {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
}

function linkFonte(chave) {
  const f = FONTES[chave];
  const a = el("a", null, f.nome);
  a.href = f.url;
  a.rel = "noopener noreferrer";
  return a;
}

for (const p of document.querySelectorAll("[data-fonte]")) {
  p.replaceChildren("Fonte: ", linkFonte(/** @type {any} */(p).dataset.fonte)); // substitui o pré-renderizado, sem duplicar
}

// ---------- KPIs de capa ----------
$("#kpi-contato").textContent = formatarValor(porId("gasa-contato"));
$("#kpi-vitimas").textContent = formatarValor(porId("gasa-vitimas")).replace(" de pessoas", "");
$("#kpi-registro").textContent = formatarNumero(porId("fbsp-2025").valor);
$("#kpi-med").textContent = formatarValor(porId("med-recuperado"));

// ---------- barras genéricas ----------
function barras(container, indicadores, { max = null, classe = "", aoClicar = null } = {}) {
  const teto = max ?? Math.max(...indicadores.map((i) => i.valor));
  for (const ind of indicadores) {
    const linha = el("button", "barra-linha");
    linha.type = "button";
    linha.dataset.id = ind.id;
    const fundo = el("span", "barra-fundo");
    const pre = el("span", `barra-preenchimento ${classe}`.trim());
    pre.style.width = `${Math.max(1.5, (ind.valor / teto) * 100)}%`;
    pre.style.display = "block";
    fundo.append(pre);
    linha.append(el("span", "barra-rotulo", ind.rotulo), fundo, el("span", "barra-valor", formatarValor(ind)));
    if (aoClicar) linha.addEventListener("click", () => aoClicar(ind, linha));
    container.append(linha);
  }
}

function detalheIndicador(ind) {
  return `${ind.rotulo}: ${formatarValor(ind)} (${ind.periodo}). Fonte: ${FONTES[ind.fonte].nome}.`;
}

// ---------- funil ----------
const etapas = ["gasa-contato", "gasa-interagiu", "gasa-perdeu", "gasa-denunciou"].map(porId);
const funilBox = $("#funil-grafico");
const funilDetalhe = $("#funil-detalhe");
etapas.forEach((ind, idx) => {
  const b = el("button", "funil-etapa");
  b.type = "button";
  b.dataset.id = ind.id;
  const fundo = el("span", "funil-barra-fundo");
  const barra = el("span", "funil-barra");
  barra.style.width = `${ind.valor}%`;
  barra.style.display = "block";
  fundo.append(barra);
  b.append(el("span", "funil-rotulo", ind.rotulo), fundo, el("span", "funil-valor", formatarValor(ind)));
  b.addEventListener("click", () => {
    for (const x of funilBox.children) x.classList.remove("ativa");
    b.classList.add("ativa");
    if (idx === 0) {
      funilDetalhe.textContent = detalheIndicador(ind);
    } else {
      const conv = conversaoFunil(etapas[idx - 1].id, ind.id);
      funilDetalhe.textContent =
        `${detalheIndicador(ind)} Conversão derivada: ${formatarNumero(conv)}% de quem estava na etapa anterior ` +
        `(${formatarValor(etapas[idx - 1])} → ${formatarValor(ind)}).`;
    }
  });
  funilBox.append(b);
});
funilDetalhe.textContent =
  "Conversão derivada do funil: de quem teve contato, " +
  `${formatarNumero(conversaoFunil("gasa-contato", "gasa-interagiu"))}% interagiram; ` +
  `de quem interagiu, ${formatarNumero(conversaoFunil("gasa-interagiu", "gasa-perdeu"))}% perderam dinheiro; ` +
  `e só ${formatarNumero(conversaoFunil("gasa-perdeu", "gasa-denunciou"))}% de quem perdeu denunciou.`;

// ---------- canais / tipos / meios ----------
const canaisDetalhe = $("#canais-detalhe");
const aoClicarCanal = (ind, linha) => {
  for (const x of document.querySelectorAll("#canais .barra-linha")) x.classList.remove("ativa");
  linha.classList.add("ativa");
  canaisDetalhe.textContent = detalheIndicador(ind);
};
barras($("#canais-grafico"), porGrupo("canais"), { max: 100, aoClicar: aoClicarCanal });
barras($("#tipos-grafico"), porGrupo("tipos"), { max: 100, classe: "mostarda", aoClicar: aoClicarCanal });
barras($("#meios-grafico"), porGrupo("meios"), { max: 100, classe: "verde", aoClicar: aoClicarCanal });
canaisDetalhe.textContent = detalheIndicador(porId("canal-telefone"));

// ---------- séries de colunas ----------
function serie(container, indicadores, rotuloDe) {
  const teto = Math.max(...indicadores.map((i) => i.valor));
  const box = el("div", "serie");
  for (const ind of indicadores) {
    const col = el("div", "serie-coluna");
    const barra = el("div", "serie-barra");
    barra.style.height = `${Math.max(8, (ind.valor / teto) * 180)}px`;
    col.append(
      el("span", "serie-valor", formatarValor(ind)),
      barra,
      el("span", "serie-ano", rotuloDe(ind)),
    );
    box.append(col);
  }
  container.append(box);
}
serie($("#serie-estelionato"), porGrupo("serie-estelionato"), (i) => i.periodo);
serie($("#serie-pix"), porGrupo("serie-pix"), (i) => i.periodo);
serie($("#serie-febraban"), porGrupo("serie-febraban"), (i) => i.periodo);

// ---------- registro policial: mini-lista + relógio derivado ----------
const registroMini = $("#registro-mini");
for (const id of ["fbsp-taxa", "fbsp-sp", "fbsp-crescimento"]) {
  const ind = porId(id);
  registroMini.append(el("li", null, `${ind.rotulo}: ${formatarValor(ind)} (${ind.periodo}).`));
}
const inicio = Date.now();
const relogio = $("#relogio-contagem");
const atualizarRelogio = () => {
  relogio.textContent = formatarNumero(registrosDesde(Date.now(), inicio, porId("fbsp-hora").valor));
};
atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// ---------- Pix / MED ----------
barras(
  $("#med-grafico"),
  [
    { id: "med-contestado", rotulo: "Valor contestado nos pedidos (base 100%)", valor: 100, unidade: "%", fonte: "bcb", periodo: "nov/2021 a jun/2025" },
    porId("med-recuperado"),
  ],
  { max: 100, classe: "verde" },
);
const pixMini = $("#pix-mini");
for (const id of ["pix-transacoes", "med-pedidos", "febraban-pix", "febraban-investimento"]) {
  const ind = porId(id);
  pixMini.append(el("li", null, `${ind.rotulo}: ${formatarValor(ind)} (${ind.periodo}).`));
}
pixMini.append(
  el(
    "li",
    null,
    `Variação derivada das perdas no Pix (BC): +${formatarNumero(variacaoPct(porId("pix-perda-2023").valor, porId("pix-perda-2024").valor))}% de 2023 para 2024.`,
  ),
);

// ---------- economia + simulador ----------
const economiaIds = [
  "incc-pib-total",
  "incc-org",
  "incc-pib-consumidor",
  "incc-consumo",
  "incc-renda",
];
barras($("#economia-grafico"), economiaIds.map(porId), { classe: "tinta" });
const economiaExtra = el("ul", "mini-lista");
for (const id of ["incc-empregos-empresa", "incc-empregos-consumidor", "incc-pme", "incc-setores", "incc-estados", "incc-anpd"]) {
  const ind = porId(id);
  economiaExtra.append(el("li", null, `${ind.rotulo}: ${formatarValor(ind)} (${ind.periodo}).`));
}
$("#economia-grafico").append(economiaExtra);

const simValor = $("#sim-valor");
const simResultado = $("#sim-resultado");
function atualizarSimulador() {
  const r = simularImpacto(simValor.value);
  if (!r) {
    simResultado.textContent = "Digite um valor válido (zero ou mais) para simular.";
    return;
  }
  simResultado.textContent =
    `Perder ${formatarNumero(r.valorPerdido)} reais significa, pelos coeficientes do INCC: ` +
    `${formatarNumero(r.consumoQueDeixaDeAcontecer)} reais de consumo que deixa de acontecer e ` +
    `${formatarNumero(r.pibNaoGerado)} reais de PIB não gerado (0,76 por real levado). ` +
    `A perda média da GASA é ${formatarValor(porId("gasa-perda-media"))}; a mediana, ${formatarValor(porId("gasa-perda-mediana"))}.`;
}
simValor.addEventListener("input", atualizarSimulador);
atualizarSimulador();

// ---------- quem mede o quê ----------
const medicoesBox = $("#medicoes-tabela");
const tabelaMed = el("table");
const theadMed = el("thead");
const trHead = el("tr");
for (const t of ["Medição", "Valor", "Período", "O que mede de verdade"]) trHead.append(el("th", null, t));
theadMed.append(trHead);
const tbodyMed = el("tbody");
const linhasMed = [
  ["gasa-vitimas", "Relato de perda em pesquisa online (qualquer golpe)"],
  ["fbspdatafolha-vitimas", "Vitimização só de golpe com Pix ou boleto falso"],
  ["datasenado-pessoas", "Crime digital em definição ampla (cartão, internet, invasão de conta)"],
  ["fbsp-2025", "Boletim de ocorrência de estelionato (quem registrou)"],
];
for (const [id, metodo] of linhasMed) {
  const ind = porId(id);
  const tr = el("tr");
  const tdFonte = el("td");
  tdFonte.append(linkFonte(ind.fonte));
  tr.append(
    tdFonte,
    el("td", "valor", formatarValor(ind)),
    el("td", null, ind.periodo),
    el("td", null, metodo),
  );
  tbodyMed.append(tr);
}
tabelaMed.append(theadMed, tbodyMed);
const wrapMed = el("div", "tabela-wrap");
wrapMed.append(tabelaMed);
medicoesBox.append(wrapMed);

// ---------- tabela completa com filtro/busca/exportação ----------
const filtroFonte = $("#filtro-fonte");
const optTodas = el("option", null, "Todas as fontes");
optTodas.value = "todas";
filtroFonte.append(optTodas);
for (const [chave, f] of Object.entries(FONTES)) {
  const o = el("option", null, f.nome);
  o.value = chave;
  filtroFonte.append(o);
}
const tbody = $("#tabela-indicadores tbody");
const resumo = $("#tabela-resumo");
let visiveis = INDICADORES;

function renderTabela() {
  visiveis = buscar($("#filtro-busca").value, filtroFonte.value);
  tbody.textContent = "";
  for (const ind of visiveis) {
    const tr = el("tr");
    const tdFonte = el("td");
    tdFonte.append(linkFonte(ind.fonte));
    tr.append(
      el("td", null, `${ind.rotulo} · ${GRUPOS[ind.grupo] ?? ind.grupo}`),
      el("td", "valor", formatarValor(ind)),
      el("td", null, ind.periodo),
      tdFonte,
    );
    tbody.append(tr);
  }
  resumo.textContent = `${visiveis.length} de ${INDICADORES.length} indicadores exibidos — todos com fonte citada.`;
}
filtroFonte.addEventListener("change", renderTabela);
$("#filtro-busca").addEventListener("input", renderTabela);
renderTabela();

function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = el("a");
  a.href = url;
  a.download = nome;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
$("#exportar-csv").addEventListener("click", () =>
  baixar("golpes-brasil-indicadores.csv", gerarCsv(visiveis), "text/csv;charset=utf-8"),
);
$("#exportar-json").addEventListener("click", () =>
  baixar("golpes-brasil-indicadores.json", gerarJson(visiveis), "application/json"),
);

// ---------- fontes e a verificar ----------
const fontesLista = $("#fontes-lista");
for (const [chave, f] of Object.entries(FONTES)) {
  const cartao = el("article", "fonte-cartao");
  const h = el("h3");
  h.append(linkFonte(chave));
  cartao.append(h, el("p", null, f.descricao));
  fontesLista.append(cartao);
}
const verificarLista = $("#a-verificar-lista");
for (const item of A_VERIFICAR) {
  const li = el("li");
  const a = el("a", null, "onde foi visto");
  a.href = item.onde;
  a.rel = "noopener noreferrer";
  li.append(
    el("strong", null, item.rotulo),
    el("span", "motivo", ` — ${item.motivo} `),
    a,
  );
  verificarLista.append(li);
}

// Estado de erro (A95): falha inesperada de renderização vira aviso com
// recuperação (recarregar), sem tela quebrada em silêncio.
window.addEventListener("error", () => {
  if (document.querySelector('[data-estado="erro"]')) return;
  const aviso = document.createElement("p");
  aviso.dataset.estado = "erro";
  aviso.setAttribute("role", "alert");
  aviso.textContent = "Erro ao montar parte da página. Recarregue para tentar de novo.";
  document.querySelector("main")?.prepend(aviso);
});

// Estado carregando (A95): inicialização concluída — remove o skeleton
// inicial do HTML (sem ele, a tela nunca fica presa em "Carregando…").
document.querySelector('[data-estado="carregando"]')?.remove();
