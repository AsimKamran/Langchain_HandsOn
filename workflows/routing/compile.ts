import { LLMworkflow } from "./graph.js";

const drawableGraph = await LLMworkflow.getGraphAsync();


export async function run(): Promise<void> {
 await drawableGraph.drawMermaidPng();
console.log("=== Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");


const state = await LLMworkflow.invoke({ input: "Write me a joke about cats" });
  console.log("Decision:", state.decision);
  console.log("Output:\n", state.output);
}