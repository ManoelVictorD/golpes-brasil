// export-data.mjs — gera data/indicadores.csv e data/indicadores.json
// a partir de src/data.mjs (fonte única). Rode após editar os dados:
//   node scripts/export-data.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gerarCsv, gerarJson, validarDados } from "../src/analytics.mjs";
import { A_VERIFICAR } from "../src/data.mjs";

const problemas = validarDados();
if (problemas.length > 0) {
  console.error("Dados inválidos:\n" + problemas.join("\n"));
  process.exit(1);
}
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
writeFileSync(join(raiz, "data", "indicadores.csv"), gerarCsv(), "utf8");
writeFileSync(join(raiz, "data", "indicadores.json"), gerarJson() + "\n", "utf8");
writeFileSync(
  join(raiz, "data", "a-verificar.json"),
  JSON.stringify(A_VERIFICAR, null, 2) + "\n",
  "utf8",
);
console.log("data/indicadores.csv, data/indicadores.json e data/a-verificar.json gerados.");
