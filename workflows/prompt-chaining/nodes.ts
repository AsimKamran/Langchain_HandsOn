import { llm } from "../../src/config/llm.js";
import type { JokeStateType } from "./state.js";


async function generateJoke(state: JokeStateType)
    : Promise<Partial<JokeStateType>> {

    const msg = await llm.invoke(`Write a short joke about ${state.topic}`)
    return { joke: String(msg.content) }

}

function checkPunchline(state: JokeStateType)
        : "Pass" | "Fail" {

    // Simple check - does the joke contain "?" or "!"
    if (state["joke"].includes("?") || state["joke"].includes("!")) {
        return "Pass";
    }
    return "Fail"
}

async function improveJoke(state: JokeStateType)
    : Promise<Partial<JokeStateType>> {

    //"""Second LLM call to improve the joke"""

    const msg = await llm.invoke(`Make this joke funnier by adding wordplay: ${state.joke}`)
    return {improved_joke: String(msg.content)}
}

async function polishJoke(state: JokeStateType)
    : Promise<Partial<JokeStateType>> {

    //"""Third LLM call for final polish"""
    const msg = await llm.invoke(`Add a surprising twist to this joke: ${state.improved_joke}`)
    return {final_joke: String(msg.content)}
}

export { generateJoke, checkPunchline, improveJoke, polishJoke };


