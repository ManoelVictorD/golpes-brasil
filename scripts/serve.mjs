// Servidor estático mínimo para o console-check (A39) — sem dependência.
// Uso: node scripts/serve.mjs [porta] — serve o diretório do projeto em
// 127.0.0.1, com Content-Type correto e sem logar nada no console do navegador.
//
// Segurança (auditoria 12/12): o caminho pedido é decodificado com
// tratamento de erro (percent-encoding inválido = 400, nunca 500),
// resolvido com realpath e conferido contra a raiz COM separador —
// prefixo sem separador deixava `/..%2f<projeto>2%2fsegredo.txt` passar
// (200) porque "<raiz>2" começa com "<raiz>". Dotfiles e pastas ocultas
// (.git, .github, .gitleaks.toml) nunca são servidos; a única exceção é
// .well-known/ (security.txt público por desenho). Symlink que escapa da
// raiz também é rejeitado pelo realpath.
import { createReadStream, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = realpathSync(resolve(join(new URL(".", import.meta.url).pathname, "..")));
const port = Number(process.argv[2] ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  // frame-ancestors só vale por header (na meta geraria mensagem no
  // console — A39); aqui, no servidor local, ele entra como header.
  "Content-Security-Policy": "frame-ancestors 'none'; base-uri 'none'",
};

function responder(res, status, corpo) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8", ...HEADERS });
  res.end(corpo);
}

/** Resolve o pathname pedido para um arquivo real dentro da raiz, ou erro. */
function resolverArquivo(pathname) {
  let decodificado;
  try {
    decodificado = decodeURIComponent(pathname);
  } catch {
    return { erro: 400 }; // percent-encoding inválido (ex.: %E0%A4%A)
  }
  if (decodificado.includes("\0") || decodificado.includes("\\")) return { erro: 400 };
  const segmentos = decodificado.split("/").filter((s) => s !== "" && s !== ".");
  // Dotfiles/pastas ocultas fora; .well-known é a exceção pública.
  for (const [i, segmento] of segmentos.entries()) {
    if (segmento.startsWith(".") && !(i === 0 && segmento === ".well-known")) {
      return { erro: 404 };
    }
  }
  let real;
  try {
    real = realpathSync(resolve(root, ...segmentos));
  } catch {
    return { erro: 404 };
  }
  // Prefixo COM separador: "<raiz>2/segredo" não está dentro de "<raiz>".
  if (real !== root && !real.startsWith(root + sep)) return { erro: 404 };
  let stat;
  try {
    stat = statSync(real);
  } catch {
    return { erro: 404 };
  }
  if (stat.isDirectory()) {
    try {
      real = realpathSync(join(real, "index.html"));
      stat = statSync(real);
    } catch {
      return { erro: 404 };
    }
    if (!real.startsWith(root + sep)) return { erro: 404 };
  }
  if (!stat.isFile()) return { erro: 404 };
  return { arquivo: real };
}

const server = createServer((req, res) => {
  try {
    if (req.method !== "GET" && req.method !== "HEAD") {
      responder(res, 405, "method not allowed");
      return;
    }
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const { arquivo, erro } = resolverArquivo(url.pathname);
    if (erro) {
      responder(res, erro, erro === 400 ? "bad request" : "not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": TYPES[extname(arquivo)] ?? "application/octet-stream",
      ...HEADERS,
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(arquivo).pipe(res);
  } catch {
    if (!res.headersSent) responder(res, 500, "error");
    else res.destroy();
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`servindo ${root} em http://127.0.0.1:${server.address().port}/`);
});
