require("dotenv").config();
const mongoose = require("mongoose");
const State = require("../models/State");

const MONGO_URI = process.env.MONGO_URI;

const states = [
  {
    name: "Acre",
    abbreviation: "AC",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte do Brasil." },
      { order: 2, text: "Faz fronteira com Peru e Bolívia." },
      { order: 3, text: "É um dos estados menos populosos do país." },
      { order: 4, text: "Sua capital é Rio Branco." },
      { order: 5, text: "Sua sigla é AC." },
    ],
  },
  {
    name: "Alagoas",
    abbreviation: "AL",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É conhecido por suas belas praias." },
      { order: 3, text: "Possui muitas lagoas." },
      { order: 4, text: "Sua capital é Maceió." },
      { order: 5, text: "Sua sigla é AL." },
    ],
  },
  {
    name: "Amapá",
    abbreviation: "AP",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "É cortado pela Linha do Equador." },
      { order: 3, text: "Faz fronteira com a Guiana Francesa." },
      { order: 4, text: "Sua capital é Macapá." },
      { order: 5, text: "Sua sigla é AP." },
    ],
  },
  {
    name: "Amazonas",
    abbreviation: "AM",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "É o maior estado do Brasil em território." },
      { order: 3, text: "Abriga grande parte da Floresta Amazônica." },
      { order: 4, text: "Sua capital é Manaus." },
      { order: 5, text: "Sua sigla é AM." },
    ],
  },
  {
    name: "Bahia",
    abbreviation: "BA",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É um dos estados mais populosos do Nordeste." },
      { order: 3, text: "Foi a primeira capital do Brasil colonial." },
      { order: 4, text: "Sua capital é Salvador." },
      { order: 5, text: "Sua sigla é BA." },
    ],
  },
  {
    name: "Ceará",
    abbreviation: "CE",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É conhecido por suas praias e falésias." },
      { order: 3, text: "É um grande destino turístico do Nordeste." },
      { order: 4, text: "Sua capital é Fortaleza." },
      { order: 5, text: "Sua sigla é CE." },
    ],
  },
  {
    name: "Distrito Federal",
    abbreviation: "DF",
    region: "Centro-Oeste",
    hints: [
      { order: 1, text: "Fica na região Centro-Oeste." },
      { order: 2, text: "Não é um estado." },
      { order: 3, text: "Abriga os três poderes do país." },
      { order: 4, text: "Sua capital é Brasília." },
      { order: 5, text: "Sua sigla é DF." },
    ],
  },
  {
    name: "Espírito Santo",
    abbreviation: "ES",
    region: "Sudeste",
    hints: [
      { order: 1, text: "Fica na região Sudeste." },
      { order: 2, text: "É conhecido por suas montanhas e litoral." },
      { order: 3, text: "Tem forte produção de café." },
      { order: 4, text: "Sua capital é Vitória." },
      { order: 5, text: "Sua sigla é ES." },
    ],
  },
  {
    name: "Goiás",
    abbreviation: "GO",
    region: "Centro-Oeste",
    hints: [
      { order: 1, text: "Fica na região Centro-Oeste." },
      { order: 2, text: "É conhecido pelo agronegócio." },
      { order: 3, text: "Foi desmembrado para criação do DF." },
      { order: 4, text: "Sua capital é Goiânia." },
      { order: 5, text: "Sua sigla é GO." },
    ],
  },
  {
    name: "Maranhão",
    abbreviation: "MA",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É conhecido pelos Lençóis Maranhenses." },
      { order: 3, text: "Tem forte influência cultural nordestina." },
      { order: 4, text: "Sua capital é São Luís." },
      { order: 5, text: "Sua sigla é MA." },
    ],
  },
  {
    name: "Mato Grosso",
    abbreviation: "MT",
    region: "Centro-Oeste",
    hints: [
      { order: 1, text: "Fica na região Centro-Oeste." },
      { order: 2, text: "Possui parte do Pantanal." },
      { order: 3, text: "Tem forte produção agrícola." },
      { order: 4, text: "Sua capital é Cuiabá." },
      { order: 5, text: "Sua sigla é MT." },
    ],
  },
  {
    name: "Mato Grosso do Sul",
    abbreviation: "MS",
    region: "Centro-Oeste",
    hints: [
      { order: 1, text: "Fica na região Centro-Oeste." },
      { order: 2, text: "Foi desmembrado de outro estado." },
      { order: 3, text: "Possui grande parte do Pantanal." },
      { order: 4, text: "Sua capital é Campo Grande." },
      { order: 5, text: "Sua sigla é MS." },
    ],
  },
  {
    name: "Minas Gerais",
    abbreviation: "MG",
    region: "Sudeste",
    hints: [
      { order: 1, text: "Fica na região Sudeste." },
      { order: 2, text: "É famoso pelo pão de queijo." },
      { order: 3, text: "Tem forte tradição na mineração." },
      { order: 4, text: "Sua capital é Belo Horizonte." },
      { order: 5, text: "Sua sigla é MG." },
    ],
  },
  {
    name: "Pará",
    abbreviation: "PA",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "É um dos maiores estados do Brasil." },
      { order: 3, text: "É conhecido pelo Círio de Nazaré." },
      { order: 4, text: "Sua capital é Belém." },
      { order: 5, text: "Sua sigla é PA." },
    ],
  },
  {
    name: "Paraíba",
    abbreviation: "PB",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "Possui belas praias." },
      { order: 3, text: "Tem forte tradição cultural nordestina." },
      { order: 4, text: "Sua capital é João Pessoa." },
      { order: 5, text: "Sua sigla é PB." },
    ],
  },
  {
    name: "Paraná",
    abbreviation: "PR",
    region: "Sul",
    hints: [
      { order: 1, text: "Fica na região Sul." },
      { order: 2, text: "Faz fronteira com Paraguai e Argentina." },
      { order: 3, text: "Abriga as Cataratas do Iguaçu." },
      { order: 4, text: "Sua capital é Curitiba." },
      { order: 5, text: "Sua sigla é PR." },
    ],
  },
  {
    name: "Pernambuco",
    abbreviation: "PE",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É famoso pelo frevo e maracatu." },
      { order: 3, text: "Possui o arquipélago de Fernando de Noronha." },
      { order: 4, text: "Sua capital é Recife." },
      { order: 5, text: "Sua sigla é PE." },
    ],
  },
  {
    name: "Piauí",
    abbreviation: "PI",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "Tem pequeno litoral." },
      {
        order: 3,
        text: "É conhecido pelo Parque Nacional da Serra da Capivara.",
      },
      { order: 4, text: "Sua capital é Teresina." },
      { order: 5, text: "Sua sigla é PI." },
    ],
  },
  {
    name: "Rio Grande do Norte",
    abbreviation: "RN",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É conhecido por suas dunas e praias." },
      { order: 3, text: "Possui o ponto mais próximo da África." },
      { order: 4, text: "Sua capital é Natal." },
      { order: 5, text: "Sua sigla é RN." },
    ],
  },
  {
    name: "Rio Grande do Sul",
    abbreviation: "RS",
    region: "Sul",
    hints: [
      { order: 1, text: "Fica na região Sul." },
      { order: 2, text: "Faz fronteira com Uruguai e Argentina." },
      { order: 3, text: "É conhecido pelo chimarrão." },
      { order: 4, text: "Sua capital é Porto Alegre." },
      { order: 5, text: "Sua sigla é RS." },
    ],
  },
  {
    name: "Rio de Janeiro",
    abbreviation: "RJ",
    region: "Sudeste",
    hints: [
      { order: 1, text: "Fica na região Sudeste." },
      { order: 2, text: "É famoso por suas praias e carnaval." },
      { order: 3, text: "Abriga o Cristo Redentor." },
      { order: 4, text: "Sua capital tem o mesmo nome do estado." },
      { order: 5, text: "Sua sigla é RJ." },
    ],
  },
  {
    name: "Rondônia",
    abbreviation: "RO",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "Faz fronteira com a Bolívia." },
      { order: 3, text: "Tem forte presença da Amazônia." },
      { order: 4, text: "Sua capital é Porto Velho." },
      { order: 5, text: "Sua sigla é RO." },
    ],
  },
  {
    name: "Roraima",
    abbreviation: "RR",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "Faz fronteira com Venezuela e Guiana." },
      { order: 3, text: "É um dos estados menos populosos." },
      { order: 4, text: "Sua capital é Boa Vista." },
      { order: 5, text: "Sua sigla é RR." },
    ],
  },
  {
    name: "Santa Catarina",
    abbreviation: "SC",
    region: "Sul",
    hints: [
      { order: 1, text: "Fica na região Sul." },
      { order: 2, text: "É conhecido pelas festas de tradição alemã." },
      { order: 3, text: "Possui belas praias." },
      { order: 4, text: "Sua capital é Florianópolis." },
      { order: 5, text: "Sua sigla é SC." },
    ],
  },
  {
    name: "São Paulo",
    abbreviation: "SP",
    region: "Sudeste",
    hints: [
      { order: 1, text: "Fica na região Sudeste." },
      { order: 2, text: "É o estado mais populoso do Brasil." },
      { order: 3, text: "Tem o maior PIB do país." },
      { order: 4, text: "Sua capital é a maior cidade do Brasil." },
      { order: 5, text: "Sua sigla é SP." },
    ],
  },
  {
    name: "Sergipe",
    abbreviation: "SE",
    region: "Nordeste",
    hints: [
      { order: 1, text: "Fica na região Nordeste." },
      { order: 2, text: "É o menor estado do Brasil em território." },
      { order: 3, text: "Possui litoral no Oceano Atlântico." },
      { order: 4, text: "Sua capital é Aracaju." },
      { order: 5, text: "Sua sigla é SE." },
    ],
  },
  {
    name: "Tocantins",
    abbreviation: "TO",
    region: "Norte",
    hints: [
      { order: 1, text: "Fica na região Norte." },
      { order: 2, text: "Foi criado em 1988." },
      { order: 3, text: "É um dos estados mais novos do Brasil." },
      { order: 4, text: "Sua capital é Palmas." },
      { order: 5, text: "Sua sigla é TO." },
    ],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Mongo conectado para seed");

    await State.deleteMany();
    console.log("Estados antigos removidos");

    await State.insertMany(states);
    console.log("Estados inseridos com sucesso");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
