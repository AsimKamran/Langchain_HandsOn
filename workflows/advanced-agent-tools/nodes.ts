import { tool, type StructuredToolInterface } from "@langchain/core/tools";
import {
  AIMessage,
  SystemMessage,
  ToolMessage,
} from "@langchain/core/messages";
import { z } from "zod";
import type { AgentStateType } from "./state.js";
import { llm } from "../../src/config/llm.js";
import { interrupt, Command } from "@langchain/langgraph";



const multiply= tool(
    async({a,b}) => { return (a * b); },
    
    {
        name: "multiply",
        description: "Multiplies two numbers",
        schema: z.object({
            a:z
            .number()
            .describe("First number to multiply"),
            b:z
            .number()
            .describe("Second number to multiply")
        }),
    }
);

const add = tool(
    async({a,b}) => { return (a + b); },
    {
        name: "add",
        description: "Adds two numbers",
        schema: z.object({
            a: z
            .number()
            .describe("First number to add"),
            b: z
            .number()
            .describe("Second number to add")
        })
    }
);

const divide = tool(
    async({a,b}) => { return (a / b); },
    {
        name: "divide",
        description: "Divides two numbers",
        schema: z.object({
            a: z
            .number()
            .describe("First number to divide"),
            b: z
            .number()
            .describe("Second number to divide")
        })
    }
);

// 2. Augment the LLM with tools
const tools: StructuredToolInterface[] = [add, multiply, divide];

const toolsByName: Record<string, StructuredToolInterface> = Object.fromEntries(
  tools.map((t) => [t.name, t])
);

const llmWithTools = llm.bindTools(tools);

async function llm_call(state: AgentStateType)
    : Promise<Partial<AgentStateType>> {
    const promptMessage = [
        new SystemMessage(
            "You are a helpful assistant tasked with performing arithmetic on a set of inputs."
        ),
        ...state.messages
    ];
    const llmResponse = await llmWithTools.invoke(promptMessage);
    return {messages: [llmResponse]};
}

async function toolNode(state: AgentStateType)
: Promise<Partial<AgentStateType>> {
  const lastMessage = state.messages.at(-1);
  const result: ToolMessage[] = [];

  if (lastMessage && AIMessage.isInstance(lastMessage) && lastMessage.tool_calls) {
    for (const toolCall of lastMessage.tool_calls) {
      const selectedTool = toolsByName[toolCall.name];
      if (!selectedTool) continue;

      const observation = await selectedTool.invoke(toolCall.args);

      result.push(
        new ToolMessage({
          content: String(observation),
          tool_call_id: toolCall.id ?? "",
        })
      );
    }
  }

  return {
    messages: result,
    // Fixed keys to match state.ts
    toolCounter: result.length,
    lastToolUsed:
      lastMessage && AIMessage.isInstance(lastMessage)
        ? (lastMessage.tool_calls?.at(-1)?.name ?? "none")
        : "none",
  };
};

function approvalNode(state: AgentStateType)
: Command {
  const lastMessage = state.messages.at(-1);

  if (
    !lastMessage ||
    !AIMessage.isInstance(lastMessage) ||
    !lastMessage.tool_calls ||
    lastMessage.tool_calls.length === 0
  ) {
    return new Command({ goto: "llm_call" });
  }

  // Pause graph execution and pass tool call details to the caller
  const humanResponse = interrupt({
    question: "Do you approve executing these tool calls?",
    toolCalls: lastMessage.tool_calls.map((tc) => ({
      name: tc.name,
      args: tc.args,
    })),
    });

  
  if (humanResponse?.approved) {
    return new Command({ goto: "tool_node" });
  }

  
  const rejectionMessages = lastMessage.tool_calls.map(
    (tc) =>
      new ToolMessage({
        content: "Tool execution was rejected by the user.",
        tool_call_id: tc.id ?? "",
      })
  );

  return new Command({
    goto: "llm_call",
    update: { messages: rejectionMessages },
  });
};

        

export { llm_call, toolNode, approvalNode, tools };
