# Especialistas - Pai Na Escala

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| supabase/supabase (arsenal, SaaS) | multi-tenant com isolamento por empresa e papel | server/server.mjs com token por empresa e 404 cruzado testado |
| thanos-io/thanos (A108, 31/12) | observabilidade e trilha verificavel | trilha por hash encadeado em server/server.mjs |
| apache/kafka (arsenal, eventos) | evento de afastamento como fato registrado, nao planilha solta | casos e trilha no servidor, exportacao para folha |

## Vereditos por disciplina (correcao da auditoria de 31/12/2026)

Referencia, decisao e evidencia por disciplina. N/A somente por
superficie inexistente.

| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor da Lei 15.371/2026 e aceite em `docs/PRODUTO.md` |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro de datas em `src/lib/regras.js`, demo e servidor separados |
| ESP-03 | UX, UI e design system | PASSA | quadro de escala com dez dias marcados, estados completos em `tests/ui.test.js` |
| ESP-04 | Front-end | PASSA | DOM so com textContent, CSP via meta, console silencioso |
| ESP-05 | Back-end e API | PASSA | `server/server.mjs` com token por empresa, papel para alterar e trilha por hash |
| ESP-06 | Dados e BI | PASSA | regras com fonte e data em `src/lib/dados.js`, exportacao do plano para a folha |
| ESP-07 | Mobile e PWA | PASSA | manifesto e service worker em `public/`, responsivo de 320 a 1920px |
| ESP-08 | Desktop | N/A | superficie inexistente: sem aplicativo desktop empacotado |
| ESP-09 | IoT e embarcados | N/A | superficie inexistente: sem firmware nem hardware |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Pages pelo CI, actions por SHA, frescor diario e rollback em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | importacao malformada e acesso cruzado entre empresas testados, fuzz em `scripts/fuzz.mjs` |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy e ZAP no CI |
| ESP-13 | Privacidade e LGPD | PASSA | demo so com dados ficticios, nenhum dado de empregado sai do aparelho na demo |
| ESP-14 | QA e testes | PASSA | unidade, UI, servidor, estatico, fuzz, mutacao e antecipatorios em `tests/` |
| ESP-15 | Performance | PASSA | budget em `scripts/performance-budget.mjs` reprovando estouro |
| ESP-16 | Acessibilidade | PASSA | axe no gate visual, foco visivel e bloco de cores forcadas em `src/styles.css` |
| ESP-17 | Codigo limpo e higiene | PASSA | lint real, format check, knip e typecheck nos scripts do `package.json` |
| ESP-18 | Documentacao e DX | PASSA | README, THREAT-MODEL com catalogo A57 a A64 e matriz A65, limites honestos |
| ESP-19 | Release e supply chain | PASSA | SBOM e atestacao no workflow de release, Dependabot com cooldown |
| ESP-20 | Observabilidade e incidente | PASSA | trilha encadeada por hash, runbook especifico e canario A49 plantado |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | governanca da regra com fonte e validade; sem modelo treinado, calculo deterministico de datas |
