import { z } from "zod";

const searchSchema = z.object({
  search_query: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: "Query that is optimized web search." }),

  justification: z
    .string()
    .nullable()
    .default(null)
    .meta({ description: "Why this query is relevant to the user's request." }),
});

export default searchSchema;
