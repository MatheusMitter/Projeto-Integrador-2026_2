// Volta da rede (src/services/rede.ts). O Android avisa a cada mudança de
// sinal com a rede ligada; a sincronização só deve ser pedida quando a
// internet volta de verdade.

import { test } from "node:test";
import assert from "node:assert/strict";

import { avisarRedeParaTeste, definirRedeParaTeste } from "./apoio/expo-network-node.mjs";
import { aoVoltarARede } from "../src/services/rede.ts";

// tempo para a leitura inicial do estado da rede terminar
const umInstante = () => new Promise((resolver) => setImmediate(resolver));

async function ouvir(redeNoComeco) {
  definirRedeParaTeste(redeNoComeco);
  const contagem = { voltas: 0 };
  contagem.parar = aoVoltarARede(() => contagem.voltas++);
  await umInstante();
  return contagem;
}

test("com a rede ligada, os avisos de sinal não contam como volta", async () => {
  const c = await ouvir(true);
  avisarRedeParaTeste(true);
  avisarRedeParaTeste(true);
  avisarRedeParaTeste(true);
  assert.equal(c.voltas, 0);
  c.parar();
});

test("a rede cai e volta: avisa uma vez só", async () => {
  const c = await ouvir(true);
  avisarRedeParaTeste(false);
  avisarRedeParaTeste(true);
  avisarRedeParaTeste(true);
  assert.equal(c.voltas, 1);
  c.parar();
});

test("começou sem rede: o primeiro aviso de rede ligada conta como volta", async () => {
  const c = await ouvir(false);
  avisarRedeParaTeste(true);
  assert.equal(c.voltas, 1);
  c.parar();
});

test("quem parou de ouvir não é mais avisado", async () => {
  const c = await ouvir(false);
  c.parar();
  avisarRedeParaTeste(true);
  assert.equal(c.voltas, 0);
});
