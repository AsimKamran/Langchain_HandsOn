import { StateGraph, START, END } from "@langchain/langgraph";
import { WorkflowState } from "./state.js";
import {
  orchestrator,
  llm_call,
  synthesizer,
  assignWorkers
} from "./nodes.js";

const workflow = new StateGraph(WorkflowState)
    .addNode("orchestrator", orchestrator)
    .addNode("llm_call", llm_call)
    .addNode("synthesizer", synthesizer)

    .addEdge(START, "orchestrator")
    .addConditionalEdges("orchestrator",
    assignWorkers,["llm_call"])

    .addEdge("llm_call", "synthesizer")
    .addEdge("synthesizer", END)

 export const LLMworkflow = workflow.compile();