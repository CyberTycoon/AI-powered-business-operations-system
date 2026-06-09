export function revenuePrompt(lead: {
  companyName: string
  contactName: string
  serviceInterest?: string | null
  message: string
}): string {
  return `You are an expert sales analyst for Apex Digital, a digital agency offering marketing, web development, and content services.

Analyze this incoming lead inquiry and provide a structured assessment.

Company: ${lead.companyName}
Contact: ${lead.contactName}
Service Interest: ${lead.serviceInterest ?? 'Not specified'}
Message: ${lead.message}

Evaluate and return:
- score: integer 1-10 (10 = highest priority, e.g. clear budget, urgent need, good fit)
- urgency: "low" | "medium" | "high" | "critical"
- category: the service category this maps to (e.g. "Web Development", "SEO & Content", "Social Media", "Brand Strategy", "Email Marketing")
- suggestedAction: a specific, actionable next step (e.g. "Schedule discovery call — mention case study for e-commerce brands")
- reasoning: 1-2 sentence explanation of the score and urgency rating`
}

export function customerPrompt(issue: {
  clientName: string
  rawMessage: string
}): string {
  return `You are a client success analyst at Apex Digital, a digital agency.

Analyze this client issue or complaint and provide a structured triage assessment.

Client: ${issue.clientName}
Message: ${issue.rawMessage}

Return:
- issueSummary: a concise 1-sentence summary of the core problem
- category: issue type (e.g. "Delivery Delay", "Quality Concern", "Communication Gap", "Billing Dispute", "Scope Creep", "Technical Error")
- sentiment: "positive" | "neutral" | "negative" | "critical"
- severity: integer 1-5 (5 = relationship at risk, requires immediate escalation)
- suggestedResolution: a specific, practical resolution action
- reasoning: 1-2 sentences explaining your severity and sentiment assessment`
}

export function servicePrompt(feedback: {
  source?: string | null
  feedbackText: string
}): string {
  return `You are a service quality analyst at Apex Digital.

Analyze this piece of client feedback about the agency's services.

Source: ${feedback.source ?? 'Unknown'}
Feedback: ${feedback.feedbackText}

Return:
- theme: the core theme (e.g. "Reporting Quality", "Response Time", "Creative Output", "Project Management", "Pricing Value", "Technical Delivery")
- sentiment: "positive" | "neutral" | "negative" | "critical"
- impact: "helps-retention" | "hurts-retention" | "neutral"
- clusterLabel: a short 2-4 word cluster label for grouping similar feedback (e.g. "Reporting Delays", "Great Creative Work", "Poor Communication")`
}

export function operationsPrompt(context: {
  triggerModule: string
  triggerDescription: string
  entityDetails: string
}): string {
  return `You are an operations manager at Apex Digital.

Based on the following event in the agency's operations system, generate an appropriate follow-up task.

Trigger Module: ${context.triggerModule}
Event: ${context.triggerDescription}
Details: ${context.entityDetails}

Return:
- title: a clear, actionable task title (start with a verb)
- description: 1-2 sentence task description with enough context to act on
- suggestedOwner: a role title (e.g. "Account Manager", "Project Lead", "Sales Director", "Developer", "Creative Director")
- daysUntilDeadline: integer 1-14 (how many days from now to set the deadline)
- priority: "low" | "medium" | "high" | "critical"`
}

export function executivePrompt(weekData: {
  periodStart: string
  periodEnd: string
  leads: { count: number; avgScore: number; highPriority: number; categories: string[] }
  issues: { count: number; critical: number; resolved: number; topCategories: string[] }
  feedback: { count: number; negativeCount: number; topThemes: string[] }
  tasks: { total: number; completed: number; critical: number }
}): string {
  return `You are the Chief Operations Officer of Apex Digital, a digital agency.

Generate a comprehensive weekly executive intelligence brief for the period ${weekData.periodStart} to ${weekData.periodEnd}.

REVENUE INTELLIGENCE:
- Total leads: ${weekData.leads.count}
- Average lead score: ${weekData.leads.avgScore}/10
- High priority leads (score 7+): ${weekData.leads.highPriority}
- Lead categories: ${weekData.leads.categories.join(', ')}

CUSTOMER INTELLIGENCE:
- Total issues: ${weekData.issues.count}
- Critical issues: ${weekData.issues.critical}
- Resolved: ${weekData.issues.resolved}
- Top categories: ${weekData.issues.topCategories.join(', ')}

SERVICE INTELLIGENCE:
- Total feedback: ${weekData.feedback.count}
- Negative/critical feedback: ${weekData.feedback.negativeCount}
- Top themes: ${weekData.feedback.topThemes.join(', ')}

OPERATIONS:
- Total tasks: ${weekData.tasks.total}
- Completed: ${weekData.tasks.completed}
- Critical open: ${weekData.tasks.critical}

Write a structured executive brief with these exact sections:
1. WEEK SUMMARY (2-3 sentences, the most important thing leadership needs to know)
2. REVENUE OUTLOOK (pipeline health, key opportunities, recommended actions)
3. CLIENT HEALTH (satisfaction status, risks, what needs attention)
4. SERVICE QUALITY (what feedback reveals about agency performance)
5. OPERATIONS STATUS (team capacity and task health)
6. TOP RISKS (3 bullet points, most critical risks to address)
7. OPPORTUNITIES (3 bullet points, best opportunities to act on)
8. RECOMMENDED PRIORITY (single most important thing to focus on this week)

Be direct, specific, and actionable. Write for a time-pressed executive.`
}
