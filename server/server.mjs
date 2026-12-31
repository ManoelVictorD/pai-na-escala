// server.mjs - SaaS multi-tenant do Pai Na Escala (Node puro, sem dependencia).
// Isolamento por empresa no servidor, papeis admin/rh/leitor, trilha por hash.
import { createServer } from 'node:http';
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

const empresas = new Map();
function hash(texto) { return createHash('sha256').update(texto).digest('hex'); }
function igualSeguro(a, b) {
  const ba = Buffer.from(String(a)); const bb = Buffer.from(String(b));
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}
export function criarEmpresa(nome, tokenAdmin) {
  const id = randomUUID();
  empresas.set(id, { id, nome, tokens: { admin: hash(tokenAdmin) }, casos: [], trilha: [] });
  return id;
}
function autenticar(req, empresaId) {
  const empresa = empresas.get(empresaId);
  if (!empresa) return null;
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  for (const [papel, guardado] of Object.entries(empresa.tokens)) {
    if (igualSeguro(hash(token), guardado)) return { empresa, papel };
  }
  return null;
}
function responder(res, status, dados) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(dados));
}
export function criarServidor() {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    if (url.pathname === '/healthz') return responder(res, 200, { ok: true });
    const partes = url.pathname.split('/').filter(Boolean);
    if (partes[0] !== 'empresas' || partes.length < 3) return responder(res, 404, { erro: 'rota nao encontrada' });
    const auth = autenticar(req, partes[1]);
    if (!auth) return responder(res, 404, { erro: 'empresa nao encontrada' });
    const { empresa, papel } = auth;
    if (partes[2] === 'casos' && req.method === 'GET') return responder(res, 200, { casos: empresa.casos });
    if (partes[2] === 'casos' && req.method === 'POST') {
      if (papel === 'leitor') return responder(res, 403, { erro: 'leitor nao altera' });
      let corpo = '';
      for await (const trecho of req) { corpo += trecho; if (corpo.length > 65536) return responder(res, 413, { erro: 'corpo grande' }); }
      let dados; try { dados = JSON.parse(corpo); } catch { return responder(res, 400, { erro: 'json invalido' }); }
      const caso = { id: randomUUID(), rotulo: String(dados.rotulo || 'caso').slice(0, 80), criadoEm: new Date().toISOString() };
      empresa.casos.push(caso);
      empresa.trilha.push(hash(JSON.stringify(caso) + (empresa.trilha.at(-1) || '')));
      return responder(res, 201, caso);
    }
    if (partes[2] === 'trilha' && req.method === 'GET') return responder(res, 200, { elos: empresa.trilha.length });
    return responder(res, 405, { erro: 'metodo nao permitido' });
  });
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const porta = Number(process.env.PORT || 4174);
  criarServidor().listen(porta, '127.0.0.1', () => console.log(`pai-na-escala ouvindo em 127.0.0.1:${porta}`));
}
