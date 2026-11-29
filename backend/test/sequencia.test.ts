// Teste com o "node:test", que já vem no Node (nenhuma biblioteca nova).
import assert from "node:assert/strict";
import { test } from "node:test";
import { contarDiasSeguidos } from "../src/modules/dashboard/sequencia.ts";

const HOJE = "2026-03-02";

test("sem registros", () => assert.equal(contarDiasSeguidos([], HOJE), 0));
test("conta até hoje, atravessando o mês", () =>
  assert.equal(contarDiasSeguidos(["2026-03-02", "2026-03-01", "2026-02-28"], HOJE), 3));
test("ontem ainda mantém a sequência", () => assert.equal(contarDiasSeguidos(["2026-03-01"], HOJE), 1));
test("um dia sem registro encerra", () => assert.equal(contarDiasSeguidos(["2026-02-28"], HOJE), 0));
test("para no primeiro buraco", () => assert.equal(contarDiasSeguidos(["2026-03-02", "2026-02-28"], HOJE), 1));
