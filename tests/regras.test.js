
import { describe, it, expect } from 'vitest';
import { avaliar, diasLicenca, validarEntrada, formatarData } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
describe('pai', () => {
  it('exemplo calcula 10 dias e aviso suficiente', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.metricas[0].valor).toBe('10');
    expect(r.veredito).toBe('escala-pronta');
  });
  it('empresa cidada prorroga e 2026 usa base antiga', () => {
    expect(diasLicenca('2027-02-10', 'sim')).toBe(25);
    expect(diasLicenca('2026-12-10', 'nao')).toBe(5);
  });
  it('aviso curto alerta', () => {
    const r = avaliar({ ...EXEMPLO, dataAviso: '2027-02-01' });
    expect(r.veredito).toBe('ajustar-aviso');
  });
  it('validacao', () => {
    expect(validarEntrada({}).length).toBeGreaterThan(0);
    expect(avaliar(null).ok).toBe(false);
    expect(formatarData('2027-02-10')).toBe('10/02/2027');
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
  });
});
