import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { llm } from "../../src/config/llm.js";
import { RouteSchema , type  StateType } from "./state.js";

// Augment the LLM with schema for structured output
const router = llm.withStructuredOutput(RouteSchema);

async function call_LLM1(state: StateType)
    : Promise<Partial<StateType>> {
    
    //First LLM call to generate initial joke
    const msg = await llm.invoke(`Write a  joke about ${state.input}`)
    return { output: String(msg.content) }

}

async function call_LLM2(state: StateType)
    : Promise<Partial<StateType>> {
    
    //Second LLM call to generate story
    const msg = await llm.invoke(`Write a  story about ${state.input}`)
    return { output: String(msg.content) }

}

async function call_LLM3(state: StateType)
    : Promise<Partial<StateType>> {

    //Third LLM call to generate poem
    const msg = await llm.invoke(`Write a  poem about ${state.input}`)
    return { output: String(msg.content) }

}

async function llmCallRouter(state: StateType)
    : Promise<Partial<StateType>> {
        // Route the input to the appropriate node
         const decision = await router.invoke([
    new SystemMessage(
      "Route the input to story, joke, or poem based on the user's request."
    ),
    new HumanMessage(state.input),
  ]);

  return { decision: decision.step };
}


function routeDecision(
  state: StateType
): "call_llm_1" | "call_llm_2" | "call_llm_3" {
  if (state.decision === "story") {
    return "call_llm_1";
  } else if (state.decision === "joke") {
    return "call_llm_2";
  } else {
    return "call_llm_3";
  }
}

export { call_LLM1, call_LLM2, call_LLM3, llmCallRouter, routeDecision };
