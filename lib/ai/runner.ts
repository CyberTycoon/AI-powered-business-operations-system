<<<<<<< HEAD
import { generateObject, type LanguageModel } from 'ai'
import { z } from 'zod'
import { getModel, type ModelRole } from './provider'

export interface AnalysisModule<TInput, TOutput> {
  type: string
  label: string
  role: ModelRole
  system: string
  schema: z.ZodType<TOutput>
=======
import { generateText, Output, type LanguageModel } from "ai"
import { z } from "zod"
import { getModel, type ModelRole } from "./provider"

/**
 * A self-contained analysis module. Every intelligence module in the system
 * (lead scoring, issue triage, feedback clustering, ...) implements this same
 * contract, which makes them uniform and pluggable: the runner below can drive
 * any of them without knowing the specifics.
 */
export interface AnalysisModule<TInput, TOutput> {
  /** Stable id, e.g. "revenue" | "service" | "feedback". */
  type: string
  /** Human label for UI. */
  label: string
  /** Which model tier to use. */
  role: ModelRole
  /** System instruction that frames the model's job. */
  system: string
  /** Output schema the model must satisfy (Zod). */
  schema: z.ZodType<TOutput>
  /** Turn a raw input record into the user prompt. */
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
  buildPrompt: (input: TInput) => string
}

/**
<<<<<<< HEAD
 * Runs a module's analysis against a single input.
 * Uses generateObject for reliable structured output — no JSON parsing needed.
=======
 * Run a module's analysis against a single input and return validated,
 * structured output. This is the only place generateText is called for
 * per-record modules, so behavior is consistent everywhere.
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
 */
export async function runModule<TInput, TOutput>(
  module: AnalysisModule<TInput, TOutput>,
  input: TInput,
): Promise<TOutput> {
  const model: LanguageModel = getModel(module.role)

<<<<<<< HEAD
  const { object } = await generateObject({
    model,
    system: module.system,
    prompt: module.buildPrompt(input),
    schema: module.schema,
  })

  return object
=======
  const { experimental_output } = await generateText({
    model,
    system: module.system,
    prompt: module.buildPrompt(input),
    experimental_output: Output.object({ schema: module.schema }),
  })

  return experimental_output as TOutput
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
}
