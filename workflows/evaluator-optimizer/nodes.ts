import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { llm } from "../../src/config/llm.js";
import { FeedbackSchema , type  StateType } from "./state.js";

// Augment the LLM with schema for structured output
const router = llm.withStructuredOutput(FeedbackSchema);

async function llm_callGenerator(state: StateType)
    : Promise<Partial<StateType>> {
    
    //LLM generates a joke
    
    const msg = await router.invoke(`Write a joke about ${state.topic} but take into account the feedback: ${state.feedback}`);
    return { output: String(msg.content) }

}

async function llm_callEvaluator(state: StateType)
    : Promise<Partial<StateType>> {
    
    //LLM evaluates the joke
    const msg = await router.invoke(`Grade the joke ${state.joke}`);
    return { funny_or_not: msg.grade,
       feedback: String(msg.feedback) }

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
