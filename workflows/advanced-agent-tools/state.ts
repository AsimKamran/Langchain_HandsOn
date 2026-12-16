import { Annotation, MessagesAnnotation } from "@langchain/langgraph";

export const AgentState = Annotation.Root({
    ...MessagesAnnotation.spec,

    toolCounter: Annotation<number>({
        reducer: (prev, next) => prev + next,
        default: () => 0,
    }),

    lastToolUsed: Annotation<string>({
        reducer: (_, next) => next,
        default: () => "none",
    })

});

export type AgentStateType = typeof AgentState.State;