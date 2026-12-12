// analytics.mjs — funções puras do Golpes Brasil (sem DOM, testáveis).
// Tudo que é derivado (não medido por fonte) é calculado aqui e rotulado
// como derivado na interface: conversão do funil, simulador de impacto
// com os coeficientes do INCC, ritmo de registros por hora.

import { INDICADORES, FONTES } from "./data.mjs";

const nf0 = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatarNumero(valor) {
  if (!Number.isFinite(valor)) return "—";
  if (Number.isInteger(valor)) return nf0.format(valor);
  if (Math.abs(valor) < 1) return nf2.format(valor);
  return nf1.format(valor);
}

export function formatarValor(indicador) {
  const n = formatarNumero(indicador.valor);
  return indicador.unidade === "%" ? `${n}%` : `${n} ${indicador.unidade}`.trim();
}

export function porId(id) {
  return INDICADORES.find((i) => i.id === id) ?? null;
}

export function porGrupo(grupo) {
  return INDICADORES.filter((i) => i.grupo === grupo);
}

export function porFonte(fonte) {
  if (fonte === "todas") return [...INDICADORES];
  return INDICADORES.filter((i) => i.fonte === fonte);
}

// Conversão entre etapas do funil GASA (derivado dos percentuais da fonte).
// Ex.: de quem teve contato, quantos interagiram = 39/81.
export function conversaoFunil(deId, paraId) {
  const de = porId(deId);
  const para = porId(paraId);
  if (!de || !para || de.valor === 0) return null;
  return (para.valor / de.valor) * 100;
}

// Simulador de impacto (derivado): aplica os coeficientes publicados
// pelo INCC a um valor perdido hipotético. Não é medição — é a conta
// do estudo aplicada ao valor que a pessoa digitar.
export function simularImpacto(valorPerdido) {
  const v = Number(valorPerdido);
  if (!Number.isFinite(v) || v < 0) return null;
  const coefPib = porId("incc-coef-pib").valor; // 0,76
  const coefConsumo = porId("incc-coef-consumo").valor / 100; // 0,617
  return {
    valorPerdido: v,
    consumoQueDeixaDeAcontecer: v * coefConsumo,
    pibNaoGerado: v * coefPib,
  };
}

// Ritmo de registros (derivado de 258/hora, FBSP 2025).
export function segundosPorRegistro(porHora = 258) {
  if (!Number.isFinite(porHora) || porHora <= 0) return null;
  return 3600 / porHora;
}

export function registrosDesde(agoraMs, inicioMs, porHora = 258) {
  const delta = Math.max(0, agoraMs - inicioMs);
  return Math.floor((delta / 3600000) * porHora);
}

// Variação percentual entre dois valores da mesma série (derivado).
export function variacaoPct(de, para) {
  if (!Number.isFinite(de) || !Number.isFinite(para) || de === 0) return null;
  return ((para - de) / de) * 100;
}

// Busca textual sobre indicadores (rótulo + fonte), sem acento.
export function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function buscar(termo, fonte = "todas") {
  const base = porFonte(fonte);
  const t = normalizar(termo);
  if (!t) return base;
  return base.filter((i) => {
    const fonteNome = FONTES[i.fonte]?.nome ?? "";
    return normalizar(`${i.rotulo} ${fonteNome} ${i.periodo}`).includes(t);
  });
}

// Exportação CSV com escape correto (aspas duplicadas, separador ; para
// abrir direto no Excel em pt-BR). Prefixo anti-injeção de fórmula:
// célula que começa com = + - @ ganha apóstrofo.
export function celulaCsv(valor) {
  let s = String(valor ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replaceAll('"', '""')}"`;
}

export function gerarCsv(indicadores = INDICADORES) {
  const cabecalho = ["indicador", "valor", "unidade", "periodo", "fonte", "url_da_fonte"];
  const linhas = indicadores.map((i) =>
    [
      celulaCsv(i.rotulo),
      celulaCsv(String(i.valor).replace(".", ",")),
      celulaCsv(i.unidade),
      celulaCsv(i.periodo),
      celulaCsv(FONTES[i.fonte]?.nome ?? i.fonte),
      celulaCsv(FONTES[i.fonte]?.url ?? ""),
    ].join(";"),
  );
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function gerarJson(indicadores = INDICADORES) {
  return JSON.stringify(
    indicadores.map((i) => ({
      indicador: i.rotulo,
      valor: i.valor,
      unidade: i.unidade,
      periodo: i.periodo,
      fonte: FONTES[i.fonte]?.nome ?? i.fonte,
      url_da_fonte: FONTES[i.fonte]?.url ?? "",
    })),
    null,
    2,
  );
}

// Validação estrutural da camada de dados (usada nos testes e no CI):
// todo indicador da vitrine tem fonte conhecida com URL https, valor
// finito e período. Retorna lista de problemas (vazia = íntegro).
export function validarDados(indicadores = INDICADORES, fontes = FONTES) {
  const problemas = [];
  const ids = new Set();
  for (const i of indicadores) {
    if (ids.has(i.id)) problemas.push(`id duplicado: ${i.id}`);
    ids.add(i.id);
    if (!Number.isFinite(i.valor)) problemas.push(`${i.id}: valor não finito`);
    if (!i.rotulo || !i.unidade || !i.periodo) problemas.push(`${i.id}: campo vazio`);
    const f = fontes[i.fonte];
    if (!f) problemas.push(`${i.id}: fonte desconhecida ${i.fonte}`);
    else if (!f.url.startsWith("https://")) problemas.push(`${i.id}: fonte sem URL https`);
  }
  return problemas;
}
