import { z } from 'zod'

export const LeadAISchema = z.object({
  score: z.number().int().min(1).max(10),
  urgency: z.enum(['low', 'medium', 'high', 'critical']),
  category: z.string(),
  suggestedAction: z.string(),
  reasoning: z.string(),
})

export const CustomerAISchema = z.object({
  issueSummary: z.string(),
  category: z.string(),
  sentiment: z.enum(['positive', 'neutral', 'negative', 'critical']),
  severity: z.number().int().min(1).max(5),
  suggestedResolution: z.string(),
  reasoning: z.string(),
})

export const ServiceAISchema = z.object({
  theme: z.string(),
  sentiment: z.enum(['positive', 'neutral', 'negative', 'critical']),
  impact: z.enum(['helps-retention', 'hurts-retention', 'neutral']),
  clusterLabel: z.string(),
})

export const OperationsAISchema = z.object({
  title: z.string(),
  description: z.string(),
  suggestedOwner: z.string(),
  daysUntilDeadline: z.number().int().min(1).max(14),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
})

export type LeadAIOutput = z.infer<typeof LeadAISchema>
export type CustomerAIOutput = z.infer<typeof CustomerAISchema>
export type ServiceAIOutput = z.infer<typeof ServiceAISchema>
export type OperationsAIOutput = z.infer<typeof OperationsAISchema>
