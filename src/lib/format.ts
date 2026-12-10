const TZ = "America/Sao_Paulo";

const dayFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: TZ,
});
const shortFmt = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  timeZone: TZ,
});
const timeFmt = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TZ,
});

export const formatDate = (iso: string) => dayFmt.format(new Date(iso));
export const formatShortDate = (iso: string) => shortFmt.format(new Date(iso)).replace(/\./g, "");
export const formatTime = (iso: string) => timeFmt.format(new Date(iso));
