import { chain } from "./graph.js";

const drawableGraph = await chain.getGraphAsync();


export async function run(): Promise<void> {
 await drawableGraph.drawMermaidPng();
console.log("=== Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");
}

const state = await chain.invoke({topic: "cats"});
console.log("initial Joke");
console.log(state.joke);
console.log("\n--- --- ---\n");

if (state.improved_joke) {
    console.log("Improved joke:");
    console.log(state.improved_joke);
    console.log("\n--- --- ---\n");

    console.log("Final joke:");
    console.log(state.final_joke);
    } else {
        console.log("Final joke:");
        console.log(state.joke);
    }
