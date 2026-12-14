import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { llm } from "../../src/config/llm.js";
import { FeedbackSchema , type  StateType } from "./state.js";

// Augment the LLM with schema for structured output
const router = llm.withStructuredOutput(FeedbackSchema);

async function llm_callGenerator(state: StateType)
    : Promise<Partial<StateType>> {
    
    //LLM generates a joke    
    const prompt = state.feedback
    ? `Write a joke about ${state.topic} but take into account the feedback: ${state.feedback}`
    : `Write a joke about ${state.topic}`;

  const msg = await llm.invoke(prompt);
  return { joke: String(msg.content) };

}

async function llm_callEvaluator(state: StateType)
    : Promise<Partial<StateType>> {
    
    //Evaluator node: grades the joke and provides improvement feedback
    const msg = await router.invoke(`Grade the joke ${state.joke}`);
    return { funny_or_not: msg.grade,
       feedback: String(msg.feedback) }

}

function routeJoke(state: StateType)
    : "Accepted" | "Rejected + Feedback" {

    //# Conditional edge function to route back to joke generator or end based upon feedback from the evaluator
    const feedback = state.funny_or_not === "funny" 
    ? "Accepted" : "Rejected + Feedback";
    return feedback;

}

export { llm_callGenerator, llm_callEvaluator, routeJoke };
