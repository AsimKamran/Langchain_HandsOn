import { Annotation } from "@langchain/langgraph";

export const JokeState = Annotation.Root({
  topic: Annotation<string>(),
  joke: Annotation<string>(),
  story: Annotation<string>(),
  poem: Annotation<string>(),
  combined_output: Annotation<string>()
});

export type StateType = typeof JokeState.State;