
// regras.js - nucleo do Pai Na Escala.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
export function diasLicenca(dataProvavel, empresaCidada) {
  const base = dataProvavel >= '2027-01-01' ? 10 : 5;
  return empresaCidada === 'sim' ? base + 15 : base;
}
const CODIGOS = { nascimento: '46 a 52 conforme o caso no manual do eSocial', adocao: '46 a 52 conforme o caso no manual do eSocial', natimorto: '46 a 52 conforme o caso no manual do eSocial' };
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Preencha o formulario.'];
  const erros = [];
  if (!dataValida(e.dataProvavel)) erros.push('Informe a data provavel valida.');
  if (!dataValida(e.dataAviso)) erros.push('Informe a data do aviso valida.');
  if (!['sim', 'nao', 'nao-sei'].includes(e.empresaCidada)) erros.push('Informe a participacao no Empresa Cidada.');
  if (!['sim', 'nao', 'nao-sei'].includes(e.ferias)) erros.push('Informe a emenda de ferias.');
  if (!CODIGOS[e.caso]) erros.push('Informe o caso.');
  return erros;
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const dias = diasLicenca(entrada.dataProvavel, entrada.empresaCidada);
  const inicio = entrada.dataProvavel;
  const fim = somarDias(inicio, dias - 1);
  const retorno = somarDias(fim, 1);
  const estabilidadeAte = somarDias(fim, 30);
  const avisoDias = diasEntre(entrada.dataAviso, entrada.dataProvavel);
  const avisoOk = avisoDias >= 30;
  const sinais = [
    { nivel: avisoOk ? 'ok' : 'atencao', titulo: `Aviso com ${avisoDias} dia(s) de antecedencia`,
      detalhe: avisoOk ? 'Aviso dentro dos 30 dias pedidos pela regra nova.' : 'Aviso abaixo dos 30 dias: registre a ciencia e ajuste a escala sem punir o empregado.',
      fonte: REGRAS.lei.fonte, dataFonte: REGRAS.lei.dataFonte },
    { nivel: 'ok', titulo: `Licenca de ${dias} dia(s): ${formatarData(inicio)} a ${formatarData(fim)}`,
      detalhe: entrada.empresaCidada === 'sim' ? 'Inclui a prorrogacao do Empresa Cidada sobre a base vigente.' : 'Base vigente na data provavel, sem prorrogacao do Empresa Cidada.',
      fonte: REGRAS.lei.fonte, dataFonte: REGRAS.lei.dataFonte },
    { nivel: 'atencao', titulo: `Estabilidade ate ${formatarData(estabilidadeAte)}`,
      detalhe: 'Dispensa sem justa causa dentro da estabilidade gera risco trabalhista: trave a data no sistema de folha.',
      fonte: REGRAS.lei.fonte, dataFonte: REGRAS.lei.dataFonte },
    { nivel: entrada.ferias === 'sim' ? 'ok' : 'atencao', titulo: entrada.ferias === 'sim' ? 'Ferias emendadas planejadas' : 'Ferias nao emendadas ou nao decididas',
      detalhe: 'A emenda pede aviso previo e registro; decida antes do inicio da licenca para nao furar a escala do retorno.',
      fonte: REGRAS.ferias.fonte, dataFonte: REGRAS.ferias.dataFonte },
    { nivel: 'atencao', titulo: 'Evento no eSocial com codigo novo',
      detalhe: `Use os codigos ${CODIGOS[entrada.caso]}. Codigo antigo de 5 dias nao descreve o caso de 2027.`,
      fonte: REGRAS.esocial.fonte, dataFonte: REGRAS.esocial.dataFonte },
  ];
  return {
    ok: true, veredito: avisoOk ? 'escala-pronta' : 'ajustar-aviso',
    rotulo: avisoOk ? 'Escala pronta para a licenca de 2027' : 'Licenca calculada, aviso para ajustar',
    tituloResumo: 'PAI NA ESCALA - plano do afastamento',
    resumo: `Licenca de ${dias} dia(s) de ${formatarData(inicio)} a ${formatarData(fim)}, retorno em ${formatarData(retorno)} e estabilidade ate ${formatarData(estabilidadeAte)}.`,
    metricas: [
      { rotulo: 'Dias de licenca', valor: String(dias) },
      { rotulo: 'Retorno ao trabalho', valor: formatarData(retorno) },
      { rotulo: 'Estabilidade ate', valor: formatarData(estabilidadeAte) },
      { rotulo: 'Aviso previo', valor: `${avisoDias} dia(s)` },
    ],
    sinais,
    listaConferencia: [
      'Registrar o aviso e a data provavel no prontuario.',
      'Cobrir a escala de ' + formatarData(inicio) + ' a ' + formatarData(fim) + '.',
      'Travar dispensa sem justa causa ate ' + formatarData(estabilidadeAte) + '.',
      'Lancar o afastamento no eSocial com o codigo novo do caso.',
      'Exportar o plano para a folha e conferir o retorno.',
    ],
    textoPronto: `Plano de licenca-paternidade: ${dias} dia(s) de ${formatarData(inicio)} a ${formatarData(fim)}, retorno em ${formatarData(retorno)}, estabilidade ate ${formatarData(estabilidadeAte)}, aviso de ${avisoDias} dia(s).`,
    roteiro: [
      'Confirmar a data real do nascimento ou da adocao e recalcular a janela.',
      'Comunicar a equipe e a cobertura da escala.',
      'Lancar o evento no eSocial e guardar o recibo.',
      'Conferir folha, ferias emendadas e retorno.',
    ],
    alertas: [
      'A regra de 10 dias vale a partir de 01/01/2027; caso anterior usa a base antiga.',
      'Codigo do eSocial depende do caso no manual vigente: nao chute o numero.',
      'Demo com dados ficticios, sem dado real de empregado.',
    ],
  };
}
