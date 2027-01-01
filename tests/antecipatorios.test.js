// Testes antecipatorios do Pai Na Escala: metamorfico sobre a janela
// da licenca e diferencial de fuso na virada da regra de 2027.
import { describe, expect, it } from 'vitest';
import { avaliar, diasLicenca } from '../src/lib/regras.js';

const base = {
  dataProvavel: '2027-02-10', dataAviso: '2026-12-20',
  empresaCidada: 'nao', ferias: 'nao', caso: 'nascimento',
};

describe('metamorfico: prorrogar nunca encurta a licenca', () => {
  it('Empresa Cidada soma 15 dias sobre qualquer base', () => {
    for (const data of ['2026-06-15', '2026-12-31', '2027-01-01', '2027-09-30']) {
      expect(diasLicenca(data, 'sim')).toBe(diasLicenca(data, 'nao') + 15);
      expect(diasLicenca(data, 'nao-sei')).toBe(diasLicenca(data, 'nao'));
    }
  });

  it('aviso mais cedo nunca piora o veredito', () => {
    const cedo = avaliar({ ...base, dataAviso: '2026-12-01' });
    const tarde = avaliar({ ...base, dataAviso: '2027-01-20' });
    expect(cedo.veredito).toBe('escala-pronta');
    expect(tarde.veredito).toBe('ajustar-aviso');
    expect(cedo.metricas[0].valor).toBe(tarde.metricas[0].valor);
  });
});

describe('diferencial de fuso e virada de regra', () => {
  it('31/12/2026 usa base de 5 dias e 01/01/2027 usa 10, sem depender de timezone', () => {
    expect(diasLicenca('2026-12-31', 'nao')).toBe(5);
    expect(diasLicenca('2027-01-01', 'nao')).toBe(10);
    const virada = avaliar({ ...base, dataProvavel: '2027-01-01', dataAviso: '2026-11-15' });
    expect(virada.resumo).toContain('10 dia(s) de 01/01/2027 a 10/01/2027');
    expect(virada.resumo).toContain('retorno em 11/01/2027');
  });

  it('ano bissexto nao desloca o fim da janela', () => {
    const bissexto = avaliar({ ...base, dataProvavel: '2028-02-28', dataAviso: '2028-01-10' });
    expect(bissexto.resumo).toContain('de 28/02/2028 a 08/03/2028');
  });
});
