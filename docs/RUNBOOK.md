# Operacao do Pai Na Escala

Planejador do afastamento paterno que entra em vigor em 01/01/2027:
10 dias de licenca, aviso de 30 dias, estabilidade, ferias emendadas
e codigos 46 a 52 do eSocial. Tem duas superficies: a demo estatica
publicada e o servidor multi-tenant em `server/server.mjs`. Operar e
manter a janela calculada fiel a norma vigente.

## Subida da demo e do servidor

A demo sobe pela branch main, que dispara o CI e o Deploy Pages;
confira na pagina ao vivo o exemplo com data provavel em 2027
mostrando 10 dias e o retorno calculado. O servidor local sobe com
`npm start`, que executa `node server/server.mjs`; antes de subir,
rode `npm test` e confira `tests/server.test.js`, que prova o
isolamento por empresa e a trilha encadeada por hash.

## Saude da regra e do frescor

Os sinais de saude sao a validade das regras em `src/lib/dados.js`,
conferida por `npm run check:frescor`, e o workflow diario de
frescor verde. Portaria nova do MTE ou mudanca no manual do eSocial
sem atualizacao das fontes datadas e sintoma operacional mesmo com a
pagina no ar, porque o codigo lancado na folha pode sair errado. A
data da fonte aparece em cada sinal do resultado.

## Diagnostico quando a janela nao bate

Confira a data provavel primeiro: antes de 01/01/2027 a base e de 5
dias, de 2027 em diante sao 10, e o Empresa Cidada soma 15 sobre a
base, tudo em `diasLicenca` de `src/lib/regras.js`. Aviso abaixo de
30 dias muda o veredito para ajustar o aviso, sem encurtar a licenca.
No servidor, acesso cruzado entre empresas responde sem revelar o
caso e a trilha por hash mostra quem alterou o que; divergencia de
trilha e incidente, nao erro de tela.

## Rollback da publicacao e do servidor

Demo com regra errada volta republicando o commit anterior conhecido
bom pelo workflow de Pages, sem reescrever historico. No servidor,
exporte a trilha, reverta o commit e suba com `npm start` de novo,
conferindo um caso ficticio de ponta a ponta. Regra corrigida so
volta com a norma reconferida e fonte e data novas em
`src/lib/dados.js`. O motivo do retorno fica no CHANGELOG.

## Escalacao e contatos

Divergencia trabalhista vai para issue citando a lei, o decreto ou a
portaria com data, nunca opiniao de rede social. Falha de seguranca
ou de isolamento entre empresas segue o relato privado do
SECURITY.md. Alerta do canario A49 e incidente: preserve o alerta,
nao acesse a URL e trate como copia nao autorizada. O mantenedor e o
dono do repositorio e decide republicar ou segurar a demo.
