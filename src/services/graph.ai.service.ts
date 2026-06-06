import { Annotation, StateGraph, START, END } from "@langchain/langgraph";
import { HumanMessage } from "@langchain/core/messages";

import { cohereModel, mistralModel, geminiModel } from "./models.service.js";
import {createAgent, providerStrategy} from "langchain"
import { z } from "zod";

// --------------------------------------------------
// 1. Define the graph state
// --------------------------------------------------
// Every node can read and update these fields.
const State = Annotation.Root({
    messages: Annotation<any[]>({
        reducer: (current, next) => current.concat(next),
        default: () => [],
    }),

    solution_1: Annotation<string>({
        reducer: (_, next) => next,
        default: () => "",
    }),

    solution_2: Annotation<string>({
        reducer: (_, next) => next,
        default: () => "",
    }),

    judge_recommendation: Annotation<{
        solution_1_score: number;
        solution_2_score: number;
    }>({
        reducer: (_, next) => next,
        default: () => ({
            solution_1_score: 0,
            solution_2_score: 0,
        }),
    }),
});

// --------------------------------------------------
// 2. Node that generates two solutions in parallel
// --------------------------------------------------
// Assumes you already have:
// const mistralModel = ...
// const cohereModel = ...
const solutionNode = async (state: typeof State.State) => {
    const userPrompt = String(state.messages[0].content);

    const [mistralSolution, cohereSolution] = await Promise.all([
        mistralModel.invoke(state.messages[0].text),
        cohereModel.invoke(state.messages[0].text),
    ]);

    return {
        solution_1: String(mistralSolution.content),
        solution_2: String(cohereSolution.content),
    };
};

// --------------------------------------------------
// 2. Judge node that evaluates the two solutions
// --------------------------------------------------
const judgeNode = async (state: typeof State.State) => {

    console.log("Invoking judge with state", state)

    const {solution_1, solution_2} = state;

    const judge = createAgent({
        model: geminiModel,
        tools: [],
        responseFormat: providerStrategy(z.object({
            solution_1_score: z.number().min(0).max(100),
            solution_2_score: z.number().min(0).max(100),
        }))
    })

    const judgeResponse = await judge.invoke({
        messages: [
            new HumanMessage(
                `You are a judge tasked with evaluating the quality of two solutions to a problem. The problem is as follows: ${state.messages[0].text}.The first solution is: ${solution_1}. The second solution is: ${solution_2}. Please evaluate the quality of each solution on a scale from 0 to 100, where 0 is the worst and 100 is the best. Provide a score for each solution in the following JSON format: {"solution_1_score": <score_for_solution_1>, "solution_2_score": <score_for_solution_2>}`
            )
        ]
    })

    const result = judgeResponse.structuredResponse

    return {
        judge_recommendation: result
    };
}

// --------------------------------------------------
// 3. Build the graph
// --------------------------------------------------
// START -> solution -> END
const graph = new StateGraph(State)
    .addNode("solution", solutionNode)
    .addNode("judge", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge", END)
    .compile();

// --------------------------------------------------
// 4. Export function to run graph
// --------------------------------------------------
export default async function (userMessage: string) {
    const result = await graph.invoke({
        messages: [new HumanMessage(userMessage)],
    });

    console.log(result);

    return {
        solution_1: result.solution_1,
        solution_2: result.solution_2,
        judge_recommendation: result.judge_recommendation,
    };
}