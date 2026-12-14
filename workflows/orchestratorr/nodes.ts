import { Send } from "@langchain/langgraph";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { llm } from "../../src/config/llm.js";
import { SectionSchema,
  SectionsSchema,
  type StateType,
  type WorkerState,
} from "./state.js";

// Augment the LLM with schema for structured output
const router = llm.withStructuredOutput(SectionsSchema);

async function orchestrator(state: StateType)
    : Promise<Partial<StateType>> {
        // Orchestrator that generates a plan for the report
         const report_sections = await router.invoke([
      new SystemMessage(
        "Generate a plan for the report."
      ),
      new HumanMessage(`Here is the report topic: ${state.topic}`),
    ]);

    return { sections: report_sections.sections };
}

async function llm_call(state: WorkerState)
    : Promise<Partial<StateType>> {
      // Worker writes a section of the report

      const section = await llm.invoke([
        new SystemMessage(
          "Write a report section following the provided name and description. Include no preamble for each section. Use markdown formatting."
        ),
        new HumanMessage(
          `Here is the section name: ${state.section.name} and description: ${state.section.description}`
        ),
      ]);

      // Write the updated section to completed sections
    return {completed_sections : [String(section.content)]};
}

function synthesizer(state: StateType)
      : Partial<StateType> {
   //  """Synthesize full report from sections"""

      // List of completed sections
      const completed_sections = state.completed_sections;

      // Format completed section to str to use as context for final sections
      const completed_report_sections = completed_sections.join("\n\n---\n\n")

      return {final_report: completed_report_sections};
}

// Conditional edge function to create llm_call workers that each write a section of the report
function assignWorkers(state: StateType)
: Send[] {
    //Assign a worker to each section in the plan

    // Kick off section writing in parallel via Send() API
    return state.sections.map((section) => new Send("llm_call", { section }));
}

export { orchestrator, llm_call, synthesizer, assignWorkers };
