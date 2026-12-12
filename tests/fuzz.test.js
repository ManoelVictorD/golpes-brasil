// Fuzz determinístico (A46 onde há entrada não confiável: busca do
// usuário, valor do simulador e exportação). PRNG com seed fixa —
// milhares de entradas hostis, nenhuma pode quebrar as funções puras.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buscar, simularImpacto, celulaCsv, normalizar, formatarNumero } from "../src/analytics.mjs";

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HOSTIS = [
  "<script>alert(1)</script>",
  '"; DROP TABLE indicadores; --',
  "=cmd|' /C calc'!A0",
  "+2+2",
  "-2+2",
  "@SUM(A1:A10)",
  "\u0000\u0001\u001f",
  "🏴‍☠️".repeat(50),
  "a".repeat(10000),
  "%00%0a%0d",
  "../../etc/passwd",
  "{{7*7}}",
  "${7*7}",
  "' OR '1'='1",
];

test("busca sobrevive a entradas hostis e sempre devolve lista", () => {
  const rand = mulberry32(42);
  for (let k = 0; k < 2000; k++) {
    const base = HOSTIS[Math.floor(rand() * HOSTIS.length)];
    const termo = base.slice(0, Math.floor(rand() * base.length) + 1);
    const r = buscar(termo, ["todas", "gasa", "lixo"][k % 3]);
    assert.ok(Array.isArray(r));
  }
  for (const h of HOSTIS) assert.ok(Array.isArray(buscar(h)));
  assert.ok(Array.isArray(buscar(undefined)));
  assert.ok(Array.isArray(buscar(12345)));
  assert.ok(Array.isArray(buscar({ toString: () => "pix" })));
});

test("simulador nunca devolve NaN nem quebra com lixo", () => {
  const rand = mulberry32(7);
  for (let k = 0; k < 2000; k++) {
    const v = [rand() * 1e9, -rand() * 100, "1e400", "", "  ", "12,5", null, {}, []][k % 8];
    const r = simularImpacto(v);
    if (r !== null) {
      assert.ok(Number.isFinite(r.pibNaoGerado));
      assert.ok(Number.isFinite(r.consumoQueDeixaDeAcontecer));
      assert.ok(r.valorPerdido >= 0);
    }
  }
});

test("célula CSV neutraliza fórmula e aspas em qualquer entrada", () => {
  for (const h of HOSTIS) {
    const c = celulaCsv(h);
    assert.ok(c.startsWith('"') && c.endsWith('"'));
    const interno = c.slice(1, -1);
    assert.ok(!/^[=+\-@]/.test(interno), `fórmula não neutralizada: ${h}`);
  }
});

test("normalizar e formatarNumero são totais (nunca lançam)", () => {
  for (const v of [null, undefined, 0, {}, [], "AÇÃO", "pix"]) {
    assert.equal(typeof normalizar(v), "string");
  }
  assert.equal(normalizar("Ligação"), "ligacao");
  for (const v of [Number.NaN, Number.POSITIVE_INFINITY, -0, 1e21]) {
    assert.equal(typeof formatarNumero(v), "string");
  }
});
