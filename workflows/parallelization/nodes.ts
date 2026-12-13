import { llm } from "../../src/config/llm.js";
import type { StateType } from "./state.js";

async function call_LLM1(state: StateType)
    : Promise<Partial<StateType>> {
    
    //First LLM call to generate initial joke
    const msg = await llm.invoke(`Write a  joke about ${state.topic}`)
    return { joke: String(msg.content) }

}

async function call_LLM2(state: StateType)
    : Promise<Partial<StateType>> {
    
    //Second LLM call to generate story
    const msg = await llm.invoke(`Write a  story about ${state.topic}`)
    return { story: String(msg.content) }

}

async function call_LLM3(state: StateType)
    : Promise<Partial<StateType>> {

    //Third LLM call to generate poem
    const msg = await llm.invoke(`Write a  poem about ${state.topic}`)
    return { poem: String(msg.content) }

}

function aggregator(state: StateType)
    : Partial<StateType> {
        const combined =
            `Here's a story, joke, and poem about ${state.topic}!\n\n` +
            `STORY:\n${state.story}\n\n` +
            `JOKE:\n${state.joke}\n\n` +
            `POEM:\n${state.poem}`;

        return { combined_output: combined };
}

export { call_LLM1, call_LLM2, call_LLM3, aggregator };
