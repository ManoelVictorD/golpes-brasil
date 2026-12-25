// profundidade.test.js — bordas ainda sem cobertura (auditoria 13/12):
// conversaoFunil inválida, exportação com entrada hostil, validarDados
// estrutural (duplicado, crescimento, getter), simulador nos limites.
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
  LIMITE_SIMULADOR,
  segundosPorRegistro,
  registrosDesde,
  variacaoPct,
  buscar,
  celulaCsv,
  gerarCsv,
  gerarJson,
  validarDados,
} from "../src/analytics.mjs";
import { INDICADORES, FONTES, GRUPOS } from "../src/data.mjs";

test("conversaoFunil: id inexistente ou etapa igual devolve null/100", () => {
  assert.equal(conversaoFunil("nao-existe", "gasa-interagiu"), null);
  assert.equal(conversaoFunil("gasa-contato", "nao-existe"), null);
  assert.equal(conversaoFunil(null, undefined), null);
  assert.equal(conversaoFunil("gasa-contato", "gasa-contato"), 100);
  // conversão reversa (etapa menor -> maior) passa de 100: é conta, não fatia
  assert.ok(conversaoFunil("gasa-perdeu", "gasa-contato") > 100);
});

test("porId/porGrupo/porFonte com entrada estranha não lançam", () => {
  assert.equal(porId("__proto__"), null);
  assert.equal(porId(null), null);
  assert.deepEqual(porGrupo("grupo-que-nao-existe"), []);
  assert.deepEqual(porFonte("fonte-que-nao-existe"), []);
  const copia = porFonte("todas");
  copia.pop();
  assert.equal(INDICADORES.length, porFonte("todas").length); // cópia, não referência
});

test("buscar: fonte desconhecida, termo nulo e termo só de espaços", () => {
  assert.deepEqual(buscar("pix", "fonte-que-nao-existe"), []);
  assert.equal(buscar(null).length, INDICADORES.length);
  assert.equal(buscar("   ").length, INDICADORES.length);
  assert.deepEqual(buscar("termo-que-nao-existe-em-lugar-nenhum"), []);
});

test("formatarNumero/formatarValor: negativos, zero e unidade vazia", () => {
  assert.equal(formatarNumero(0), "0");
  assert.equal(formatarNumero(-1234), "-1.234");
  assert.equal(formatarNumero(0.5), "0,50");
  assert.equal(formatarNumero("42"), "-"); // string não é número finito
  assert.equal(formatarValor({ valor: 10, unidade: "" }), "10");
  assert.equal(formatarValor({ valor: Number.NaN, unidade: "%" }), "-%");
});

test("simularImpacto: formatos aceitos e recusados na borda", () => {
  assert.equal(simularImpacto("1.234,56"), null); // separador de milhar não é aceito
  assert.equal(simularImpacto("12,34,56"), null);
  assert.equal(simularImpacto("1e13"), null); // acima do teto
  assert.ok(simularImpacto(LIMITE_SIMULADOR)); // no teto, aceita
  assert.equal(simularImpacto(LIMITE_SIMULADOR + 1), null);
  assert.equal(simularImpacto(0).pibNaoGerado, 0);
  assert.ok(Math.abs(simularImpacto(".5").valorPerdido - 0.5) < 1e-9);
  assert.ok(Math.abs(simularImpacto("+5").valorPerdido - 5) < 1e-9);
  assert.equal(simularImpacto("-1"), null);
  assert.equal(simularImpacto("R$ 100"), null);
});

test("ritmo/variação: bordas de sinal e de tempo", () => {
  assert.equal(segundosPorRegistro(3600), 1);
  assert.equal(segundosPorRegistro(0), null);
  assert.equal(segundosPorRegistro(-10), null);
  assert.equal(registrosDesde(1000, 2000), 0); // início no futuro: zero, nunca negativo
  assert.equal(registrosDesde(3600000, 0, 258), 258);
  assert.equal(variacaoPct(100, 50), -50);
  assert.equal(variacaoPct(0, 50), null);
  assert.equal(variacaoPct(50, 50), 0);
});

test("celulaCsv: tipos e caracteres de controle", () => {
  assert.equal(celulaCsv(null), '""');
  assert.equal(celulaCsv(undefined), '""');
  assert.equal(celulaCsv(42), '"42"');
  assert.equal(celulaCsv("a\0b"), '"ab"'); // NUL removido
  assert.equal(celulaCsv("\r=cmd"), `"'` + "\r=cmd\""); // CR antes do gatilho neutraliza
  assert.equal(celulaCsv("texto normal"), '"texto normal"');
});

test("gerarCsv/gerarJson: entrada não-lista e itens hostis", () => {
  assert.equal(gerarCsv(null).trim().split("\n").length, 1); // só cabeçalho
  assert.equal(gerarJson("lixo"), "[]");
  const hostil = [null, 42, "texto", { rotulo: "=2+2", valor: 1, unidade: "%",
    periodo: "2026", fonte: "__proto__" }];
  const csv = gerarCsv(hostil);
  assert.ok(csv.includes(`"'=2+2"`)); // anti-fórmula também na exportação
  const json = JSON.parse(gerarJson(hostil));
  assert.equal(json.length, 1);
  assert.equal(json[0].url_da_fonte, ""); // __proto__ não resolve fonte
});

const indicadorOk = () => ({
  id: "x-1", grupo: Object.keys(GRUPOS)[0], rotulo: "Rótulo", valor: 10,
  unidade: "%", periodo: "2026", fonte: Object.keys(FONTES)[0],
});

test("validarDados: id duplicado, crescimento e tetos", () => {
  const a = indicadorOk();
  const dup = validarDados([a, { ...a }], FONTES, [], GRUPOS);
  assert.ok(dup.some((p) => p.includes("duplicado")), dup);
  const crescimento = { ...indicadorOk(), id: "crescimento-x", rotulo: "Crescimento", valor: 429.8 };
  assert.deepEqual(validarDados([crescimento], FONTES, [], GRUPOS), []);
  const absurdo = { ...crescimento, valor: 99999 };
  assert.ok(validarDados([absurdo], FONTES, [], GRUPOS).length > 0);
  const fatia = { ...indicadorOk(), valor: 100 };
  assert.deepEqual(validarDados([fatia], FONTES, [], GRUPOS), []); // 100% é válido
});

test("validarDados: estruturas erradas viram problema, nunca exceção", () => {
  assert.ok(validarDados("não é lista").length > 0);
  assert.ok(validarDados([indicadorOk()], null, [], GRUPOS).length > 0);
  assert.ok(validarDados([indicadorOk()], FONTES, "não é lista", GRUPOS).length > 0);
  assert.ok(validarDados([null, [], 42], FONTES, [null], GRUPOS).length >= 4);
  const getterHostil = {};
  Object.defineProperty(getterHostil, "id", { get() { throw new Error("boom"); } });
  const problemas = validarDados([getterHostil], FONTES, [], GRUPOS);
  assert.ok(problemas.some((p) => p.includes("ilegível")), problemas);
});

test("validarDados: fonte sem nome/url https e grupo desconhecido", () => {
  const fontes = { f1: { nome: "", url: "https://exemplo.com" },
                   f2: { nome: "F", url: "http://exemplo.com" } };
  const base = { ...indicadorOk(), fonte: "f1" };
  assert.ok(validarDados([base], fontes, [], GRUPOS).some((p) => p.includes("sem nome")));
  assert.ok(validarDados([{ ...base, fonte: "f2" }], fontes, [], GRUPOS)
    .some((p) => p.includes("https")));
  assert.ok(validarDados([{ ...indicadorOk(), grupo: "narnia" }], FONTES, [], GRUPOS)
    .some((p) => p.includes("grupo desconhecido")));
});
