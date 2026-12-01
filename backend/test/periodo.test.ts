import assert from "node:assert/strict";
import { test } from "node:test";
import { montarIntervalos, PERIODOS } from "../src/modules/relatorios/periodo.ts";

test("cada período cobre exatamente os seus dias, sem sobrepor", () => {
  for (const [dias, tamanho] of Object.entries(PERIODOS)) {
    const lista = montarIntervalos("2026-03-10", Number(dias), tamanho);
    const cobertos = lista.reduce((n, i) => n + (Date.parse(i.fim) - Date.parse(i.inicio)) / 86_400_000 + 1, 0);
    assert.equal(cobertos, Number(dias));
    assert.equal(lista.at(-1)?.fim, "2026-03-10");
  }
});

test("90 dias viram 13 semanas, a mais antiga menor", () => {
  const lista = montarIntervalos("2026-03-10", 90, 7);
  assert.equal(lista.length, 13);
  assert.deepEqual(lista[0], { inicio: "2025-12-11", fim: "2025-12-16" });
});
