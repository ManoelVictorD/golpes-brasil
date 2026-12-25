import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatarNumero,
  formatarValor,
  porId,
  porGrupo,
  porFonte,
  conversaoFunil,
  simularImpacto,
  segundosPorRegistro,
  registrosDesde,
  variacaoPct,
  buscar,
  celulaCsv,
  gerarCsv,
  gerarJson,
} from "../src/analytics.mjs";
import { INDICADORES } from "../src/data.mjs";

test("formatarNumero usa pt-BR (milhar com ponto, decimal com vírgula)", () => {
  assert.equal(formatarNumero(2261055), "2.261.055");
  assert.equal(formatarNumero(1059.4), "1.059,4");
  assert.equal(formatarNumero(0.76), "0,76");
  assert.equal(formatarNumero(Number.NaN), "-");
  assert.equal(formatarNumero(Number.POSITIVE_INFINITY), "-");
});

test("formatarValor junta número e unidade", () => {
  assert.equal(formatarValor(porId("gasa-contato")), "81%");
  assert.equal(formatarValor(porId("fbsp-2025")), "2.261.055 registros");
});

test("porId/porGrupo/porFonte", () => {
  assert.equal(porId("inexistente"), null);
  assert.equal(porGrupo("canais").length, 8);
  assert.equal(porFonte("todas").length, INDICADORES.length);
  assert.ok(porFonte("gasa").every((i) => i.fonte === "gasa"));
  assert.equal(porFonte("fonte-que-nao-existe").length, 0);
});

test("conversão do funil é derivada dos percentuais da fonte", () => {
  assert.ok(Math.abs(conversaoFunil("gasa-contato", "gasa-interagiu") - (39 / 81) * 100) < 1e-9);
  assert.ok(Math.abs(conversaoFunil("gasa-perdeu", "gasa-denunciou") - 40) < 1e-9);
  assert.equal(conversaoFunil("nada", "gasa-perdeu"), null);
});

test("simulador aplica os coeficientes do INCC (0,76 e 61,7%)", () => {
  const r = simularImpacto(1000);
  assert.equal(r.pibNaoGerado, 760);
  assert.ok(Math.abs(r.consumoQueDeixaDeAcontecer - 617) < 1e-9);
  assert.equal(simularImpacto(0).pibNaoGerado, 0);
});

test("simulador rejeita entrada inválida sem quebrar", () => {
  assert.equal(simularImpacto(-5), null);
  assert.equal(simularImpacto("abc"), null);
  assert.equal(simularImpacto(Number.NaN), null);
  assert.equal(simularImpacto(undefined), null);
});

test("ritmo de registros: 258/hora ≈ 1 a cada 14 segundos", () => {
  assert.ok(Math.abs(segundosPorRegistro(258) - 13.95) < 0.01);
  assert.equal(segundosPorRegistro(0), null);
  assert.equal(registrosDesde(3600000, 0, 258), 258);
  assert.equal(registrosDesde(0, 3600000, 258), 0);
});

test("variação percentual da série Pix confere com a alta publicada (70%)", () => {
  const v = variacaoPct(porId("pix-perda-2023").valor, porId("pix-perda-2024").valor);
  assert.ok(Math.abs(v - 69.76) < 0.1);
  assert.equal(variacaoPct(0, 10), null);
});

test("busca ignora acento e caixa, e respeita o filtro de fonte", () => {
  assert.ok(buscar("pix").length >= 3);
  assert.ok(buscar("TELEFON").some((i) => i.id === "canal-telefone"));
  assert.ok(buscar("pix", "gasa").every((i) => i.fonte === "gasa"));
  assert.equal(buscar("termo-que-nao-existe-xyz").length, 0);
  assert.equal(buscar("").length, INDICADORES.length);
  assert.equal(buscar(null).length, INDICADORES.length);
});

test("CSV: cabeçalho, separador ;, escape de aspas e anti-fórmula", () => {
  const csv = gerarCsv();
  const linhas = csv.trim().split("\n");
  assert.equal(linhas.length, INDICADORES.length + 1);
  assert.match(linhas[0], /^indicador;valor;unidade;periodo;fonte;url_da_fonte$/);
  assert.equal(celulaCsv('a"b'), '"a""b"');
  assert.equal(celulaCsv("=2+2"), '"\'=2+2"');
  assert.equal(celulaCsv("@soma"), '"\'@soma"');
  assert.equal(celulaCsv(null), '""');
});

test("JSON exportado é válido e carrega fonte e URL em cada item", () => {
  const dados = JSON.parse(gerarJson());
  assert.equal(dados.length, INDICADORES.length);
  for (const d of dados) {
    assert.ok(d.fonte.length > 3);
    assert.ok(d.url_da_fonte.startsWith("https://"));
    assert.ok(Number.isFinite(d.valor));
  }
});
