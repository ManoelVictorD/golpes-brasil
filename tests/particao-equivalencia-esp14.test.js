import { test } from "node:test";
import assert from "node:assert/strict";
import { LIMITE_SIMULADOR, simularImpacto } from "../src/analytics.mjs";

// ESP-14 (A183, ISTQB 4.2.1): partição de equivalência sobre o valor
// perdido digitado no simulador de impacto. Modelo: oito particoes
// sem sobreposição sobre a entrada, incluindo as inválidas.
// Cobertura declarada: 8 de 8 particoes.
const PARTICOES = [
  ["zero: impacto zero", 0, 0],
  ["positivo comum: aplica os coeficientes", 1000, 617],
  ["texto numérico simples", "2000", 1234],
  ["texto pt-BR com vírgula decimal", "1500,50", 1500.5 * 0.617],
];
for (const [nome, entrada, esperado] of PARTICOES) {
  test(`partição valida: ${nome}`, () => {
    const r = simularImpacto(entrada);
    assert.ok(r !== null);
    assert.ok(Math.abs(r.consumoQueDeixaDeAcontecer - esperado) < 0.01);
  });
}
const INVALIDAS = [
  ["negativo", -10],
  ["acima do teto plausível", LIMITE_SIMULADOR + 1],
  ["texto sem número", "mil reais"],
  ["tipo errado: objeto, booleano e NaN", Number.NaN],
];
for (const [nome, entrada] of INVALIDAS) {
  test(`partição inválida: ${nome}`, () => {
    assert.equal(simularImpacto(entrada), null);
  });
}
test("partição inválida: booleano não vira 1 por coerção", () => {
  assert.equal(simularImpacto(true), null);
  assert.equal(simularImpacto({}), null);
});
