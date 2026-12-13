import { Annotation } from "@langchain/langgraph";
import { z } from "zod";

// Schema for structured output to use as routing logic
export const RouteSchema = z.object({
  step: z
    .enum(["poem", "story", "joke"])
    .describe("The next step in the routing process"),
});

export const WorkflowState = Annotation.Root({
  input: Annotation<string>(),
  decision: Annotation<string>(),
  output: Annotation<string>()
});

export type StateType = typeof WorkflowState.State;