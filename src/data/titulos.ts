export type Title = {
  id: string;
  name: string;
  years: number[];
  description: string;
  icon: "globe" | "trophy" | "star" | "shield" | "medal" | "award";
};

// Lista conferida até a temporada de 2025.
export const titles: Title[] = [
  {
    id: "mundial",
    name: "Mundial de Clubes FIFA",
    years: [2000, 2012],
    description:
      "Campeão da primeira edição organizada pela FIFA, no Maracanã, e bicampeão no Japão ao vencer o Chelsea por 1 a 0.",
    icon: "globe",
  },
  {
    id: "libertadores",
    name: "Copa Libertadores",
    years: [2012],
    description:
      "Conquista invicta, decidida contra o Boca Juniors no Pacaembu, com dois gols de Emerson Sheik na final.",
    icon: "trophy",
  },
  {
    id: "brasileiro",
    name: "Campeonato Brasileiro",
    years: [1990, 1998, 1999, 2005, 2011, 2015, 2017],
    description: "Sete títulos nacionais, do primeiro com Neto em 1990 ao hepta de 2017.",
    icon: "star",
  },
  {
    id: "copa-do-brasil",
    name: "Copa do Brasil",
    years: [1995, 2002, 2009, 2025],
    description:
      "Títulos no mata-mata nacional, incluindo a campanha de 2009 com Ronaldo e a conquista de 2025.",
    icon: "shield",
  },
  {
    id: "paulista",
    name: "Campeonato Paulista",
    years: [
      1914, 1916, 1922, 1923, 1924, 1928, 1929, 1930, 1937, 1938, 1939, 1941, 1951, 1952, 1954,
      1977, 1979, 1982, 1983, 1988, 1995, 1997, 1999, 2001, 2003, 2009, 2013, 2017, 2018, 2019,
      2025,
    ],
    description: "O maior campeão estadual de São Paulo, com conquistas desde 1914.",
    icon: "medal",
  },
  {
    id: "recopa",
    name: "Recopa Sul-Americana",
    years: [2013],
    description: "Título continental conquistado em 2013, em decisão contra o São Paulo.",
    icon: "award",
  },
];
