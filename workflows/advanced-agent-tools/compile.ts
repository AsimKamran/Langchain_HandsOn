import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { Command } from "@langchain/langgraph";
import { HumanMessage } from "@langchain/core/messages";
import { Agentflow } from "./graph.js";

const config = { configurable: { thread_id: "session-1" } };

async function runWithApproval(
  initialInput: { messages: HumanMessage[] },
  rl: readline.Interface
) {
  let result: any = await Agentflow.invoke(initialInput, config);

  // Keep looping if the graph pauses on an interrupt (e.g., multi-step tool calls)
  while (result.__interrupt__ && result.__interrupt__.length > 0) {
    const interruptPayload = result.__interrupt__[0].value;
    console.log("\n[Approval Required]");
    console.log("Question:", interruptPayload.question);
    console.log("Pending Tools:", JSON.stringify(interruptPayload.toolCalls, null, 2));

    const answer = await rl.question("Approve? (y/n): ");
    const approved = answer.trim().toLowerCase() === "y";

    result = await Agentflow.invoke(
      new Command({ resume: { approved } }),
      config
    );
  }

  return result;
}

export async function run(): Promise<void> {
  const drawableGraph = await Agentflow.getGraphAsync();
  console.log("=== Mermaid Graph Diagram ===");
  console.log(drawableGraph.drawMermaid());
  console.log("=============================\n");

  const rl = readline.createInterface({ input, output });

  try {
    console.log("--- Turn 1 ---");
    const res1 = await runWithApproval(
      { messages: [new HumanMessage("Add 10 and 5.")] },
      rl
    );
    console.log("AI:", res1.messages.at(-1)?.content);
    console.log("Tool Counter:", res1.toolCounter);
    console.log("Last Tool:", res1.lastToolUsed);

    console.log("\n--- Turn 2 ---");
    const res2 = await runWithApproval(
      { messages: [new HumanMessage("Multiply that result by 4.")] },
      rl
    );
    console.log("AI:", res2.messages.at(-1)?.content);
    console.log("Tool Counter:", res2.toolCounter);
    console.log("Last Tool:", res2.lastToolUsed);

    const snapshot = await Agentflow.getState(config);
    console.log(
      "\nTotal messages stored in thread:",
      snapshot.values.messages.length
    );
  } finally {
    rl.close();
  }
}
