import { Annotation } from "@langchain/langgraph";
import { z } from "zod";

// Schema for structured output to use in evaluation
export const FeedbackSchema = z.object({
  grade: z
    .enum(["funny", "not funny"])
    .describe("Decide if the joke is funny or not."),
  feedback: z
    .string()
    .describe("Provide feedback on the joke."),
});

export const WorkflowState = Annotation.Root({
  joke: Annotation<string>(),
  topic: Annotation<string>(),
  feedback: Annotation<string>(),
  funny_or_not: Annotation<string>()
});

export type StateType = typeof WorkflowState.State;