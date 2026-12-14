import { LLMworkflow } from "./graph.js";

const drawableGraph = await LLMworkflow.getGraphAsync();


export async function run(): Promise<void> {
 await drawableGraph.drawMermaidPng();
  console.log("===  Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");


  const state = await LLMworkflow.invoke({ topic: "Create a report on LLM scaling laws" });

  console.log("=== Final Report ===\n");
  console.log(state.final_report);
}