import { StateGraph, START, END } from "@langchain/langgraph";
import { JokeState } from "./state.js";
import {
  generateJoke,
  checkPunchline,
  improveJoke,
  polishJoke,
} from "./nodes.js";

const workflow = new StateGraph(JokeState)
    .addNode("generate_joke", generateJoke)
    .addNode("improve_joke", improveJoke)
    .addNode("polish_joke", polishJoke)
    .addEdge(START, "generate_joke")
    .addConditionalEdges("generate_joke", checkPunchline, {
      Pass: "improve_joke",
      Fail: "generate_joke"
    })
    .addEdge("improve_joke", "polish_joke")
    .addEdge("polish_joke", END)

 export const chain = workflow.compile();