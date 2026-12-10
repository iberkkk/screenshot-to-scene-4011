export const site = {
  name: "Portal do Timão",
  tagline: "AQUI É CORINTHIANS! O TIME DO POVO.",
  description:
    "Portal de torcedor dedicado ao Sport Club Corinthians Paulista: história, títulos, elenco, jogos, Neo Química Arena e a Fiel Torcida.",
  unofficial: true,
} as const;

export const navLinks = [
  { to: "/historia", label: "História" },
  { to: "/elenco", label: "Elenco" },
  { to: "/titulos", label: "Títulos" },
  { to: "/noticias", label: "Notícias" },
  { to: "/jogos", label: "Jogos" },
  { to: "/arena", label: "Arena" },
  { to: "/torcida", label: "Fiel Torcida" },
  { to: "/galeria", label: "Galeria" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/corinthians/" },
  { label: "X", href: "https://x.com/Corinthians" },
  { label: "YouTube", href: "https://www.youtube.com/@Corinthians" },
  { label: "Facebook", href: "https://www.facebook.com/corinthians" },
] as const;
