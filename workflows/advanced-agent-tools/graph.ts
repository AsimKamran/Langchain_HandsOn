import { StateGraph, START, END, MemorySaver } from "@langchain/langgraph";
import { AIMessage } from "@langchain/core/messages";
import { AgentState, type AgentStateType } from "./state.js";
import { llm_call, toolNode, approvalNode } from "./nodes.js";

function shouldContinue(state: AgentStateType): "approval_node" | typeof END {
  const lastMessage = state.messages.at(-1);

  if (
    state.toolCounter < 3 &&
    lastMessage &&
    AIMessage.isInstance(lastMessage) &&
    lastMessage.tool_calls?.length
  ) {
    return "approval_node";
  }

  return END;
}

const agentToolFlow = new StateGraph(AgentState)
  .addNode("llm_call", llm_call)
  .addNode("approval_node", approvalNode, {
    ends: ["tool_node", "llm_call"],
  })
  .addNode("tool_node", toolNode)

  .addEdge(START, "llm_call")
  .addConditionalEdges("llm_call", shouldContinue, ["approval_node", END])
  .addEdge("tool_node", "llm_call");

const memory = new MemorySaver();
export const Agentflow = agentToolFlow.compile({ checkpointer: memory });
