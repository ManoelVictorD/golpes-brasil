// Regressões da auditoria dupla 12/12/2026 — serve.mjs (traversal com
// prefixo sem separador, .git servido, encoding inválido 500) e
// analytics.mjs (validarDados lançando TypeError / aceitando 150% e -3%,
// simularImpacto coagindo vazio/true/[] e sem teto, CSV com espaço/BOM/|).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  celulaCsv,
  registrosDesde,
  segundosPorRegistro,
  simularImpacto,
  validarDados,
  variacaoPct,
} from "../src/analytics.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
// Pasta irmã com o nome da raiz + sufixo: é o caso do prefixo sem
// separador ("<raiz>2" começa com "<raiz>").
const irma = join(dirname(raiz), `${basename(raiz)}2-auditoria-teste`);

let servidor;
let porta;

function pedir(caminho, metodo = "GET") {
  return new Promise((resolve, reject) => {
    const req = request(
      { host: "127.0.0.1", port: porta, path: caminho, method: metodo },
      (res) => {
        let corpo = "";
        res.on("data", (d) => (corpo += d));
        res.on("end", () => resolve({ status: res.statusCode, corpo, headers: res.headers }));
      },
    );
    req.on("error", reject);
    req.end();
  });
}

before(async () => {
  mkdirSync(irma, { recursive: true });
  writeFileSync(join(irma, "segredo.txt"), "SEGREDO-FORA-DA-RAIZ");
  servidor = spawn(process.execPath, [join(raiz, "scripts", "serve.mjs"), "0"], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  porta = await new Promise((resolve, reject) => {
    let saida = "";
    servidor.stdout.on("data", (d) => {
      saida += d;
      const m = saida.match(/127\.0\.0\.1:(\d+)\//);
      if (m) resolve(Number(m[1]));
    });
    servidor.on("error", reject);
    const timer = setTimeout(() => reject(new Error(`serve não subiu: ${saida}`)), 5000);
    timer.unref();
  });
});

after(() => {
  servidor?.kill();
  rmSync(irma, { recursive: true, force: true });
});

test("serve: traversal para pasta irmã com prefixo parecido é 404", async () => {
  const nome = `${basename(raiz)}2-auditoria-teste`;
  for (const caminho of [
    `/..%2f${nome}%2fsegredo.txt`,
    `/%2e%2e%2f${nome}%2fsegredo.txt`,
    `/../${nome}/segredo.txt`,
  ]) {
    const r = await pedir(caminho);
    assert.equal(r.status, 404, caminho);
    assert.ok(!r.corpo.includes("SEGREDO"), caminho);
  }
});

test("serve: dotfiles e pastas ocultas nunca são servidos", async () => {
  for (const caminho of ["/.git/config", "/.github/workflows/ci.yml", "/.gitleaks.toml", "/.gitignore"]) {
    const r = await pedir(caminho);
    assert.equal(r.status, 404, caminho);
  }
});

test("serve: percent-encoding inválido é 400, não 500", async () => {
  const r = await pedir("/%E0%A4%A");
  assert.equal(r.status, 400);
});

test("serve: arquivos públicos seguem 200 (.well-known incluso)", async () => {
  assert.equal((await pedir("/")).status, 200);
  assert.equal((await pedir("/index.html")).status, 200);
  assert.equal((await pedir("/.well-known/security.txt")).status, 200);
  assert.equal((await pedir("/src/analytics.mjs")).status, 200);
  const head = await pedir("/index.html", "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.corpo, "");
  assert.equal((await pedir("/index.html", "POST")).status, 405);
});

test("validarDados: fonte __proto__/constructor e item null não lançam", () => {
  const base = { id: "x", grupo: "funil", rotulo: "r", valor: 10, unidade: "%", periodo: "2026" };
  for (const fonte of ["__proto__", "constructor", "prototype"]) {
    const problemas = validarDados([{ ...base, fonte }]);
    assert.ok(problemas.some((p) => p.includes("fonte desconhecida")), fonte);
  }
  assert.ok(validarDados([null]).length > 0);
  assert.ok(validarDados([undefined, 42, "texto"]).length >= 3);
  assert.ok(validarDados("não-é-lista").length > 0);
});

test("validarDados: percentual implausível, negativo, grupo/id vazios", () => {
  const base = { id: "x", grupo: "funil", rotulo: "r", valor: 10, unidade: "%", fonte: "gasa", periodo: "2026" };
  assert.ok(validarDados([{ ...base, valor: 150 }]).some((p) => p.includes("percentual")));
  assert.ok(validarDados([{ ...base, valor: -3 }]).some((p) => p.includes("negativo")));
  assert.ok(validarDados([{ ...base, id: "" }]).some((p) => p.includes("id vazio")));
  assert.ok(validarDados([{ ...base, grupo: "" }]).some((p) => p.includes("grupo vazio")));
  assert.ok(validarDados([{ ...base, grupo: "grupo-inventado" }]).some((p) => p.includes("grupo desconhecido")));
  // Crescimento percentual legítimo (429,8%) continua válido.
  assert.deepEqual(
    validarDados([{ ...base, id: "x-crescimento", rotulo: "Crescimento", valor: 429.8 }]),
    [],
  );
});

test("validarDados: A_VERIFICAR é validada (motivo/onde/vitrine)", () => {
  assert.ok(validarDados(undefined, undefined, [null]).length > 0);
  assert.ok(
    validarDados(undefined, undefined, [{ rotulo: "r", motivo: "", onde: "http://x" }]).length >= 2,
  );
  assert.deepEqual(validarDados(), []);
});

test("simularImpacto: vazio/espaço/true/[]/objeto são null, com teto", () => {
  for (const v of ["", " ", true, false, [], [100], {}, null, undefined, "1e308", "1e13", 1e13, "abc", "1.000,00"]) {
    assert.equal(simularImpacto(v), null, JSON.stringify(v));
  }
  assert.equal(simularImpacto(0).pibNaoGerado, 0);
  assert.equal(simularImpacto("1287").valorPerdido, 1287);
  assert.equal(simularImpacto("1287,50").valorPerdido, 1287.5);
  assert.ok(simularImpacto(1e12) !== null);
});

test("celulaCsv: espaço, BOM, tab e | antes do gatilho são neutralizados", () => {
  for (const v of [" =2+2", "\uFEFF=2+2", "|calc", " @SUM(A1:A10)", "\t=cmd", "  +2+2", "\r\n-2+2"]) {
    const interno = celulaCsv(v).slice(1, -1);
    assert.ok(interno.startsWith("'"), JSON.stringify(v));
  }
  assert.equal(celulaCsv("normal"), '"normal"');
});

test("registrosDesde/porHora/variacaoPct: NaN e Infinity viram null", () => {
  assert.equal(registrosDesde(Number.NaN, 0), null);
  assert.equal(registrosDesde(1000, Number.POSITIVE_INFINITY), null);
  assert.equal(registrosDesde(1000, 0, Number.NaN), null);
  assert.equal(registrosDesde(1e308, 0, 1e308), null);
  assert.equal(segundosPorRegistro(Number.POSITIVE_INFINITY), null);
  assert.equal(variacaoPct(Number.NaN, 10), null);
  assert.equal(variacaoPct(10, Number.POSITIVE_INFINITY), null);
  assert.equal(variacaoPct(1e-308, 1e308), null);
});
