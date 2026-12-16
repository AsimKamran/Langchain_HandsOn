import "dotenv/config";
import { run as runChaining } from "../workflows/prompt-chaining/compile.js";
import { run as runParallel } from "../workflows/parallelization/compile.js";
import { run as runRouting } from "../workflows/routing/compile.js";
import { run as runEvaluator } from "../workflows/evaluator-optimizer/compile.js";
import { run as runOrchestrator } from "../workflows/orchestratorr/compile.js";
import { run as runAgent } from "../workflows/agent/compile.js";
import { run as runAgentAdvanced } from "../workflows/advanced-agent-tools/compile.js";


const workflows: Record<string, () => Promise<void>> = {
  chaining: runChaining,
  parallel: runParallel,
  routing: runRouting,
  orchestrator: runOrchestrator,
  evaluator: runEvaluator,
  agent: runAgent,
  agentAdvanced: runAgentAdvanced,
};

async function main(): Promise<void> {
  const selected = process.argv[2] ?? "chaining";
  const runner = workflows[selected];

  if (!runner) {
    console.error(
      `Unknown workflow "${selected}". Available:`,
      Object.keys(workflows)
    );
    process.exit(1);
  }

  await runner();
}

main();
