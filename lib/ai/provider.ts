<<<<<<< HEAD
import { google } from '@ai-sdk/google'
import type { LanguageModel } from 'ai'

export type ModelRole = 'fast' | 'smart'

/**
 * Single seam for all AI model resolution.
 * fast  → Gemini 2.5 Flash (per-record scoring, triage, clustering)
 * smart → Gemini 2.5 Pro   (executive brief synthesis)
 *
 * Requires: GOOGLE_GENERATIVE_AI_API_KEY in your .env.local
 */
export function getModel(role: ModelRole = 'fast'): LanguageModel {
  switch (role) {
    case 'smart':
      return google(process.env.AI_MODEL_SMART ?? 'gemini-2.5-pro')
    case 'fast':
    default:
      return google(process.env.AI_MODEL_FAST ?? 'gemini-2.5-flash')
  }
}
=======
import type { LanguageModel } from "ai"

/**
 * ============================================================================
 *  DECOUPLED AI PROVIDER LAYER
 * ============================================================================
 *
 *  The rest of the app NEVER imports a provider SDK directly. Every AI call
 *  goes through `getModel(role)`. To swap the model or the provider, you only
 *  touch THIS file (and your env vars). Nothing else in the codebase changes.
 *
 *  Two "roles" are exposed so you can use a cheap/fast model for high-volume
 *  classification and a stronger model for the executive synthesis:
 *
 *    - "fast"  -> per-record analysis (lead scoring, issue triage, clustering)
 *    - "smart" -> long-form reasoning (the weekly executive brief)
 *
 *  ---------------------------------------------------------------------------
 *  HOW TO SWAP PROVIDERS
 *  ---------------------------------------------------------------------------
 *  Set AI_PROVIDER in your environment (defaults to "gateway"):
 *
 *    AI_PROVIDER=gateway      # Vercel AI Gateway (default, zero-config)
 *    AI_PROVIDER=openai       # OpenAI directly
 *    AI_PROVIDER=google       # Google Generative AI directly
 *    AI_PROVIDER=openrouter   # OpenRouter (OpenAI-compatible)
 *
 *  And override the model ids per role (optional):
 *
 *    AI_MODEL_FAST=google/gemini-2.5-flash
 *    AI_MODEL_SMART=google/gemini-2.5-pro
 *
 *  For "openai", "google" and "openrouter" you must install the matching
 *  provider package and uncomment the relevant block below. The Gateway path
 *  needs no extra packages and supports OpenAI, Google, Anthropic and more
 *  via a simple "provider/model" string.
 * ============================================================================
 */

export type ModelRole = "fast" | "smart"

const PROVIDER = (process.env.AI_PROVIDER ?? "gateway").toLowerCase()

// Sensible defaults. Override with env vars without editing code.
const MODEL_IDS: Record<ModelRole, string> = {
  fast: process.env.AI_MODEL_FAST ?? defaultModel("fast"),
  smart: process.env.AI_MODEL_SMART ?? defaultModel("smart"),
}

function defaultModel(role: ModelRole): string {
  switch (PROVIDER) {
    case "openai":
      return role === "smart" ? "gpt-5" : "gpt-5-mini"
    case "google":
      return role === "smart" ? "gemini-2.5-pro" : "gemini-2.5-flash"
    case "openrouter":
      return role === "smart"
        ? "google/gemini-2.5-pro"
        : "google/gemini-2.5-flash"
    case "gateway":
    default:
      return role === "smart"
        ? "google/gemini-2.5-pro"
        : "google/gemini-2.5-flash"
  }
}

/**
 * Resolve a role to a concrete LanguageModel (or model string for the gateway).
 * This is the single seam every AI call flows through.
 */
export function getModel(role: ModelRole = "fast"): LanguageModel {
  const id = MODEL_IDS[role]

  switch (PROVIDER) {
    // --- Vercel AI Gateway (default) -----------------------------------------
    // The AI SDK uses the gateway automatically when given a "provider/model"
    // string. No provider package required.
    case "gateway":
      return id as unknown as LanguageModel

    // --- OpenAI direct -------------------------------------------------------
    // pnpm add @ai-sdk/openai  and set OPENAI_API_KEY
    case "openai": {
      // import { openai } from "@ai-sdk/openai"
      // return openai(id)
      return id as unknown as LanguageModel
    }

    // --- Google Generative AI direct -----------------------------------------
    // pnpm add @ai-sdk/google  and set GOOGLE_GENERATIVE_AI_API_KEY
    case "google": {
      // import { google } from "@ai-sdk/google"
      // return google(id)
      return id as unknown as LanguageModel
    }

    // --- OpenRouter (OpenAI-compatible) --------------------------------------
    // pnpm add @openrouter/ai-sdk-provider  and set OPENROUTER_API_KEY
    case "openrouter": {
      // import { createOpenRouter } from "@openrouter/ai-sdk-provider"
      // const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY })
      // return openrouter(id)
      return id as unknown as LanguageModel
    }

    default:
      return id as unknown as LanguageModel
  }
}

export function describeProvider() {
  return { provider: PROVIDER, models: MODEL_IDS }
}
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
