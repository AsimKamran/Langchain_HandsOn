import { chain } from "./graph.js";

const drawableGraph = await chain.getGraphAsync();


export async function run(): Promise<void> {
 await drawableGraph.drawMermaidPng();
console.log("=== Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");


const state = await chain.invoke({ topic: "cats" });
  console.log(state.combined_output);

}