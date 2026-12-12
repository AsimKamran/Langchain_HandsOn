import { Annotation } from "@langchain/langgraph";

export const JokeState = Annotation.Root({
  topic: Annotation<string>(),
  joke: Annotation<string>(),
  improved_joke: Annotation<string>(),
  final_joke: Annotation<string>(),
});

export type JokeStateType = typeof JokeState.State;