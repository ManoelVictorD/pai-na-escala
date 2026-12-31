// dados.js - fatos, fontes e validade de Pai Na Escala.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-03-31" };
export const REGRAS = {
  lei: { fonte: "Lei 15.371/2026, vigencia a partir de 01/01/2027: licenca-paternidade de 10 dias em 2027, aviso ao empregador com 30 dias de antecedencia e estabilidade ate um mes depois do fim da licenca", dataFonte: "2026-12-23" },
  esocial: { fonte: "Decreto 13.213/2026 e Portaria MTE 2.246, ambos de 23/12/2026: codigos novos 46 a 52 no eSocial para os casos de licenca-paternidade", dataFonte: "2026-12-23" },
  ferias: { fonte: "Ferias emendadas a licenca-paternidade com aviso previo, conforme a regra nova vigente a partir de 01/01/2027 divulgada em dezembro de 2026", dataFonte: "2026-12-23" }
};
export const OPCOES = {
  "empresaCidada": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "ferias": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "caso": [
    "nascimento",
    "adocao",
    "natimorto"
  ]
};
export const ROTULOS_OPCAO = {
  "empresaCidada": {
    "sim": "Sim, participa",
    "nao": "Nao participa",
    "nao-sei": "Nao sei"
  },
  "ferias": {
    "sim": "Sim, emendar ferias",
    "nao": "Nao emendar",
    "nao-sei": "Ainda nao decidido"
  },
  "caso": {
    "nascimento": "Nascimento",
    "adocao": "Adocao ou guarda",
    "natimorto": "Natimorto ou obito"
  }
};
export const CAMPOS_TEXTO = ["dataProvavel", "dataAviso"];
export const EXEMPLO = {
  "dataProvavel": "2027-02-10",
  "dataAviso": "2027-01-05",
  "empresaCidada": "nao",
  "ferias": "sim",
  "caso": "nascimento"
};
export const AVISO = "Ferramenta de planejamento com dados ficticios na demo. Confira a norma vigente e o manual do eSocial antes de lancar evento real; nao substitui orientacao trabalhista.";
