// Frescor de dados (onda 4, 16/12/2026): indicadores têm período/fonte;
// o teto abaixo obriga revisar a fonte em vez de exibir dado velho como atual.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const MAX_IDADE_DIAS = 365;
// Coleta registrada na elevação: indicadores do estudo 2026 (período até abr/2026).
const COLETADO_EM = "2026-12-16";

test("frescor: indicadores dentro do teto de idade e com fonte/período", () => {
  const indicadores = JSON.parse(readFileSync(new URL("../data/indicadores.json", import.meta.url), "utf8"));
  assert.ok(indicadores.length > 0);
  for (const item of indicadores) {
    assert.ok(item.fonte && item.periodo, `indicador sem fonte/período: ${item.indicador}`);
  }
  const idade = (Date.now() - Date.parse(COLETADO_EM)) / 86400000;
  assert.ok(idade <= MAX_IDADE_DIAS, `dados com ${Math.floor(idade)} dias (teto ${MAX_IDADE_DIAS}): revisar a fonte`);
});
