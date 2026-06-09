import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  jsonb,
<<<<<<< HEAD
  boolean,
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
} from "drizzle-orm/pg-core"

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  serviceInterest: text("service_interest"),
  message: text("message").notNull(),
<<<<<<< HEAD
  source: text("source").default("Manual Entry"),
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
  aiScore: integer("ai_score"),
  aiUrgency: text("ai_urgency"),
  aiCategory: text("ai_category"),
  aiSuggestedAction: text("ai_suggested_action"),
  aiReasoning: text("ai_reasoning"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  processedAt: timestamp("processed_at", { withTimezone: true }),
})

export const clientIssues = pgTable("client_issues", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  issueSummary: text("issue_summary"),
  rawMessage: text("raw_message").notNull(),
<<<<<<< HEAD
  source: text("source").default("Manual Entry"),
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
  aiCategory: text("ai_category"),
  aiSentiment: text("ai_sentiment"),
  aiSeverity: integer("ai_severity"),
  aiSuggestedResolution: text("ai_suggested_resolution"),
  aiReasoning: text("ai_reasoning"),
  status: text("status").notNull().default("open"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  processedAt: timestamp("processed_at", { withTimezone: true }),
})

export const serviceFeedback = pgTable("service_feedback", {
  id: serial("id").primaryKey(),
<<<<<<< HEAD
  source: text("source").default("Manual Entry"),
=======
  source: text("source"),
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
  feedbackText: text("feedback_text").notNull(),
  aiTheme: text("ai_theme"),
  aiSentiment: text("ai_sentiment"),
  aiImpact: text("ai_impact"),
  aiClusterLabel: text("ai_cluster_label"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  processedAt: timestamp("processed_at", { withTimezone: true }),
})

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  suggestedOwner: text("suggested_owner"),
  deadline: timestamp("deadline", { withTimezone: true }),
  priority: text("priority").notNull().default("medium"),
  status: text("status").notNull().default("todo"),
  triggerModule: text("trigger_module"),
  triggerId: text("trigger_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const executiveBriefs = pgTable("executive_briefs", {
  id: serial("id").primaryKey(),
  periodStart: timestamp("period_start", { withTimezone: true }).notNull(),
  periodEnd: timestamp("period_end", { withTimezone: true }).notNull(),
  revenueSummary: text("revenue_summary"),
  customerSummary: text("customer_summary"),
  serviceSummary: text("service_summary"),
  operationsSummary: text("operations_summary"),
  risks: jsonb("risks").$type<string[]>().default([]),
  opportunities: jsonb("opportunities").$type<string[]>().default([]),
  recommendedPriority: text("recommended_priority"),
  fullBriefText: text("full_brief_text"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const activityLog = pgTable("activity_log", {
  id: serial("id").primaryKey(),
  moduleType: text("module_type").notNull(),
  eventType: text("event_type").notNull(),
  entityId: text("entity_id"),
  description: text("description").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

<<<<<<< HEAD
// Data sources configuration table
export const dataSources = pgTable("data_sources", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // email | crm | form | webhook | slack | csv
  module: text("module").notNull(), // revenue | customer | service | all
  status: text("status").notNull().default("disconnected"), // connected | disconnected | error
  description: text("description"),
  configKey: text("config_key"), // e.g. webhook URL slug, email address
  lastSyncAt: timestamp("last_sync_at", { withTimezone: true }),
  recordCount: integer("record_count").default(0),
  isDemo: boolean("is_demo").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
export type Lead = typeof leads.$inferSelect
export type ClientIssue = typeof clientIssues.$inferSelect
export type ServiceFeedback = typeof serviceFeedback.$inferSelect
export type Task = typeof tasks.$inferSelect
export type ExecutiveBrief = typeof executiveBriefs.$inferSelect
export type ActivityLogEntry = typeof activityLog.$inferSelect
<<<<<<< HEAD
export type DataSource = typeof dataSources.$inferSelect
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
