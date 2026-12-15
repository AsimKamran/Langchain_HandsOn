import { Agentflow } from "../agent/graph.js";
import { HumanMessage } from "@langchain/core/messages";

const drawableGraph = await Agentflow.getGraphAsync();


export async function run(): Promise<void> {
//  await drawableGraph.drawMermaidPng();
console.log("=== Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");


// Invoke the agent
  const result = await Agentflow.invoke({
    messages: [new HumanMessage("Add 3 and 4.")],
  });

  // Print messages
  for (const m of result.messages) {
    console.log(`[${m.getType()}]:`, m.content);
    if ("tool_calls" in m && Array.isArray(m.tool_calls) && m.tool_calls.length > 0) {
      console.log("  Tool Calls:", JSON.stringify(m.tool_calls));
    }
  }
}