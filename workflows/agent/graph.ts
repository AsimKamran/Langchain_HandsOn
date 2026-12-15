import { StateGraph, START, END } from "@langchain/langgraph";
import { AIMessage } from "@langchain/core/messages";
import { AgentState, type AgentStateType } from "./state.js";
import { llm_call, toolNode } from "./nodes.js";

// Conditional edge function to route to the tool node or end based upon whether the LLM made a tool call
function shouldContinue(state: AgentStateType): "tool_node" | typeof END {
    

    const messages = state.messages;
    const lastMessage = messages[messages.length - 1];

    // If the LLM makes a tool call, then perform an action
    if (
    lastMessage &&
    AIMessage.isInstance(lastMessage) &&
    lastMessage.tool_calls?.length
  ) {
    return "tool_node";
  }

  return END;
}


const agentToolFlow = new StateGraph(AgentState)
    .addNode("llm_call", llm_call)
    .addNode("tool_node", toolNode)

    .addEdge(START, "llm_call")
    .addConditionalEdges("llm_call", shouldContinue, [
      "tool_node", END
    ])
    .addEdge("tool_node", "llm_call")

  

export const Agentflow = agentToolFlow.compile();