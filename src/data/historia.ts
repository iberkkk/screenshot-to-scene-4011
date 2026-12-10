import { images } from "./images";

export type TimelineEvent = {
  year: string;
  title: string;
  text: string;
  image: string;
};

export const timeline: TimelineEvent[] = [
  {
    year: "1910",
    title: "Nasce o time do povo",
    text: "Em 1º de setembro de 1910, um grupo de operários do bairro do Bom Retiro, em São Paulo, se reúne sob a luz de um lampião na esquina das ruas José Paulino e Cônego Martins e funda o Sport Club Corinthians Paulista.",
    image: images.lampiao,
  },
  {
    year: "1914",
    title: "O primeiro título",
    text: "Quatro anos depois da fundação, o Corinthians conquista seu primeiro Campeonato Paulista — e de forma invicta. O clube de operários mostrava que podia vencer os times da elite.",
    image: images.timeAntigo,
  },
  {
    year: "1922",
    title: "Campeão do Centenário",
    text: "No ano do centenário da Independência do Brasil, o Timão vence o Paulista e abre caminho para o tricampeonato de 1922, 1923 e 1924.",
    image: images.timeAntigo,
  },
  {
    year: "1954",
    title: "IV Centenário de São Paulo",
    text: "O Corinthians conquista o Campeonato Paulista do IV Centenário da cidade de São Paulo, um dos títulos mais simbólicos da sua história.",
    image: images.trofeu,
  },
  {
    year: "1976",
    title: "A Invasão Corinthiana",
    text: "Em 5 de dezembro de 1976, dezenas de milhares de corinthianos viajam ao Rio de Janeiro e dividem o Maracanã na semifinal do Brasileiro contra o Fluminense. Um dos maiores deslocamentos de torcida da história do futebol.",
    image: images.torcida,
  },
  {
    year: "1977",
    title: "O gol de Basílio",
    text: "Em 13 de outubro de 1977, Basílio marca contra a Ponte Preta e encerra um jejum de quase 23 anos sem títulos. São Paulo para para comemorar.",
    image: images.comemoracao,
  },
  {
    year: "1982",
    title: "Democracia Corinthiana",
    text: "Liderado por Sócrates, Wladimir, Casagrande e Zenon, o elenco passa a decidir tudo pelo voto. O movimento marca o futebol e o país, e rende o bicampeonato paulista de 1982 e 1983.",
    image: images.lance,
  },
  {
    year: "1990",
    title: "Campeão brasileiro",
    text: "Com Neto como grande nome, o Corinthians vence o São Paulo na final e conquista seu primeiro Campeonato Brasileiro.",
    image: images.trofeu,
  },
  {
    year: "2000",
    title: "Campeão do mundo",
    text: "Em 14 de janeiro de 2000, no Maracanã, o Timão vence o Vasco nos pênaltis e conquista o primeiro Mundial de Clubes organizado pela FIFA.",
    image: images.comemoracao,
  },
  {
    year: "2012",
    title: "Libertadores e bi mundial",
    text: "Invicto, o Corinthians conquista a Copa Libertadores em 4 de julho, contra o Boca Juniors, no Pacaembu. Em 16 de dezembro, em Yokohama, vence o Chelsea por 1 a 0, com gol de Guerrero, e é bicampeão mundial.",
    image: images.trofeu,
  },
  {
    year: "2014",
    title: "A casa própria",
    text: "Em maio de 2014 é inaugurada a arena do Corinthians em Itaquera, na Zona Leste de São Paulo — palco da abertura da Copa do Mundo naquele mesmo ano.",
    image: images.arenaNoite,
  },
  {
    year: "2017",
    title: "Heptacampeão brasileiro",
    text: "Depois do título de 2015, o Corinthians volta a ser campeão brasileiro em 2017 e chega a sete conquistas nacionais.",
    image: images.arenaInterna,
  },
];

export const founders = [
  "Joaquim Ambrósio",
  "Antônio Pereira",
  "Rafael Perrone",
  "Anselmo Corrêa",
  "Carlos Silva",
];
