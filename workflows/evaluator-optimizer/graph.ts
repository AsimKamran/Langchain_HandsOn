import { StateGraph, START, END } from "@langchain/langgraph";
import { WorkflowState } from "./state.js";
import {
  llm_callGenerator,
  llm_callEvaluator,
  routeJoke,
} from "./nodes.js";

const workflow = new StateGraph(WorkflowState)
    .addNode("llm_call_generator", llm_callGenerator)
    .addNode("llm_call_evaluator", llm_callEvaluator)

    .addEdge(START, "llm_call_generator")
    .addEdge("llm_call_generator", "llm_call_evaluator")
    .addConditionalEdges("llm_call_evaluator",
    routeJoke,
    {  //# Name returned by route_decision : Name of next node to visit
        Accepted: END,
        "Rejected + Feedback": "llm_call_generator",
    });

    
 export const LLMworkflow = workflow.compile();