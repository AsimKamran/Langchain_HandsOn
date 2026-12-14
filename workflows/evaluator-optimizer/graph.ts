import { StateGraph, START, END } from "@langchain/langgraph";
import { WorkflowState } from "./state.js";
import {
  call_LLM1,
  call_LLM2,
  call_LLM3,
  llmCallRouter,
  routeDecision
} from "./nodes.js";

const workflow = new StateGraph(WorkflowState)
    .addNode("call_llm_1", call_LLM1)
    .addNode("call_llm_2", call_LLM2)
    .addNode("call_llm_3", call_LLM3)
    .addNode("llm_call_router", llmCallRouter)

    .addEdge(START, "llm_call_router")
    .addConditionalEdges("llm_call_router",
    routeDecision,
    {  //# Name returned by route_decision : Name of next node to visit
        call_llm_1: "call_llm_1",
        call_llm_2: "call_llm_2",
        call_llm_3: "call_llm_3",
    })

    .addEdge("call_llm_1", END)
    .addEdge("call_llm_2", END)
    .addEdge("call_llm_3", END)

 export const LLMworkflow = workflow.compile();