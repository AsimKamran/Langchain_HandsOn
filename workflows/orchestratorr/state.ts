import { Annotation } from "@langchain/langgraph";
import { z } from "zod";

// Schema for structured output to use in planning
export const SectionSchema = z.object({
  name: z.string().describe("Name for this section of the report."),
  description: z
    .string()
    .describe(
      "Brief overview of the main topics and concepts to be covered in this section."
    ),
});

export const SectionsSchema = z.object({
  sections: z.array(SectionSchema).describe("Sections of the report."),
});

export type Section = z.infer<typeof SectionSchema>;

export const WorkflowState = Annotation.Root({
  topic: Annotation<string>(),
  sections: Annotation<Section[]>(),
  completed_sections: Annotation<string[]>({
    reducer: (prev, next) => prev.concat(next),
    default: () => [],
  }),
  final_report: Annotation<string>()
});

export interface WorkerState {
  section: Section,
  completed_sections: string[]
};

export type StateType = typeof WorkflowState.State;