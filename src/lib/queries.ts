import { queryOptions } from "@tanstack/react-query";
import { getSiteContent } from "./content.functions";
import { listFanMessages } from "./fan-messages.functions";

export const siteContentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: () => getSiteContent(),
  staleTime: 30_000,
});

export const fanMessagesQuery = queryOptions({
  queryKey: ["fan-messages"],
  queryFn: () => listFanMessages(),
});
