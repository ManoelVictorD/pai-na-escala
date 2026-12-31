# Pai Na Escala

Planejamento local do afastamento paterno a partir de 01/01/2027: 10 dias de licenca, aviso de 30 dias, estabilidade, ferias emendadas e codigos novos do eSocial, com janela calculada, alertas e exportacao para a folha. Demo do SaaS, dados ficticios.

**Demo:** https://manoelvictord.github.io/pai-na-escala/
**Repositorio:** https://github.com/ManoelVictorD/pai-na-escala

## A dor

A Lei 15.371/2026 entra em vigor em 01/01/2027: licenca-paternidade de 10 dias em 2027, aviso ao empregador com 30 dias de antecedencia, estabilidade ate um mes depois do fim, ferias emendadas com aviso previo e codigos novos 46 a 52 no eSocial, conforme Decreto 13.213/2026 e Portaria MTE 2.246, ambos de 23/12/2026.

## O que a ferramenta faz

Data provavel e data do aviso entram, sai a janela da licenca, o prazo do aviso, o fim da estabilidade, a emenda de ferias, o codigo do eSocial por caso e a lista de tarefas do RH com exportacao para a folha. Demo local do SaaS multi-tenant, com empresa ficticia e sem dado real.

## Numeros do caso, com recorte

- **10 dias**: licenca em 2027 pela Lei 15.371/2026
- **30 dias**: aviso previo ao empregador
- **46 a 52**: codigos novos no eSocial

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- Lei 15.371/2026, vigencia a partir de 01/01/2027: licenca-paternidade de 10 dias em 2027, aviso ao empregador com 30 dias de antecedencia e estabilidade ate um mes depois do fim da licenca (conferido em 2026-12-23).
- Decreto 13.213/2026 e Portaria MTE 2.246, ambos de 23/12/2026: codigos novos 46 a 52 no eSocial para os casos de licenca-paternidade (conferido em 2026-12-23).
- Ferias emendadas a licenca-paternidade com aviso previo, conforme a regra nova vigente a partir de 01/01/2027 divulgada em dezembro de 2026 (conferido em 2026-12-23).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-03-31. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Ferramenta de planejamento com dados ficticios na demo. Confira a norma vigente e o manual do eSocial antes de lancar evento real; nao substitui orientacao trabalhista.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://q6p52vyd2do786v7n3bf5uc7u.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
