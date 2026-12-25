// analytics.mjs — funções puras do Golpes Brasil (sem DOM, testáveis).
// Tudo que é derivado (não medido por fonte) é calculado aqui e rotulado
// como derivado na interface: conversão do funil, simulador de impacto
// com os coeficientes do INCC, ritmo de registros por hora.

import { INDICADORES, FONTES, A_VERIFICAR, GRUPOS } from "./data.mjs";

const nf0 = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatarNumero(valor) {
  if (!Number.isFinite(valor)) return "-";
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
// Teto plausível do simulador: R$ 1 trilhão — muito acima da perda
// total estimada dos consumidores (R$ 21,2 bilhões); acima disso é erro
// de digitação, não simulação (auditoria 12/12: "1e308" passava).
export const LIMITE_SIMULADOR = 1e12;

export function simularImpacto(valorPerdido) {
  // Só número de verdade ou texto numérico: vazio/espaço/true/[]/{} são
  // entrada inválida (null), nunca 0 ou 1 por coerção do Number().
  let v;
  if (typeof valorPerdido === "number") {
    v = valorPerdido;
  } else if (typeof valorPerdido === "string") {
    const texto = valorPerdido.trim();
    // Aceita "1287", "1287.50", "1287,50" (pt-BR) e notação científica;
    // qualquer outra coisa (vazio, letras, separador de milhar) é inválida.
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(texto) &&
        !/^[+-]?\d+,\d+$/.test(texto)) return null;
    v = Number(texto.replace(",", "."));
  } else {
    return null;
  }
  if (!Number.isFinite(v) || v < 0 || v > LIMITE_SIMULADOR) return null;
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
  const resultado = 3600 / porHora;
  return Number.isFinite(resultado) ? resultado : null;
}

export function registrosDesde(agoraMs, inicioMs, porHora = 258) {
  // NaN/Infinity em qualquer entrada = null (nunca NaN exibido na tela).
  if (!Number.isFinite(agoraMs) || !Number.isFinite(inicioMs) ||
      !Number.isFinite(porHora) || porHora <= 0) return null;
  const delta = Math.max(0, agoraMs - inicioMs);
  const resultado = Math.floor((delta / 3600000) * porHora);
  return Number.isFinite(resultado) ? resultado : null;
}

// Variação percentual entre dois valores da mesma série (derivado).
export function variacaoPct(de, para) {
  if (!Number.isFinite(de) || !Number.isFinite(para) || de === 0) return null;
  const resultado = ((para - de) / de) * 100;
  return Number.isFinite(resultado) ? resultado : null;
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
  let s = String(valor ?? "").replaceAll("\0", "");
  // Anti-injeção de fórmula (auditoria 12/12): planilhas ignoram espaços,
  // tabulações e BOM antes do gatilho, e "|" também inicia comando DDE.
  // " =2+2", "\uFEFF=2+2", " @SUM(...)" e "|calc" ganham o apóstrofo.
  if (/^[ \t\r\n\uFEFF\u200B]*[=+\-@|]/.test(s)) s = `'${s}`;
  return `"${s.replaceAll('"', '""')}"`;
}

// Fonte só por propriedade própria: "__proto__"/"constructor" nunca
// resolvem para objetos do protótipo.
function fonteDe(chave) {
  return typeof chave === "string" && Object.hasOwn(FONTES, chave) ? FONTES[chave] : undefined;
}

function indicadoresValidos(indicadores) {
  return Array.isArray(indicadores)
    ? indicadores.filter((i) => i !== null && typeof i === "object")
    : [];
}

export function gerarCsv(indicadores = INDICADORES) {
  const cabecalho = ["indicador", "valor", "unidade", "periodo", "fonte", "url_da_fonte"];
  const linhas = indicadoresValidos(indicadores).map((i) =>
    [
      celulaCsv(i.rotulo),
      celulaCsv(String(i.valor).replace(".", ",")),
      celulaCsv(i.unidade),
      celulaCsv(i.periodo),
      celulaCsv(fonteDe(i.fonte)?.nome ?? i.fonte),
      celulaCsv(fonteDe(i.fonte)?.url ?? ""),
    ].join(";"),
  );
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function gerarJson(indicadores = INDICADORES) {
  return JSON.stringify(
    indicadoresValidos(indicadores).map((i) => ({
      indicador: i.rotulo,
      valor: i.valor,
      unidade: i.unidade,
      periodo: i.periodo,
      fonte: fonteDe(i.fonte)?.nome ?? i.fonte,
      url_da_fonte: fonteDe(i.fonte)?.url ?? "",
    })),
    null,
    2,
  );
}

// Validação estrutural da camada de dados (usada nos testes e no CI):
// todo indicador da vitrine tem id/grupo/rótulo/unidade/período válidos,
// fonte conhecida (propriedade própria — "__proto__"/"constructor" não
// contam) com URL https, valor finito e plausível (percentual de fatia
// entre 0 e 100; crescimento percentual pode passar de 100, mas tem
// teto; valor negativo nunca). A lista A_VERIFICAR também é validada:
// rótulo/motivo preenchidos, "onde" https e nada dela na vitrine.
// Nunca lança: item null, fonte estranha ou getter hostil viram problema
// na lista. Retorna lista de problemas (vazia = íntegro).
const FONTES_PROIBIDAS = new Set(["__proto__", "constructor", "prototype"]);
const TETO_CRESCIMENTO_PCT = 10000;

function textoPreenchido(v) {
  return typeof v === "string" && v.trim().length > 0;
}

export function validarDados(indicadores = INDICADORES, fontes = FONTES, aVerificar = A_VERIFICAR, grupos = GRUPOS) {
  const problemas = [];
  if (!Array.isArray(indicadores)) return ["indicadores: não é uma lista"];
  const fontesOk = fontes !== null && typeof fontes === "object" && !Array.isArray(fontes);
  if (!fontesOk) problemas.push("fontes: não é um objeto");
  const gruposOk = grupos !== null && typeof grupos === "object" && !Array.isArray(grupos);

  const ids = new Set();
  const rotulosVitrine = new Set();
  for (const [pos, i] of indicadores.entries()) {
    try {
      if (i === null || typeof i !== "object" || Array.isArray(i)) {
        problemas.push(`indicador ${pos}: não é um objeto`);
        continue;
      }
      const rotuloId = textoPreenchido(i.id) ? i.id : `indicador ${pos}`;
      if (!textoPreenchido(i.id)) problemas.push(`${rotuloId}: id vazio`);
      else {
        if (ids.has(i.id)) problemas.push(`id duplicado: ${i.id}`);
        ids.add(i.id);
      }
      if (!textoPreenchido(i.grupo)) problemas.push(`${rotuloId}: grupo vazio`);
      else if (gruposOk && !Object.hasOwn(grupos, i.grupo)) {
        problemas.push(`${rotuloId}: grupo desconhecido ${i.grupo}`);
      }
      if (!textoPreenchido(i.rotulo) || !textoPreenchido(i.unidade) || !textoPreenchido(i.periodo)) {
        problemas.push(`${rotuloId}: campo vazio`);
      }
      if (textoPreenchido(i.rotulo)) rotulosVitrine.add(i.rotulo);
      if (!Number.isFinite(i.valor)) problemas.push(`${rotuloId}: valor não finito`);
      else if (i.valor < 0) problemas.push(`${rotuloId}: valor negativo (${i.valor})`);
      else if (typeof i.unidade === "string" && i.unidade.startsWith("%")) {
        // Fatia/participação nunca passa de 100%; crescimento, sim
        // (ex.: 429,8% desde 2018) — mas com teto de sanidade.
        const ehCrescimento = /crescimento/i.test(`${i.id ?? ""} ${i.rotulo ?? ""}`);
        const teto = ehCrescimento ? TETO_CRESCIMENTO_PCT : 100;
        if (i.valor > teto) problemas.push(`${rotuloId}: percentual implausível (${i.valor}% > ${teto}%)`);
      }
      if (!textoPreenchido(i.fonte) || FONTES_PROIBIDAS.has(i.fonte) ||
          !fontesOk || !Object.hasOwn(fontes, i.fonte)) {
        problemas.push(`${rotuloId}: fonte desconhecida ${String(i.fonte)}`);
      } else {
        const f = fontes[i.fonte];
        if (f === null || typeof f !== "object" || !textoPreenchido(f.nome)) {
          problemas.push(`${rotuloId}: fonte sem nome`);
        } else if (!textoPreenchido(f.url) || !f.url.startsWith("https://")) {
          problemas.push(`${rotuloId}: fonte sem URL https`);
        }
      }
    } catch {
      problemas.push(`indicador ${pos}: ilegível`);
    }
  }

  if (!Array.isArray(aVerificar)) {
    problemas.push("a_verificar: não é uma lista");
  } else {
    for (const [pos, item] of aVerificar.entries()) {
      try {
        if (item === null || typeof item !== "object" || Array.isArray(item)) {
          problemas.push(`a_verificar ${pos}: não é um objeto`);
          continue;
        }
        if (!textoPreenchido(item.rotulo)) problemas.push(`a_verificar ${pos}: rótulo vazio`);
        if (!textoPreenchido(item.motivo)) problemas.push(`a_verificar ${pos}: motivo vazio`);
        if (!textoPreenchido(item.onde) || !item.onde.startsWith("https://")) {
          problemas.push(`a_verificar ${pos}: onde sem URL https`);
        }
        if (textoPreenchido(item.rotulo) && rotulosVitrine.has(item.rotulo)) {
          problemas.push(`a_verificar ${pos}: rótulo também está na vitrine`);
        }
      } catch {
        problemas.push(`a_verificar ${pos}: ilegível`);
      }
    }
  }
  return problemas;
}
