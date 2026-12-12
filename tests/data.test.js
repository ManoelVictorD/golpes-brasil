import { test } from "node:test";
import assert from "node:assert/strict";
import { INDICADORES, FONTES, A_VERIFICAR, GRUPOS } from "../src/data.mjs";
import { validarDados, porId } from "../src/analytics.mjs";

test("camada de dados íntegra: toda vitrine tem fonte https, valor finito e período", () => {
  assert.deepEqual(validarDados(), []);
});

test("há indicadores suficientes para um dashboard de verdade", () => {
  assert.ok(INDICADORES.length >= 40, `só ${INDICADORES.length} indicadores`);
});

test("toda fonte é usada e toda fonte tem descrição de método", () => {
  for (const [chave, f] of Object.entries(FONTES)) {
    assert.ok(INDICADORES.some((i) => i.fonte === chave), `fonte sem uso: ${chave}`);
    assert.ok(f.descricao.length > 60, `fonte sem método: ${chave}`);
    assert.ok(f.url.startsWith("https://"));
  }
});

test("todo grupo tem rótulo legível", () => {
  for (const i of INDICADORES) assert.ok(GRUPOS[i.grupo], `grupo sem rótulo: ${i.grupo}`);
});

test("funil GASA é decrescente (81 > 39 > 10 > 4)", () => {
  const v = ["gasa-contato", "gasa-interagiu", "gasa-perdeu", "gasa-denunciou"].map(
    (id) => porId(id).valor,
  );
  for (let k = 1; k < v.length; k++) assert.ok(v[k] < v[k - 1]);
});

test("percentuais ficam entre 0 e 100", () => {
  for (const i of INDICADORES.filter((x) => x.unidade === "%")) {
    // Crescimento percentual pode passar de 100 (429,8% desde 2018);
    // fatia/participação, nunca.
    const teto = i.id === "fbsp-crescimento" ? 1000 : 100;
    assert.ok(i.valor >= 0 && i.valor <= teto, `${i.id}=${i.valor}`);
  }
});

test("canais ordenados do maior para o menor, telefone no topo", () => {
  const canais = INDICADORES.filter((i) => i.grupo === "canais");
  assert.equal(canais[0].id, "canal-telefone");
  for (let k = 1; k < canais.length; k++) {
    assert.ok(canais[k].valor <= canais[k - 1].valor);
  }
});

test("série de estelionato cresce 2018 < 2024 < 2025", () => {
  assert.ok(porId("fbsp-2018").valor < porId("fbsp-2024").valor);
  assert.ok(porId("fbsp-2024").valor < porId("fbsp-2025").valor);
});

test("258 por hora é coerente com o total anual de 2025", () => {
  const derivado = porId("fbsp-2025").valor / (365 * 24);
  assert.ok(Math.abs(derivado - porId("fbsp-hora").valor) < 1);
});

test("a_verificar: tudo rotulado, com motivo e onde foi visto, fora da vitrine", () => {
  assert.ok(A_VERIFICAR.length >= 5);
  const rotulosVitrine = new Set(INDICADORES.map((i) => i.rotulo));
  for (const item of A_VERIFICAR) {
    assert.ok(item.rotulo && item.motivo.length > 40);
    assert.ok(item.onde.startsWith("https://"));
    assert.ok(!rotulosVitrine.has(item.rotulo));
  }
});

test("nenhum indicador da vitrine se apresenta como estimativa sem dizer", () => {
  // Quem é estimativa carrega a palavra no rótulo ou na descrição da fonte.
  for (const id of ["gasa-vitimas", "datasenado-pessoas", "fbspdatafolha-vitimas"]) {
    assert.match(porId(id).rotulo, /estimativa/i);
  }
});
