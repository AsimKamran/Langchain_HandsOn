import { StateGraph, START, END } from "@langchain/langgraph";
import { JokeState } from "./state.js";
import {
  call_LLM1,
  call_LLM2,
  call_LLM3,
  aggregator
} from "./nodes.js";

const workflow = new StateGraph(JokeState)
    .addNode("call_llm_1", call_LLM1)
    .addNode("call_llm_2", call_LLM2)
    .addNode("call_llm_3", call_LLM3)
    .addNode("aggregator", aggregator)

    .addEdge(START, "call_llm_1")
    .addEdge(START, "call_llm_2")
    .addEdge(START, "call_llm_3")
    .addEdge("call_llm_1", "aggregator")
    .addEdge("call_llm_2", "aggregator")
    .addEdge("call_llm_3", "aggregator")
    .addEdge("aggregator", END)

 export const chain = workflow.compile();