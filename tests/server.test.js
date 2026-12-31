import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { criarEmpresa, criarServidor } from '../server/server.mjs';
let servidor; let base; let empresaA; let empresaB;
beforeAll(async () => {
  empresaA = criarEmpresa('Empresa A ficticia', 'token-a');
  empresaB = criarEmpresa('Empresa B ficticia', 'token-b');
  servidor = criarServidor();
  await new Promise((r) => servidor.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${servidor.address().port}`;
});
afterAll(() => servidor.close());
const cab = (t) => ({ authorization: `Bearer ${t}`, 'content-type': 'application/json' });
describe('saas multi-tenant', () => {
  it('saude publica e isolamento entre empresas', async () => {
    expect((await fetch(`${base}/healthz`)).status).toBe(200);
    const criado = await fetch(`${base}/empresas/${empresaA}/casos`, { method: 'POST', headers: cab('token-a'), body: JSON.stringify({ rotulo: 'Caso ficticio' }) });
    expect(criado.status).toBe(201);
    const listaB = await (await fetch(`${base}/empresas/${empresaB}/casos`, { headers: cab('token-b') })).json();
    expect(listaB.casos).toEqual([]);
    const cruzado = await fetch(`${base}/empresas/${empresaA}/casos`, { headers: cab('token-b') });
    expect(cruzado.status).toBe(404);
  });
  it('json invalido e rota desconhecida', async () => {
    const r = await fetch(`${base}/empresas/${empresaA}/casos`, { method: 'POST', headers: cab('token-a'), body: 'lixo' });
    expect(r.status).toBe(400);
    expect((await fetch(`${base}/nada`)).status).toBe(404);
    const trilha = await (await fetch(`${base}/empresas/${empresaA}/trilha`, { headers: cab('token-a') })).json();
    expect(trilha.elos).toBe(1);
  });
});
