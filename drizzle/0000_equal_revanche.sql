CREATE TABLE "activity_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"module_type" text NOT NULL,
	"event_type" text NOT NULL,
	"entity_id" text,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "client_issues" (
	"id" serial PRIMARY KEY NOT NULL,
	"client_name" text NOT NULL,
	"issue_summary" text,
	"raw_message" text NOT NULL,
	"ai_category" text,
	"ai_sentiment" text,
	"ai_severity" integer,
	"ai_suggested_resolution" text,
	"ai_reasoning" text,
	"status" text DEFAULT 'open' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "executive_briefs" (
	"id" serial PRIMARY KEY NOT NULL,
	"period_start" timestamp with time zone NOT NULL,
	"period_end" timestamp with time zone NOT NULL,
	"revenue_summary" text,
	"customer_summary" text,
	"service_summary" text,
	"operations_summary" text,
	"risks" jsonb DEFAULT '[]'::jsonb,
	"opportunities" jsonb DEFAULT '[]'::jsonb,
	"recommended_priority" text,
	"full_brief_text" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" serial PRIMARY KEY NOT NULL,
	"company_name" text NOT NULL,
	"contact_name" text NOT NULL,
	"email" text NOT NULL,
	"service_interest" text,
	"message" text NOT NULL,
	"ai_score" integer,
	"ai_urgency" text,
	"ai_category" text,
	"ai_suggested_action" text,
	"ai_reasoning" text,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "service_feedback" (
	"id" serial PRIMARY KEY NOT NULL,
	"source" text,
	"feedback_text" text NOT NULL,
	"ai_theme" text,
	"ai_sentiment" text,
	"ai_impact" text,
	"ai_cluster_label" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "tasks" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"suggested_owner" text,
	"deadline" timestamp with time zone,
	"priority" text DEFAULT 'medium' NOT NULL,
	"status" text DEFAULT 'todo' NOT NULL,
	"trigger_module" text,
	"trigger_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
