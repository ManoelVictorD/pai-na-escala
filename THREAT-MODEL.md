# Modelo de ameacas - Pai Na Escala

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. Demo sem dado real; o servidor do SaaS isola empresas e exige papel para alterar, conforme docs.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://q6p52vyd2do786v7n3bf5uc7u.canarytokens.com/

## Fora de escopo declarado

Ferramenta de planejamento com dados ficticios na demo. Confira a norma vigente e o manual do eSocial antes de lancar evento real; nao substitui orientacao trabalhista.

## Cobertura por catalogo de ameacas (A57 a A64)

Matriz viva deste planejador de afastamento paterno com demo local e
servidor multi-tenant, revisada em 31/12/2026. Cobertura absoluta
nao e declarada.

| Item | Leitura neste repositorio | Evidencia |
|---|---|---|
| A57 catalogo autoritativo | Ameacas da tabela acima: XSS, importacao gigante, link forjado, framing, regra vencida, armazenamento local, dependencia e copia | Esta secao e a tabela de ameacas |
| A58 ASVS por risco | Nivel 1 na demo estatica e controles de sessao e papel no servidor: token por empresa e comparacao em tempo constante | `server/server.mjs`, `tests/server.test.js` |
| A59 LLM, agente e MCP | N/A por superficie inexistente: sem modelo nem agente, so calculo de datas e codigos do eSocial | `src/lib/regras.js` |
| A60 KEV e inventario diario | Dependabot, npm audit e Trivy no CI; alerta novo corrigido na mesma passada | Workflows do CI, `package-lock.json` |
| A61 SLSA e proveniencia | Release com SBOM e atestacao; actions por SHA com lockfile | `.github/workflows/release.yml`, `actions.lock` |
| A62 superficies cloud, IoT, mobile e desktop | Web estatica, PWA e servidor Node local; sem nuvem propria, hardware ou desktop | `public/manifest.webmanifest`, `server/server.mjs` |
| A63 humano e social | Demo so com dados ficticios e aviso de conferir a norma e o manual do eSocial antes de lancar evento real | `docs/PRODUTO.md`, alertas de `avaliar` |
| A64 deteccao e resposta exercitada | Canario A49 plantado, trilha encadeada por hash no servidor e runbook com rollback | `docs/RUNBOOK.md`, `server/server.mjs` |

## Matriz de testes por camada (A65)

| Camada | Evidencia executavel |
|---|---|
| Unidade e regras de data | `tests/regras.test.js` e `tests/antecipatorios.test.js` |
| Interface e estados | `tests/ui.test.js` com vazio, erro, carregando e salvos |
| Servidor e isolamento | `tests/server.test.js` com token por empresa e trilha |
| Estatico, frescor e canario | `tests/static.test.js` e `scripts/check-frescor.mjs` |
| Fuzz | `scripts/fuzz.mjs` com semente fixa sobre as funcoes puras |
| Coverage e mutacao | Vitest com coverage e Stryker sobre o nucleo |
| Visual, axe e console | Gate visual em 3 larguras, `scripts/axe-check.mjs`, `scripts/console-check.mjs` |
| Performance | `scripts/performance-budget.mjs` com orcamento travado |
| Seguranca | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, SBOM e ZAP no CI |
| Firmware e HIL | N/A por superficie inexistente: sem hardware neste produto |
