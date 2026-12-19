// Regressão 2026-12-19: o campo de busca do filtro tinha largura
// automática maior que a coluna flexível e sobrepunha os botões
// Exportar CSV e Exportar JSON no desktop e no mobile.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('campo de busca fica dentro da coluna, sem sobrepor os botões', () => {
  assert.match(css, /\.campo input, \.campo select \{ width: 100%; min-width: 0; box-sizing: border-box; \}/);
  assert.match(css, /\.campo-busca \{ flex: 1 1 200px; min-width: min\(200px, 100%\); \}/);
});
