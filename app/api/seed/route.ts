import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import {
  leads,
  clientIssues,
  serviceFeedback,
  tasks,
  executiveBriefs,
  activityLog,
<<<<<<< HEAD
  dataSources,
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
} from '@/lib/db/schema'

export async function POST() {
  try {
<<<<<<< HEAD
=======
    // Clear existing data
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    await db.delete(activityLog)
    await db.delete(tasks)
    await db.delete(executiveBriefs)
    await db.delete(serviceFeedback)
    await db.delete(clientIssues)
    await db.delete(leads)
<<<<<<< HEAD
    await db.delete(dataSources)
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

    const now = new Date()
    const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000)

<<<<<<< HEAD
    // --- DATA SOURCES ---
    await db.insert(dataSources).values([
      { name: 'Contact Form', type: 'form', module: 'revenue', status: 'connected', description: 'Website contact form — new business inquiries submitted via apexdigital.com/contact', configKey: 'wh_contact_apex_001', lastSyncAt: daysAgo(0), recordCount: 9, isDemo: true },
      { name: 'Gmail Inbox', type: 'email', module: 'revenue', status: 'connected', description: 'hello@apexdigital.com — inbound email inquiries parsed and routed automatically', configKey: 'gmail_hello_apex', lastSyncAt: daysAgo(0), recordCount: 4, isDemo: true },
      { name: 'LinkedIn DMs', type: 'crm', module: 'revenue', status: 'disconnected', description: 'LinkedIn Sales Navigator — DMs from qualified prospects forwarded to the pipeline', configKey: null, lastSyncAt: null, recordCount: 0, isDemo: false },
      { name: 'HubSpot CRM', type: 'crm', module: 'revenue', status: 'disconnected', description: 'Sync deals and contacts from HubSpot into the revenue intelligence module', configKey: null, lastSyncAt: null, recordCount: 0, isDemo: false },
      { name: 'Client Support Email', type: 'email', module: 'customer', status: 'connected', description: 'support@apexdigital.com — client complaints and requests parsed and triaged automatically', configKey: 'gmail_support_apex', lastSyncAt: daysAgo(1), recordCount: 8, isDemo: true },
      { name: 'Slack #client-feedback', type: 'slack', module: 'customer', status: 'connected', description: 'Slack channel where account managers paste client messages for AI triage', configKey: 'slack_ch_client_feedback', lastSyncAt: daysAgo(2), recordCount: 4, isDemo: true },
      { name: 'Intercom', type: 'webhook', module: 'customer', status: 'disconnected', description: 'Sync support tickets from Intercom into the customer intelligence module via webhook', configKey: null, lastSyncAt: null, recordCount: 0, isDemo: false },
      { name: 'Monthly NPS Survey', type: 'form', module: 'service', status: 'connected', description: 'Typeform NPS survey sent to all active clients on the 1st of each month', configKey: 'typeform_nps_apex_monthly', lastSyncAt: daysAgo(5), recordCount: 8, isDemo: true },
      { name: 'Exit Interview Form', type: 'form', module: 'service', status: 'connected', description: 'Offboarding form sent to churned clients to capture exit feedback', configKey: 'typeform_exit_apex_001', lastSyncAt: daysAgo(8), recordCount: 3, isDemo: true },
      { name: 'Slack #general', type: 'slack', module: 'service', status: 'connected', description: 'Passive monitoring for client mentions and sentiment signals in team Slack', configKey: 'slack_ch_general', lastSyncAt: daysAgo(3), recordCount: 4, isDemo: true },
      { name: 'Google Sheets Import', type: 'csv', module: 'service', status: 'disconnected', description: 'Bulk import feedback from spreadsheets collected offline or via other tools', configKey: null, lastSyncAt: null, recordCount: 0, isDemo: false },
      { name: 'Zapier Webhook', type: 'webhook', module: 'all', status: 'disconnected', description: 'Universal webhook endpoint — connect any tool via Zapier to any module', configKey: null, lastSyncAt: null, recordCount: 0, isDemo: false },
    ])

    // --- LEADS ---
    await db.insert(leads).values([
      { companyName: 'Orion E-Commerce', contactName: 'Sarah Chen', email: 'sarah@orionshop.com', serviceInterest: 'Web Development', message: 'We need a complete redesign of our Shopify store. Currently doing $400k/month in revenue and our conversion rate is dropping. Need this done ASAP.', source: 'Contact Form', aiScore: 9, aiUrgency: 'critical', aiCategory: 'Web Development', aiSuggestedAction: 'Schedule discovery call within 24h — high revenue client with urgent conversion problem. Prepare e-commerce case studies.', aiReasoning: 'High revenue business with urgent pain point and clear budget signals. Conversion rate issues directly tie to revenue loss, making this a critical, time-sensitive engagement.', status: 'contacted', createdAt: daysAgo(2), processedAt: daysAgo(2) },
      { companyName: 'Finova Capital', contactName: 'Marcus Webb', email: 'mwebb@finovacap.com', serviceInterest: 'Brand Strategy', message: 'Looking for a rebrand ahead of our Series B announcement next quarter. Need full brand identity package.', source: 'Gmail Inbox', aiScore: 8, aiUrgency: 'high', aiCategory: 'Brand Strategy', aiSuggestedAction: 'Respond with brand strategy portfolio. Mention timeline — Series B pressure means fast decision.', aiReasoning: 'Series B funding context signals significant budget and deadline pressure. Brand work before major fundraising announcement is high-stakes.', status: 'new', createdAt: daysAgo(1), processedAt: daysAgo(1) },
      { companyName: 'Bloom Wellness', contactName: 'Priya Nair', email: 'priya@bloomwellness.co', serviceInterest: 'SEO & Content', message: "We're a health and wellness startup looking to grow organic traffic. We've tried content marketing before but didn't see results.", source: 'Contact Form', aiScore: 6, aiUrgency: 'medium', aiCategory: 'SEO & Content', aiSuggestedAction: 'Send SEO audit offer — validate their previous efforts to understand where they failed before pitching.', aiReasoning: "Medium score due to past content marketing failure suggesting budget was spent without results.", status: 'new', createdAt: daysAgo(3), processedAt: daysAgo(3) },
      { companyName: 'CloudStack SaaS', contactName: 'James Okafor', email: 'james@cloudstack.io', serviceInterest: 'Social Media', message: 'Need help managing our LinkedIn and Twitter presence. We post inconsistently and have low engagement.', source: 'Contact Form', aiScore: 5, aiUrgency: 'low', aiCategory: 'Social Media', aiSuggestedAction: 'Send social media management proposal with B2B SaaS case study.', aiReasoning: 'Standard social media management inquiry. Low urgency, moderate fit.', status: 'new', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { companyName: 'Harbor Hospitality Group', contactName: 'Elena Torres', email: 'elena@harborhg.com', serviceInterest: 'Web Development', message: 'Managing 5 hotel websites currently and they all need updates. Looking for ongoing maintenance and SEO.', source: 'Gmail Inbox', aiScore: 7, aiUrgency: 'medium', aiCategory: 'Web Development', aiSuggestedAction: 'Propose retainer model for multi-property management. Bundle development + SEO for better LTV.', aiReasoning: 'Multiple properties = recurring revenue opportunity.', status: 'qualified', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { companyName: 'Nexara Fintech', contactName: 'David Kim', email: 'dkim@nexara.com', serviceInterest: 'Brand Strategy', message: 'Just curious about pricing for logo redesign.', source: 'Contact Form', aiScore: 3, aiUrgency: 'low', aiCategory: 'Brand Strategy', aiSuggestedAction: 'Send pricing guide and case studies. Low-intent inquiry — nurture rather than push.', aiReasoning: 'Vague inquiry with no urgency or budget signals.', status: 'new', createdAt: daysAgo(6), processedAt: daysAgo(6) },
      { companyName: 'Urban Threads', contactName: 'Amara Johnson', email: 'amara@urbanthreads.co', serviceInterest: 'Email Marketing', message: "We have 80k email subscribers but our open rates are terrible — under 12%. We're leaving serious money on the table.", source: 'Gmail Inbox', aiScore: 8, aiUrgency: 'high', aiCategory: 'Email Marketing', aiSuggestedAction: 'Offer free email audit — 80k list with 12% open rate is a highly fixable problem with clear revenue upside.', aiReasoning: 'Large existing list with clear performance gap is a compelling quick-win opportunity.', status: 'contacted', createdAt: daysAgo(7), processedAt: daysAgo(7) },
      { companyName: 'MedBridge Health', contactName: 'Raj Patel', email: 'rpatel@medbridgehealth.com', serviceInterest: 'Web Development', message: 'Healthcare startup. Need a patient portal and marketing website. Compliance requirements (HIPAA). Timeline is 3 months.', source: 'Contact Form', aiScore: 7, aiUrgency: 'high', aiCategory: 'Web Development', aiSuggestedAction: 'Assess HIPAA compliance capability before committing. If capable, prioritize — healthcare has strong budget.', aiReasoning: 'Healthcare budgets are strong and timeline is defined, but HIPAA compliance adds complexity.', status: 'new', createdAt: daysAgo(8), processedAt: daysAgo(8) },
      { companyName: 'Vantage Real Estate', contactName: 'Michael Scott', email: 'mscott@vantagere.com', serviceInterest: 'Social Media', message: 'We want to dominate Instagram and Facebook for real estate. Need full management, ads, and content creation for 3 offices.', source: 'Contact Form', aiScore: 8, aiUrgency: 'high', aiCategory: 'Social Media', aiSuggestedAction: 'Propose full social media retainer across 3 locations. Real estate + paid ads = strong margin.', aiReasoning: 'Multi-location business with paid ads budget signals strong revenue opportunity.', status: 'qualified', createdAt: daysAgo(11), processedAt: daysAgo(11) },
      { companyName: 'Pulse Analytics', contactName: 'Zara Ahmed', email: 'zara@pulseanalytics.co', serviceInterest: 'Web Development', message: 'B2B SaaS company. Need a complete marketing website overhaul. We have funding and want to move quickly.', source: 'Gmail Inbox', aiScore: 9, aiUrgency: 'critical', aiCategory: 'Web Development', aiSuggestedAction: 'Fast-track discovery call — funded SaaS with urgency is top tier.', aiReasoning: 'Funded startup + urgency + clear scope = top priority lead.', status: 'contacted', createdAt: daysAgo(15), processedAt: daysAgo(15) },
      { companyName: 'Meridian Law Group', contactName: 'Thomas Clark', email: 'tclark@meridianlaw.com', serviceInterest: 'SEO & Content', message: 'Law firm. We need to rank for personal injury keywords in Chicago. Our competitors outrank us.', source: 'Contact Form', aiScore: 7, aiUrgency: 'medium', aiCategory: 'SEO & Content', aiSuggestedAction: 'Offer local SEO audit. Legal is competitive but high-value — strong recurring retainer opportunity.', aiReasoning: 'Legal SEO is competitive and recurring.', status: 'new', createdAt: daysAgo(16), processedAt: daysAgo(16) },
      { companyName: 'SwiftLogix', contactName: 'Omar Hassan', email: 'omar@swiftlogix.com', serviceInterest: 'Email Marketing', message: 'Logistics SaaS, 200 enterprise clients. Need a full email nurture sequence for trials and onboarding.', source: 'Gmail Inbox', aiScore: 8, aiUrgency: 'high', aiCategory: 'Email Marketing', aiSuggestedAction: 'Propose full lifecycle email strategy. Enterprise SaaS onboarding is high-value and highly strategic.', aiReasoning: 'Enterprise client base with onboarding needs = strategic, high-value project.', status: 'new', createdAt: daysAgo(17), processedAt: daysAgo(17) },
=======
    // --- LEADS (15 entries, 3 weeks) ---
    await db.insert(leads).values([
      {
        companyName: 'Orion E-Commerce',
        contactName: 'Sarah Chen',
        email: 'sarah@orionshop.com',
        serviceInterest: 'Web Development',
        message: 'We need a complete redesign of our Shopify store. Currently doing $400k/month in revenue and our conversion rate is dropping. Need this done ASAP.',
        aiScore: 9,
        aiUrgency: 'critical',
        aiCategory: 'Web Development',
        aiSuggestedAction: 'Schedule discovery call within 24h — high revenue client with urgent conversion problem. Prepare e-commerce case studies.',
        aiReasoning: 'High revenue business with urgent pain point and clear budget signals. Conversion rate issues directly tie to revenue loss, making this a critical, time-sensitive engagement.',
        status: 'contacted',
        createdAt: daysAgo(2),
        processedAt: daysAgo(2),
      },
      {
        companyName: 'Finova Capital',
        contactName: 'Marcus Webb',
        email: 'mwebb@finovacap.com',
        serviceInterest: 'Brand Strategy',
        message: 'Looking for a rebrand ahead of our Series B announcement next quarter. Need full brand identity package.',
        aiScore: 8,
        aiUrgency: 'high',
        aiCategory: 'Brand Strategy',
        aiSuggestedAction: 'Respond with brand strategy portfolio. Mention timeline — Series B pressure means fast decision.',
        aiReasoning: 'Series B funding context signals significant budget and deadline pressure. Brand work before major fundraising announcement is high-stakes.',
        status: 'new',
        createdAt: daysAgo(1),
        processedAt: daysAgo(1),
      },
      {
        companyName: 'Bloom Wellness',
        contactName: 'Priya Nair',
        email: 'priya@bloomwellness.co',
        serviceInterest: 'SEO & Content',
        message: "We're a health and wellness startup looking to grow organic traffic. We've tried content marketing before but didn't see results.",
        aiScore: 6,
        aiUrgency: 'medium',
        aiCategory: 'SEO & Content',
        aiSuggestedAction: 'Send SEO audit offer — validate their previous efforts to understand where they failed before pitching.',
        aiReasoning: "Medium score due to past content marketing failure suggesting budget was spent without results. Need to diagnose before pitching solution.",
        status: 'new',
        createdAt: daysAgo(3),
        processedAt: daysAgo(3),
      },
      {
        companyName: 'CloudStack SaaS',
        contactName: 'James Okafor',
        email: 'james@cloudstack.io',
        serviceInterest: 'Social Media',
        message: 'Need help managing our LinkedIn and Twitter presence. We post inconsistently and have low engagement.',
        aiScore: 5,
        aiUrgency: 'low',
        aiCategory: 'Social Media',
        aiSuggestedAction: 'Send social media management proposal with B2B SaaS case study.',
        aiReasoning: 'Standard social media management inquiry. Low urgency, moderate fit. Needs clear ROI framing for SaaS audience.',
        status: 'new',
        createdAt: daysAgo(4),
        processedAt: daysAgo(4),
      },
      {
        companyName: 'Harbor Hospitality Group',
        contactName: 'Elena Torres',
        email: 'elena@harborhg.com',
        serviceInterest: 'Web Development',
        message: 'Managing 5 hotel websites currently and they all need updates. Looking for ongoing maintenance and SEO.',
        aiScore: 7,
        aiUrgency: 'medium',
        aiCategory: 'Web Development',
        aiSuggestedAction: 'Propose retainer model for multi-property management. Bundle development + SEO for better LTV.',
        aiReasoning: 'Multiple properties = recurring revenue opportunity. Bundled retainer potential is high despite lower urgency.',
        status: 'qualified',
        createdAt: daysAgo(5),
        processedAt: daysAgo(5),
      },
      {
        companyName: 'Nexara Fintech',
        contactName: 'David Kim',
        email: 'dkim@nexara.com',
        serviceInterest: 'Brand Strategy',
        message: 'Just curious about pricing for logo redesign.',
        aiScore: 3,
        aiUrgency: 'low',
        aiCategory: 'Brand Strategy',
        aiSuggestedAction: 'Send pricing guide and case studies. Low-intent inquiry — nurture rather than push.',
        aiReasoning: 'Vague inquiry with no urgency or budget signals. Logo-only requests often have limited scope or budget.',
        status: 'new',
        createdAt: daysAgo(6),
        processedAt: daysAgo(6),
      },
      {
        companyName: 'Urban Threads',
        contactName: 'Amara Johnson',
        email: 'amara@urbanthreads.co',
        serviceInterest: 'Email Marketing',
        message: "We have 80k email subscribers but our open rates are terrible — under 12%. We're leaving serious money on the table.",
        aiScore: 8,
        aiUrgency: 'high',
        aiCategory: 'Email Marketing',
        aiSuggestedAction: 'Offer free email audit — 80k list with 12% open rate is a highly fixable problem with clear revenue upside.',
        aiReasoning: 'Large existing list with clear performance gap is a compelling quick-win opportunity. Revenue framing will resonate.',
        status: 'contacted',
        createdAt: daysAgo(7),
        processedAt: daysAgo(7),
      },
      {
        companyName: 'MedBridge Health',
        contactName: 'Raj Patel',
        email: 'rpatel@medbridgehealth.com',
        serviceInterest: 'Web Development',
        message: 'Healthcare startup. Need a patient portal and marketing website. Compliance requirements (HIPAA). Timeline is 3 months.',
        aiScore: 7,
        aiUrgency: 'high',
        aiCategory: 'Web Development',
        aiSuggestedAction: 'Assess HIPAA compliance capability before committing. If capable, prioritize — healthcare has strong budget.',
        aiReasoning: 'Healthcare budgets are strong and timeline is defined, but HIPAA compliance adds complexity that requires capability check.',
        status: 'new',
        createdAt: daysAgo(8),
        processedAt: daysAgo(8),
      },
      {
        companyName: 'Sprout Organic',
        contactName: 'Lucy Wang',
        email: 'lucy@sproutorganic.com',
        serviceInterest: 'SEO & Content',
        message: 'Small organic food brand. Would love help with our blog and social content to grow awareness.',
        aiScore: 4,
        aiUrgency: 'low',
        aiCategory: 'SEO & Content',
        aiSuggestedAction: 'Offer starter content package. Small brand, limited budget — set scope expectations early.',
        aiReasoning: 'Small brand likely has limited budget. Good fit for entry-level package but low revenue potential.',
        status: 'lost',
        createdAt: daysAgo(10),
        processedAt: daysAgo(10),
      },
      {
        companyName: 'Vantage Real Estate',
        contactName: 'Michael Scott',
        email: 'mscott@vantagere.com',
        serviceInterest: 'Social Media',
        message: 'We want to dominate Instagram and Facebook for real estate. Need full management, ads, and content creation for 3 offices.',
        aiScore: 8,
        aiUrgency: 'high',
        aiCategory: 'Social Media',
        aiSuggestedAction: 'Propose full social media retainer across 3 locations. Real estate + paid ads = strong margin.',
        aiReasoning: 'Multi-location business with paid ads budget signals strong revenue opportunity. Real estate has high ad spend.',
        status: 'qualified',
        createdAt: daysAgo(11),
        processedAt: daysAgo(11),
      },
      {
        companyName: 'TechTalent Recruiting',
        contactName: 'Nina Foster',
        email: 'nina@techtalent.io',
        serviceInterest: 'Web Development',
        message: 'Our careers portal is outdated. We need a modern job board with ATS integration.',
        aiScore: 6,
        aiUrgency: 'medium',
        aiCategory: 'Web Development',
        aiSuggestedAction: 'Clarify ATS integration requirements. Standard job board with integrations is achievable — define scope carefully.',
        aiReasoning: 'Reasonable scope with defined need. ATS integration adds complexity but is billable.',
        status: 'new',
        createdAt: daysAgo(13),
        processedAt: daysAgo(13),
      },
      {
        companyName: 'Coastal Coffee Co.',
        contactName: 'Ben Harrison',
        email: 'ben@coastalcoffee.com',
        serviceInterest: 'Brand Strategy',
        message: 'Opening our 4th location and want to refresh the brand to feel more premium. Budget is flexible.',
        aiScore: 7,
        aiUrgency: 'medium',
        aiCategory: 'Brand Strategy',
        aiSuggestedAction: '"Budget is flexible" signals strong upsell potential. Pitch premium brand identity package.',
        aiReasoning: 'Expansion context plus flexible budget is a strong combination. Multi-location hospitality brand with growth trajectory.',
        status: 'contacted',
        createdAt: daysAgo(14),
        processedAt: daysAgo(14),
      },
      {
        companyName: 'Pulse Analytics',
        contactName: 'Zara Ahmed',
        email: 'zara@pulseanalytics.co',
        serviceInterest: 'Web Development',
        message: 'B2B SaaS company. Need a complete marketing website overhaul. We have funding and want to move quickly.',
        aiScore: 9,
        aiUrgency: 'critical',
        aiCategory: 'Web Development',
        aiSuggestedAction: 'Fast-track discovery call — funded SaaS with urgency is top tier. Prepare SaaS website case studies.',
        aiReasoning: 'Funded startup + urgency + clear scope = top priority lead. High probability of closing quickly.',
        status: 'contacted',
        createdAt: daysAgo(15),
        processedAt: daysAgo(15),
      },
      {
        companyName: 'Meridian Law Group',
        contactName: 'Thomas Clark',
        email: 'tclark@meridianlaw.com',
        serviceInterest: 'SEO & Content',
        message: 'Law firm. We need to rank for personal injury keywords in Chicago. Our competitors outrank us.',
        aiScore: 7,
        aiUrgency: 'medium',
        aiCategory: 'SEO & Content',
        aiSuggestedAction: 'Offer local SEO audit. Legal is competitive but high-value — strong recurring retainer opportunity.',
        aiReasoning: 'Legal SEO is competitive and recurring. Personal injury firms have strong ROI motivation for ranking improvements.',
        status: 'new',
        createdAt: daysAgo(16),
        processedAt: daysAgo(16),
      },
      {
        companyName: 'SwiftLogix',
        contactName: 'Omar Hassan',
        email: 'omar@swiftlogix.com',
        serviceInterest: 'Email Marketing',
        message: 'Logistics SaaS, 200 enterprise clients. Need a full email nurture sequence for trials and onboarding.',
        aiScore: 8,
        aiUrgency: 'high',
        aiCategory: 'Email Marketing',
        aiSuggestedAction: 'Propose full lifecycle email strategy. Enterprise SaaS onboarding is high-value and highly strategic.',
        aiReasoning: 'Enterprise client base with onboarding needs = strategic, high-value project with ongoing potential.',
        status: 'new',
        createdAt: daysAgo(17),
        processedAt: daysAgo(17),
      },
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    ])

    // --- CLIENT ISSUES ---
    await db.insert(clientIssues).values([
<<<<<<< HEAD
      { clientName: 'Zephyr Fashion', issueSummary: 'Monthly report delivered 6 days late with missing campaign metrics', rawMessage: "This is the third month in a row our report came late. And when it did arrive, the Facebook ad performance data was missing entirely. We're making budget decisions based on this data. This is unacceptable.", source: 'Client Support Email', aiCategory: 'Delivery Delay', aiSentiment: 'critical', aiSeverity: 5, aiSuggestedResolution: 'Issue immediate apology from account director. Deliver complete report within 4 hours. Implement automated report delivery tracking.', aiReasoning: 'Third recurring incident with direct business impact. Critical severity — relationship is at serious risk.', status: 'open', createdAt: daysAgo(1), processedAt: daysAgo(1) },
      { clientName: 'Granite Peak Hotels', issueSummary: 'Website update deployed with broken mobile navigation', rawMessage: "You deployed an update yesterday and now our mobile menu is completely broken. We're getting calls from guests who can't find the booking page. This needs to be fixed immediately.", source: 'Client Support Email', aiCategory: 'Technical Error', aiSentiment: 'critical', aiSeverity: 5, aiSuggestedResolution: 'Immediately roll back to previous deployment. Fix mobile navigation issue and retest across devices.', aiReasoning: 'Production issue directly affecting bookings and revenue. Critical — needs resolution within the hour.', status: 'in-progress', createdAt: daysAgo(0), processedAt: daysAgo(0) },
      { clientName: 'Solara Skincare', issueSummary: 'Slow response times creating friction in ongoing campaign', rawMessage: "I've been emailing for 3 days and haven't heard back from my account manager. The influencer campaign is time-sensitive and every day of delay costs us.", source: 'Slack #client-feedback', aiCategory: 'Communication Gap', aiSentiment: 'negative', aiSeverity: 4, aiSuggestedResolution: 'Account manager must respond within 1 hour. Set up auto-acknowledgment for campaign-related emails.', aiReasoning: 'Extended non-response on time-sensitive work is damaging trust. High severity.', status: 'open', createdAt: daysAgo(2), processedAt: daysAgo(2) },
      { clientName: 'Vertex Technologies', issueSummary: 'Invoice charge disputed — additional services not pre-approved', rawMessage: "I received an invoice with $2,400 in charges for 'additional development hours' that were never approved. We have a fixed project scope. Please explain this.", source: 'Client Support Email', aiCategory: 'Billing Dispute', aiSentiment: 'negative', aiSeverity: 4, aiSuggestedResolution: 'Finance team review all hours with PM. Waive charges if scope approval was missing.', aiReasoning: 'Billing dispute without prior approval is a process failure.', status: 'open', createdAt: daysAgo(3), processedAt: daysAgo(3) },
      { clientName: 'Blue Harbor Marina', issueSummary: 'Social media content does not match seasonal brand tone', rawMessage: 'The summer content posts feel generic. They could be for any marina, anywhere. We need content that reflects our specific location and vibe. Very disappointed.', source: 'Slack #client-feedback', aiCategory: 'Quality Concern', aiSentiment: 'negative', aiSeverity: 3, aiSuggestedResolution: 'Review content brief with creative team. Schedule brand alignment call.', aiReasoning: 'Quality concern with creative misalignment. Moderate severity — fixable with brand refresh.', status: 'in-progress', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { clientName: 'Nomo Finance', issueSummary: 'SEO rankings improved significantly, client very satisfied', rawMessage: "Just wanted to say the team has done an incredible job on our SEO. We went from page 3 to page 1 for our main keywords in just 2 months. Renewals are up too. Thank you!", source: 'Client Support Email', aiCategory: 'Positive Feedback', aiSentiment: 'positive', aiSeverity: 1, aiSuggestedResolution: 'Thank the client, request case study permission and testimonial. Flag for renewal discussion.', aiReasoning: 'Positive outcome with strong retention signal. Excellent upsell and referral opportunity.', status: 'resolved', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { clientName: 'Crimson Collective', issueSummary: 'Project timeline extended without prior client notification', rawMessage: "We were supposed to launch last Friday. Nobody told us the timeline had moved. We had press releases ready. This is extremely unprofessional.", source: 'Client Support Email', aiCategory: 'Delivery Delay', aiSentiment: 'critical', aiSeverity: 5, aiSuggestedResolution: 'PM must call client immediately to explain and apologize. Provide new confirmed launch date.', aiReasoning: 'Undisclosed timeline shift with external business impact. Relationship-threatening.', status: 'open', createdAt: daysAgo(6), processedAt: daysAgo(6) },
      { clientName: 'Atlas Supplements', issueSummary: 'Email campaign achieved exceptional open rates', rawMessage: "The email sequence your team built has a 41% open rate and 8% click-through. Industry average is 18% open. Genuinely impressed — this is making us money.", source: 'Slack #client-feedback', aiCategory: 'Positive Feedback', aiSentiment: 'positive', aiSeverity: 1, aiSuggestedResolution: 'Capture performance data for case study. Request testimonial. Propose expansion to A/B testing.', aiReasoning: 'Exceptional results well above benchmark. Perfect moment for upsell conversation.', status: 'resolved', createdAt: daysAgo(8), processedAt: daysAgo(8) },
      { clientName: 'Palomar Retail', issueSummary: 'Reporting dashboard not reflecting real-time data', rawMessage: "The analytics dashboard you set up is showing last month's data. We need live reporting, not monthly snapshots. This isn't what we agreed to.", source: 'Client Support Email', aiCategory: 'Technical Error', aiSentiment: 'negative', aiSeverity: 4, aiSuggestedResolution: 'Dev team diagnose data pipeline lag. Clarify scope of real-time vs batch reporting in contract.', aiReasoning: 'Technical delivery gap with expectation mismatch. Needs technical fix and scope clarification.', status: 'open', createdAt: daysAgo(12), processedAt: daysAgo(12) },
=======
      {
        clientName: 'Zephyr Fashion',
        issueSummary: 'Monthly report delivered 6 days late with missing campaign metrics',
        rawMessage: "This is the third month in a row our report came late. And when it did arrive, the Facebook ad performance data was missing entirely. We're making budget decisions based on this data. This is unacceptable.",
        aiCategory: 'Delivery Delay',
        aiSentiment: 'critical',
        aiSeverity: 5,
        aiSuggestedResolution: 'Issue immediate apology from account director. Deliver complete report within 4 hours. Schedule 30-min call to review. Implement automated report delivery tracking.',
        aiReasoning: 'Third recurring incident with direct business impact. Critical severity — relationship is at serious risk.',
        status: 'open',
        createdAt: daysAgo(1),
        processedAt: daysAgo(1),
      },
      {
        clientName: 'Granite Peak Hotels',
        issueSummary: 'Website update deployed with broken mobile navigation',
        rawMessage: "You deployed an update yesterday and now our mobile menu is completely broken. We're getting calls from guests who can't find the booking page. This needs to be fixed immediately.",
        aiCategory: 'Technical Error',
        aiSentiment: 'critical',
        aiSeverity: 5,
        aiSuggestedResolution: 'Immediately roll back to previous deployment. Fix mobile navigation issue and retest across devices before redeployment. Notify client with timeline.',
        aiReasoning: 'Production issue directly affecting bookings and revenue. Critical — needs resolution within the hour.',
        status: 'in-progress',
        createdAt: daysAgo(0),
        processedAt: daysAgo(0),
      },
      {
        clientName: 'Solara Skincare',
        issueSummary: 'Slow response times creating friction in ongoing campaign',
        rawMessage: "I've been emailing for 3 days and haven't heard back from my account manager. The influencer campaign is time-sensitive and every day of delay costs us.',",
        aiCategory: 'Communication Gap',
        aiSentiment: 'negative',
        aiSeverity: 4,
        aiSuggestedResolution: 'Account manager must respond within 1 hour. Set up auto-acknowledgment for campaign-related emails. Assign backup contact for time-sensitive campaigns.',
        aiReasoning: 'Extended non-response on time-sensitive work is damaging trust. High severity.',
        status: 'open',
        createdAt: daysAgo(2),
        processedAt: daysAgo(2),
      },
      {
        clientName: 'Vertex Technologies',
        issueSummary: 'Invoice charge disputed — additional services not pre-approved',
        rawMessage: "I received an invoice with $2,400 in charges for 'additional development hours' that were never approved. We have a fixed project scope. Please explain this.",
        aiCategory: 'Billing Dispute',
        aiSentiment: 'negative',
        aiSeverity: 4,
        aiSuggestedResolution: 'Finance team review all hours with PM. Waive charges if scope approval was missing. Implement change order process for all future additional work.',
        aiReasoning: 'Billing dispute without prior approval is a process failure. Needs immediate financial and process resolution.',
        status: 'open',
        createdAt: daysAgo(3),
        processedAt: daysAgo(3),
      },
      {
        clientName: 'Blue Harbor Marina',
        issueSummary: 'Social media content does not match seasonal brand tone',
        rawMessage: 'The summer content posts feel generic. They could be for any marina, anywhere. We need content that reflects our specific location and vibe. Very disappointed.',
        aiCategory: 'Quality Concern',
        aiSentiment: 'negative',
        aiSeverity: 3,
        aiSuggestedResolution: 'Review content brief with creative team. Schedule brand alignment call. Develop location-specific content guidelines and share draft revision.',
        aiReasoning: 'Quality concern with creative misalignment. Moderate severity — fixable with brand refresh.',
        status: 'in-progress',
        createdAt: daysAgo(4),
        processedAt: daysAgo(4),
      },
      {
        clientName: 'Nomo Finance',
        issueSummary: 'SEO rankings improved significantly, client very satisfied',
        rawMessage: "Just wanted to say the team has done an incredible job on our SEO. We went from page 3 to page 1 for our main keywords in just 2 months. Renewals are up too. Thank you!",
        aiCategory: 'Positive Feedback',
        aiSentiment: 'positive',
        aiSeverity: 1,
        aiSuggestedResolution: 'Thank the client, request case study permission and testimonial. Flag for renewal discussion.',
        aiReasoning: 'Positive outcome with strong retention signal. Excellent upsell and referral opportunity.',
        status: 'resolved',
        createdAt: daysAgo(5),
        processedAt: daysAgo(5),
      },
      {
        clientName: 'Crimson Collective',
        issueSummary: 'Project timeline extended without prior client notification',
        rawMessage: "We were supposed to launch last Friday. Nobody told us the timeline had moved. We had press releases ready. This is extremely unprofessional.",
        aiCategory: 'Delivery Delay',
        aiSentiment: 'critical',
        aiSeverity: 5,
        aiSuggestedResolution: 'PM must call client immediately to explain and apologize. Provide new confirmed launch date with accountability. Offer partial credit for the delay.',
        aiReasoning: 'Undisclosed timeline shift with external business impact. Relationship-threatening — requires director-level response.',
        status: 'open',
        createdAt: daysAgo(6),
        processedAt: daysAgo(6),
      },
      {
        clientName: 'Lumina Events',
        issueSummary: 'New account manager lacks context on long-running campaign',
        rawMessage: "Since our account manager changed, the new person clearly hasn't been briefed. I'm having to re-explain context we've built up over 18 months. This slows everything down.",
        aiCategory: 'Communication Gap',
        aiSentiment: 'negative',
        aiSeverity: 3,
        aiSuggestedResolution: 'New account manager to complete thorough handoff review. Schedule context call with client. Create structured account history document.',
        aiReasoning: 'Onboarding failure after account manager transition. Moderate severity — fixable with structured process.',
        status: 'in-progress',
        createdAt: daysAgo(7),
        processedAt: daysAgo(7),
      },
      {
        clientName: 'Atlas Supplements',
        issueSummary: 'Email campaign achieved exceptional open rates',
        rawMessage: "The email sequence your team built has a 41% open rate and 8% click-through. Industry average is 18% open. Genuinely impressed — this is making us money.",
        aiCategory: 'Positive Feedback',
        aiSentiment: 'positive',
        aiSeverity: 1,
        aiSuggestedResolution: 'Capture performance data for case study. Request testimonial. Propose expansion to A/B testing and automation.',
        aiReasoning: 'Exceptional results well above benchmark. Perfect moment for upsell conversation.',
        status: 'resolved',
        createdAt: daysAgo(8),
        processedAt: daysAgo(8),
      },
      {
        clientName: 'Westfield Partners',
        issueSummary: 'Deliverable quality improved after feedback',
        rawMessage: "The revised proposal looks much better. Happy with the direction now. Let's move forward.",
        aiCategory: 'Quality Concern',
        aiSentiment: 'neutral',
        aiSeverity: 2,
        aiSuggestedResolution: 'Proceed with project. Document feedback patterns for quality review.',
        aiReasoning: 'Resolved quality issue. Low ongoing risk.',
        status: 'resolved',
        createdAt: daysAgo(9),
        processedAt: daysAgo(9),
      },
      {
        clientName: 'Cirrus Cloud Software',
        issueSummary: 'Scope creep escalating without change order process',
        rawMessage: "We keep adding things to the project and the team keeps saying yes without telling us the cost implications. Now we're worried about the final invoice.",
        aiCategory: 'Scope Creep',
        aiSentiment: 'neutral',
        aiSeverity: 3,
        aiSuggestedResolution: 'PM to document all out-of-scope additions and present impact summary. Implement change order sign-off process immediately.',
        aiReasoning: 'Scope management failure creates billing risk for both sides. Process correction needed before project completion.',
        status: 'in-progress',
        createdAt: daysAgo(10),
        processedAt: daysAgo(10),
      },
      {
        clientName: 'Palomar Retail',
        issueSummary: 'Reporting dashboard not reflecting real-time data',
        rawMessage: "The analytics dashboard you set up is showing last month's data. We need live reporting, not monthly snapshots. This isn't what we agreed to.",
        aiCategory: 'Technical Error',
        aiSentiment: 'negative',
        aiSeverity: 4,
        aiSuggestedResolution: 'Dev team diagnose data pipeline lag. Clarify scope of real-time vs batch reporting in contract. Fix or re-scope with client approval.',
        aiReasoning: 'Technical delivery gap with expectation mismatch. Needs technical fix and scope clarification.',
        status: 'open',
        createdAt: daysAgo(12),
        processedAt: daysAgo(12),
      },
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    ])

    // --- SERVICE FEEDBACK ---
    await db.insert(serviceFeedback).values([
<<<<<<< HEAD
      { source: 'Monthly NPS Survey', feedbackText: 'Reports always arrive late. We plan our team meetings around them and it keeps causing issues.', aiTheme: 'Reporting Quality', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Delays', createdAt: daysAgo(2), processedAt: daysAgo(2) },
      { source: 'Exit Interview Form', feedbackText: 'The main reason we left was because we never felt like we knew what was happening on our project.', aiTheme: 'Project Management', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Lack of Transparency', createdAt: daysAgo(3), processedAt: daysAgo(3) },
      { source: 'Monthly NPS Survey', feedbackText: 'The creative team is genuinely talented. Every design they produce is on-brand and distinctive.', aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Creative Work', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { source: 'Monthly NPS Survey', feedbackText: 'Response times to emails have gotten longer over the past few months. Starting to feel like a low priority.', aiTheme: 'Response Time', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Slow Communication', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { source: 'Monthly NPS Survey', feedbackText: 'The SEO results exceeded our targets. Organic traffic up 180% in 4 months.', aiTheme: 'Technical Delivery', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Exceptional Results', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { source: 'Monthly NPS Survey', feedbackText: 'We still get reports in PDF. I wish there was a live dashboard we could check anytime.', aiTheme: 'Reporting Quality', aiSentiment: 'neutral', aiImpact: 'neutral', aiClusterLabel: 'Reporting Format Issues', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { source: 'Slack #general', feedbackText: "The account manager assigned to us clearly knows our industry well. It shows in every recommendation they make.", aiTheme: 'Response Time', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Account Management', createdAt: daysAgo(6), processedAt: daysAgo(6) },
      { source: 'Exit Interview Form', feedbackText: 'Pricing is getting hard to justify when deliverables are delayed and we get no proactive communication.', aiTheme: 'Pricing Value', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Poor Value Perception', createdAt: daysAgo(7), processedAt: daysAgo(7) },
      { source: 'Exit Interview Form', feedbackText: 'The reports are beautiful but they take so long to arrive that the data is already outdated by the time we see it.', aiTheme: 'Reporting Quality', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Delays', createdAt: daysAgo(8), processedAt: daysAgo(8) },
      { source: 'Monthly NPS Survey', feedbackText: "We've been a client for two years and the quality has been consistently excellent.", aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Long-Term Satisfaction', createdAt: daysAgo(9), processedAt: daysAgo(9) },
      { source: 'Monthly NPS Survey', feedbackText: "Project milestones aren't communicated clearly. We often don't know what stage we're at.", aiTheme: 'Project Management', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Lack of Transparency', createdAt: daysAgo(10), processedAt: daysAgo(10) },
      { source: 'Slack #general', feedbackText: "We asked for a campaign pivot 3 weeks ago and we're still waiting.", aiTheme: 'Response Time', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Slow Communication', createdAt: daysAgo(11), processedAt: daysAgo(11) },
      { source: 'Monthly NPS Survey', feedbackText: 'The content strategy they built for us is genuinely differentiated. Our audience has noticed.', aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Creative Work', createdAt: daysAgo(12), processedAt: daysAgo(12) },
      { source: 'Slack #general', feedbackText: "The dev team's turnaround on changes is really impressive. We throw curveballs and they always deliver.", aiTheme: 'Technical Delivery', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Exceptional Results', createdAt: daysAgo(14), processedAt: daysAgo(14) },
      { source: 'Slack #general', feedbackText: "Monthly report format has too many metrics we never asked for and is missing the ones we care about.", aiTheme: 'Reporting Quality', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Format Issues', createdAt: daysAgo(13), processedAt: daysAgo(13) },
=======
      { source: 'Monthly Survey', feedbackText: 'Reports always arrive late. We plan our team meetings around them and it keeps causing issues.', aiTheme: 'Reporting Quality', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Delays', createdAt: daysAgo(2), processedAt: daysAgo(2) },
      { source: 'Exit Interview', feedbackText: 'The main reason we left was because we never felt like we knew what was happening on our project.', aiTheme: 'Project Management', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Lack of Transparency', createdAt: daysAgo(3), processedAt: daysAgo(3) },
      { source: 'Client Survey', feedbackText: 'The creative team is genuinely talented. Every design they produce is on-brand and distinctive.', aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Creative Work', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { source: 'NPS Survey', feedbackText: 'Response times to emails have gotten longer over the past few months. Starting to feel like a low priority.', aiTheme: 'Response Time', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Slow Communication', createdAt: daysAgo(4), processedAt: daysAgo(4) },
      { source: 'Client Survey', feedbackText: 'The SEO results exceeded our targets. Organic traffic up 180% in 4 months.', aiTheme: 'Technical Delivery', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Exceptional SEO Results', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { source: 'Monthly Survey', feedbackText: 'We still get reports in PDF. I wish there was a live dashboard we could check anytime.', aiTheme: 'Reporting Quality', aiSentiment: 'neutral', aiImpact: 'neutral', aiClusterLabel: 'Reporting Format Issues', createdAt: daysAgo(5), processedAt: daysAgo(5) },
      { source: 'Slack Message', feedbackText: "The account manager assigned to us clearly knows our industry well. It shows in every recommendation they make.", aiTheme: 'Response Time', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Account Management', createdAt: daysAgo(6), processedAt: daysAgo(6) },
      { source: 'Client Survey', feedbackText: 'Pricing is getting hard to justify when deliverables are delayed and we get no proactive communication.', aiTheme: 'Pricing Value', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Poor Value Perception', createdAt: daysAgo(7), processedAt: daysAgo(7) },
      { source: 'Exit Interview', feedbackText: 'The reports are beautiful but they take so long to arrive that the data is already outdated by the time we see it.', aiTheme: 'Reporting Quality', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Delays', createdAt: daysAgo(8), processedAt: daysAgo(8) },
      { source: 'NPS Survey', feedbackText: "We've been a client for two years and the quality has been consistently excellent.", aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Long-Term Satisfaction', createdAt: daysAgo(9), processedAt: daysAgo(9) },
      { source: 'Client Survey', feedbackText: "Project milestones aren't communicated clearly. We often don't know what stage we're at.", aiTheme: 'Project Management', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Lack of Transparency', createdAt: daysAgo(10), processedAt: daysAgo(10) },
      { source: 'Monthly Survey', feedbackText: "We asked for a campaign pivot 3 weeks ago and we're still waiting.", aiTheme: 'Response Time', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Slow Communication', createdAt: daysAgo(11), processedAt: daysAgo(11) },
      { source: 'Client Survey', feedbackText: 'The content strategy they built for us is genuinely differentiated. Our audience has noticed.', aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Creative Work', createdAt: daysAgo(12), processedAt: daysAgo(12) },
      { source: 'NPS Survey', feedbackText: 'Monthly report format has too many metrics we never asked for and is missing the ones we care about.', aiTheme: 'Reporting Quality', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Format Issues', createdAt: daysAgo(13), processedAt: daysAgo(13) },
      { source: 'Slack Message', feedbackText: "The dev team's turnaround on changes is really impressive. We throw curveballs and they always deliver.", aiTheme: 'Technical Delivery', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Exceptional SEO Results', createdAt: daysAgo(14), processedAt: daysAgo(14) },
      { source: 'Exit Interview', feedbackText: 'By the time we got our monthly reports, the decisions had already been made based on gut. The data arrived too late to be useful.', aiTheme: 'Reporting Quality', aiSentiment: 'critical', aiImpact: 'hurts-retention', aiClusterLabel: 'Reporting Delays', createdAt: daysAgo(15), processedAt: daysAgo(15) },
      { source: 'Client Survey', feedbackText: "The strategy documents are excellent. Very thorough. But execution doesn't always match the plan.", aiTheme: 'Project Management', aiSentiment: 'neutral', aiImpact: 'neutral', aiClusterLabel: 'Lack of Transparency', createdAt: daysAgo(16), processedAt: daysAgo(16) },
      { source: 'NPS Survey', feedbackText: 'Would like faster email response. 48-72 hours feels too slow when we have active campaigns running.', aiTheme: 'Response Time', aiSentiment: 'negative', aiImpact: 'hurts-retention', aiClusterLabel: 'Slow Communication', createdAt: daysAgo(17), processedAt: daysAgo(17) },
      { source: 'Client Survey', feedbackText: 'Value for money is fair when the work is delivered on time. When it slips, it feels expensive.', aiTheme: 'Pricing Value', aiSentiment: 'neutral', aiImpact: 'neutral', aiClusterLabel: 'Poor Value Perception', createdAt: daysAgo(18), processedAt: daysAgo(18) },
      { source: 'Monthly Survey', feedbackText: 'The creative direction on our brand refresh was inspired. Really differentiated us from competitors.', aiTheme: 'Creative Output', aiSentiment: 'positive', aiImpact: 'helps-retention', aiClusterLabel: 'Strong Creative Work', createdAt: daysAgo(19), processedAt: daysAgo(19) },
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    ])

    // --- TASKS ---
    const taskDeadline = (d: number) => new Date(now.getTime() + d * 86400000)
    await db.insert(tasks).values([
<<<<<<< HEAD
      { title: 'Contact Orion E-Commerce — schedule discovery call', description: 'High-score lead via Contact Form. Urgent conversion problem. Prepare e-commerce case studies.', suggestedOwner: 'Sales Director', deadline: taskDeadline(1), priority: 'critical', status: 'todo', triggerModule: 'revenue', triggerId: '1' },
      { title: 'Escalate Zephyr Fashion report complaint to Account Director', description: 'Third recurring late report — from Client Support Email. Relationship at risk.', suggestedOwner: 'Account Director', deadline: taskDeadline(0), priority: 'critical', status: 'in-progress', triggerModule: 'customer', triggerId: '1' },
      { title: 'Roll back Granite Peak Hotels website deployment', description: 'Mobile navigation broken. Reported via Client Support Email. Guests cannot access booking page.', suggestedOwner: 'Developer', deadline: taskDeadline(0), priority: 'critical', status: 'in-progress', triggerModule: 'customer', triggerId: '2' },
      { title: 'Respond to Solara Skincare — 3 day non-response', description: 'Reported via Slack #client-feedback. Time-sensitive influencer campaign stalled.', suggestedOwner: 'Account Manager', deadline: taskDeadline(0), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '3' },
      { title: 'Review Vertex Technologies billing dispute', description: '$2,400 unapproved charges disputed via Client Support Email. Review with PM.', suggestedOwner: 'Project Lead', deadline: taskDeadline(1), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '4' },
      { title: 'Contact Finova Capital — Series B rebrand opportunity', description: 'High-score lead via Gmail Inbox. Series B timing pressure — send brand strategy portfolio today.', suggestedOwner: 'Sales Director', deadline: taskDeadline(2), priority: 'high', status: 'todo', triggerModule: 'revenue', triggerId: '2' },
      { title: 'Implement automated report delivery tracking', description: 'Reporting delays flagged in 4 NPS survey responses and 2 exit interviews this cycle.', suggestedOwner: 'Project Lead', deadline: taskDeadline(5), priority: 'high', status: 'todo', triggerModule: 'service', triggerId: '1' },
      { title: 'Align Blue Harbor Marina content with brand guidelines', description: 'Quality complaint via Slack #client-feedback. Generic content not reflecting location identity.', suggestedOwner: 'Creative Director', deadline: taskDeadline(3), priority: 'medium', status: 'in-progress', triggerModule: 'customer', triggerId: '5' },
      { title: 'Request testimonial from Atlas Supplements', description: '41% email open rate flagged via Slack #client-feedback. Request testimonial while warm.', suggestedOwner: 'Account Manager', deadline: taskDeadline(3), priority: 'medium', status: 'todo', triggerModule: 'customer', triggerId: '8' },
      { title: 'Define change order process for all active projects', description: 'Scope creep pattern in NPS survey feedback. Implement sign-off process immediately.', suggestedOwner: 'Project Lead', deadline: taskDeadline(4), priority: 'high', status: 'todo', triggerModule: 'service', triggerId: '11' },
      { title: 'Fix reporting pipeline lag for Palomar Retail', description: 'Dashboard showing stale data — reported via Client Support Email. Diagnose data pipeline issue.', suggestedOwner: 'Developer', deadline: taskDeadline(2), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '9' },
      { title: 'Resolve Crimson Collective launch delay — director call required', description: 'Timeline shifted without notice — reported via Client Support Email. Had press releases ready.', suggestedOwner: 'Account Director', deadline: taskDeadline(0), priority: 'critical', status: 'todo', triggerModule: 'customer', triggerId: '7' },
      { title: 'Offer free email audit to Bloom Wellness', description: 'Medium-score lead via Contact Form. Failed content marketing history — diagnose before pitching.', suggestedOwner: 'Account Manager', deadline: taskDeadline(4), priority: 'low', status: 'done', triggerModule: 'revenue', triggerId: '3' },
      { title: 'Request Nomo Finance case study and renewal discussion', description: 'Page 1 ranking achievement — positive feedback via Client Support Email. Strike while warm.', suggestedOwner: 'Account Manager', deadline: taskDeadline(3), priority: 'medium', status: 'done', triggerModule: 'customer', triggerId: '6' },
      { title: 'Establish email response SLA for active campaigns', description: 'Slow communication cluster identified across 4 NPS and Slack feedback entries this cycle.', suggestedOwner: 'Account Director', deadline: taskDeadline(5), priority: 'medium', status: 'done', triggerModule: 'service', triggerId: '12' },
    ])

    // --- EXECUTIVE BRIEF ---
    const lastWeekStart = daysAgo(7)
    await db.insert(executiveBriefs).values([{
      periodStart: lastWeekStart,
      periodEnd: now,
      revenueSummary: '6 new leads this week averaging 7.2/10 quality score. Two critical-priority leads — Orion E-Commerce (Contact Form) and Pulse Analytics (Gmail) — require immediate follow-up. Pipeline healthy with strong service category diversity.',
      customerSummary: '5 active client issues open. Two critical: Zephyr Fashion (recurring late reports via Support Email) and Crimson Collective (undisclosed launch delay via Support Email). Both require director-level intervention today.',
      serviceSummary: 'Reporting delays are the top retention risk — flagged in 4 NPS survey responses and 2 exit interviews this cycle. Creative output remains a strong differentiator with consistent positive signals across Slack and survey sources.',
      operationsSummary: '15 tasks tracked. 3 completed. 4 critical tasks open with zero-day deadlines. Team capacity stretched — daily critical task standup recommended.',
      risks: [
        'Reporting delays causing client dissatisfaction and exits — 4 NPS entries and 2 exit interviews cite this as primary complaint',
        'Zephyr Fashion and Crimson Collective at serious churn risk without director-level intervention today',
        'No change order process in place — scope creep creating billing disputes across multiple accounts',
      ],
      opportunities: [
        'Orion E-Commerce and Pulse Analytics are top-tier leads from Contact Form and Gmail — one discovery call each could close $30-50k this week',
        'Nomo Finance and Atlas Supplements primed for renewal — act while NPS and Slack signals are positive',
        'Harbor Hospitality Group multi-property retainer represents $3-5k/month recurring if pitched this week',
      ],
      recommendedPriority: 'Fix the reporting delivery problem this week. It is the single biggest retention threat and is cited in 6 separate feedback entries from NPS surveys and exit interviews. Assign a reporting ops owner and implement delivery tracking before the next report cycle.',
      fullBriefText: `# Weekly Executive Intelligence Brief\nPeriod: ${lastWeekStart.toDateString()} — ${now.toDateString()}\n\n## WEEK SUMMARY\nA productive week for new business with two top-tier leads in pipeline, but client health metrics are flashing warning signs. The reporting delay pattern has reached critical threshold — six separate feedback entries from NPS surveys and exit interviews this week alone, and two relationships are at serious risk without immediate escalation.\n\n## REVENUE OUTLOOK\nPipeline healthy with 6 new leads averaging 7.2/10. Orion E-Commerce (Contact Form) and Pulse Analytics (Gmail Inbox) represent $30-50k potential and should be sales team's sole focus this week. Harbor Hospitality Group multi-property retainer opportunity in progress.\n\n## CLIENT HEALTH\nFive open issues, two critical severity. Zephyr Fashion has raised a third consecutive complaint about late reports via Client Support Email — churn risk is real. Crimson Collective's undisclosed launch delay needs a director call today. Positive signals from Nomo Finance and Atlas Supplements via Slack provide renewal opportunities.\n\n## SERVICE QUALITY\nReporting infrastructure is the agency's most pressing quality problem — 4 NPS responses and 2 exit interviews this cycle all cite late or inadequate reporting. Creative output remains a genuine differentiator with consistent praise across Slack and survey channels.\n\n## OPERATIONS STATUS\n15 tasks tracked, 3 completed (20% rate). Four critical tasks at zero-day deadline. Recommend 15-minute daily standup on critical tasks until resolved.\n\n## TOP RISKS\n- Reporting delays cited in 6 feedback entries from NPS surveys and exit interviews this cycle\n- Zephyr Fashion and Crimson Collective at churn risk without director intervention today\n- No change order process — scope creep creating billing disputes across multiple accounts\n\n## OPPORTUNITIES\n- Orion E-Commerce and Pulse Analytics ready to close — discovery calls could convert $30-50k this week\n- Nomo Finance and Atlas Supplements primed for renewal while sentiment is high\n- Harbor Hospitality Group retainer = $3-5k/month recurring revenue\n\n## RECOMMENDED PRIORITY\nFix the reporting delivery problem. Six feedback entries this week from NPS and exit interviews. Assign a reporting ops owner, implement delivery tracking, establish SLA before next report cycle.`,
      createdAt: now,
    }])

    // --- ACTIVITY LOG ---
    await db.insert(activityLog).values([
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '1', description: 'New lead from Orion E-Commerce via Contact Form — scored 9/10 critical priority', createdAt: daysAgo(2) },
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '2', description: 'New lead from Finova Capital via Gmail Inbox — scored 8/10 Series B rebrand', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '1', description: 'Critical issue: Zephyr Fashion via Client Support Email — recurring report delays (severity 5/5)', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '2', description: 'Critical issue: Granite Peak Hotels via Client Support Email — mobile nav broken after deployment', createdAt: daysAgo(0) },
      { moduleType: 'operations', eventType: 'task_created', entityId: '1', description: 'Task created: Contact Orion E-Commerce for discovery call', createdAt: daysAgo(1) },
      { moduleType: 'operations', eventType: 'task_created', entityId: '2', description: 'Task created: Escalate Zephyr Fashion complaint to Account Director', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_resolved', entityId: '6', description: 'Issue resolved: Nomo Finance via Client Support Email — SEO milestone, renewal signal', createdAt: daysAgo(3) },
      { moduleType: 'service', eventType: 'feedback_processed', entityId: '1', description: 'Negative feedback via Monthly NPS Survey — Reporting Delays cluster (4th entry this cycle)', createdAt: daysAgo(2) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '3', description: 'High severity: Solara Skincare via Slack #client-feedback — 3-day non-response on active campaign', createdAt: daysAgo(2) },
      { moduleType: 'executive', eventType: 'brief_generated', entityId: '1', description: 'Weekly executive brief generated — reporting delays flagged as top risk across 6 source entries', createdAt: daysAgo(0) },
      { moduleType: 'operations', eventType: 'task_completed', entityId: '13', description: 'Task completed: Bloom Wellness email audit offer sent', createdAt: daysAgo(2) },
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '7', description: 'New lead from Urban Threads via Gmail Inbox — 80k email list opportunity scored 8/10', createdAt: daysAgo(5) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '7', description: 'Critical: Crimson Collective via Client Support Email — undisclosed launch delay', createdAt: daysAgo(5) },
      { moduleType: 'service', eventType: 'feedback_processed', entityId: '3', description: 'Positive feedback via Monthly NPS Survey — Strong Creative Work cluster', createdAt: daysAgo(4) },
      { moduleType: 'sources', eventType: 'source_synced', entityId: '1', description: 'Contact Form synced — 3 new leads ingested and processed', createdAt: daysAgo(0) },
      { moduleType: 'sources', eventType: 'source_synced', entityId: '5', description: 'Client Support Email synced — 2 new issues triaged', createdAt: daysAgo(1) },
      { moduleType: 'sources', eventType: 'source_synced', entityId: '8', description: 'Monthly NPS Survey synced — 5 feedback entries analyzed and clustered', createdAt: daysAgo(5) },
    ])

    return NextResponse.json({ success: true, message: 'Database seeded with Apex Digital demo data including sources' })
=======
      { title: 'Contact Orion E-Commerce — schedule discovery call', description: 'High-score lead with urgent conversion problem. Prepare e-commerce case studies before call.', suggestedOwner: 'Sales Director', deadline: taskDeadline(1), priority: 'critical', status: 'todo', triggerModule: 'revenue', triggerId: '1' },
      { title: 'Escalate Zephyr Fashion report complaint to Account Director', description: 'Third recurring late report incident. Relationship at risk. Needs director-level response and process fix.', suggestedOwner: 'Account Director', deadline: taskDeadline(0), priority: 'critical', status: 'in-progress', triggerModule: 'customer', triggerId: '1' },
      { title: 'Roll back Granite Peak Hotels website deployment', description: 'Mobile navigation broken after latest update. Guests cannot access booking page. Immediate rollback required.', suggestedOwner: 'Developer', deadline: taskDeadline(0), priority: 'critical', status: 'in-progress', triggerModule: 'customer', triggerId: '2' },
      { title: 'Respond to Solara Skincare account manager absence', description: '3-day non-response on time-sensitive influencer campaign. Account manager must respond within 1 hour.', suggestedOwner: 'Account Manager', deadline: taskDeadline(0), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '3' },
      { title: 'Review and respond to Vertex Technologies billing dispute', description: 'Client disputing $2,400 in unapproved additional hours. Review with PM. Implement change order process.', suggestedOwner: 'Project Lead', deadline: taskDeadline(1), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '4' },
      { title: 'Contact Finova Capital — Series B rebrand opportunity', description: 'High-score lead with Series B timing pressure. Send brand strategy portfolio today.', suggestedOwner: 'Sales Director', deadline: taskDeadline(2), priority: 'high', status: 'todo', triggerModule: 'revenue', triggerId: '2' },
      { title: 'Implement automated report delivery tracking system', description: 'Recurring late report pattern identified across 3+ clients. Build tracking system to prevent future delays.', suggestedOwner: 'Project Lead', deadline: taskDeadline(5), priority: 'high', status: 'todo', triggerModule: 'service', triggerId: '1' },
      { title: 'Brief new account manager on Lumina Events account history', description: '18 months of campaign context missing after account manager transition. Create structured handoff document.', suggestedOwner: 'Account Manager', deadline: taskDeadline(2), priority: 'medium', status: 'in-progress', triggerModule: 'customer', triggerId: '8' },
      { title: 'Align Blue Harbor Marina content with brand guidelines', description: 'Generic content not reflecting location-specific brand identity. Schedule brand alignment call with client.', suggestedOwner: 'Creative Director', deadline: taskDeadline(3), priority: 'medium', status: 'in-progress', triggerModule: 'customer', triggerId: '5' },
      { title: 'Request testimonial from Atlas Supplements', description: '41% email open rate — exceptional results. Request testimonial and case study permission while relationship is warm.', suggestedOwner: 'Account Manager', deadline: taskDeadline(3), priority: 'medium', status: 'todo', triggerModule: 'customer', triggerId: '9' },
      { title: 'Define change order process for all active projects', description: 'Scope creep pattern identified across multiple clients. Implement sign-off process to protect both agency and clients.', suggestedOwner: 'Project Lead', deadline: taskDeadline(4), priority: 'high', status: 'todo', triggerModule: 'service', triggerId: '11' },
      { title: 'Fix reporting pipeline lag for Palomar Retail dashboard', description: 'Analytics dashboard showing last month data instead of real-time. Diagnose data pipeline issue.', suggestedOwner: 'Developer', deadline: taskDeadline(2), priority: 'high', status: 'todo', triggerModule: 'customer', triggerId: '12' },
      { title: 'Resolve Crimson Collective launch delay — director-level call', description: 'Timeline shifted without client notification. Client had press releases ready. Needs director-level apology and confirmed new date.', suggestedOwner: 'Account Director', deadline: taskDeadline(0), priority: 'critical', status: 'todo', triggerModule: 'customer', triggerId: '7' },
      { title: 'Offer free email audit to Bloom Wellness', description: 'Medium-score lead with failed content marketing history. Diagnose before pitching — send audit offer.', suggestedOwner: 'Account Manager', deadline: taskDeadline(4), priority: 'low', status: 'done', triggerModule: 'revenue', triggerId: '3' },
      { title: 'Request Nomo Finance case study and renewal conversation', description: 'Client achieved page 1 rankings from page 3 in 2 months. Perfect moment for renewal discussion and testimonial.', suggestedOwner: 'Account Manager', deadline: taskDeadline(3), priority: 'medium', status: 'done', triggerModule: 'customer', triggerId: '6' },
      { title: 'Establish email response SLA policy for active campaigns', description: 'Multiple clients reporting 48-72 hour email delays. Implement 4-hour SLA for campaigns in active delivery phase.', suggestedOwner: 'Account Director', deadline: taskDeadline(5), priority: 'medium', status: 'done', triggerModule: 'service', triggerId: '12' },
      { title: 'Assess HIPAA compliance capability for MedBridge Health', description: 'Healthcare lead with HIPAA requirements. Determine capability before committing. Healthcare budgets are strong.', suggestedOwner: 'Project Lead', deadline: taskDeadline(3), priority: 'medium', status: 'done', triggerModule: 'revenue', triggerId: '8' },
      { title: 'Propose retainer model to Harbor Hospitality Group', description: 'Multi-property hotel group with 5 websites. Bundle development + SEO retainer for higher LTV.', suggestedOwner: 'Sales Director', deadline: taskDeadline(4), priority: 'medium', status: 'done', triggerModule: 'revenue', triggerId: '5' },
    ])

    // --- EXECUTIVE BRIEF (last week) ---
    const lastWeekStart = daysAgo(7)
    const lastWeekEnd = daysAgo(0)
    await db.insert(executiveBriefs).values([
      {
        periodStart: lastWeekStart,
        periodEnd: lastWeekEnd,
        revenueSummary: '6 new leads this week with an average score of 7.2/10. Two critical-priority leads — Orion E-Commerce and Pulse Analytics — require immediate follow-up. Pipeline is healthy with strong diversity across service categories.',
        customerSummary: '5 active client issues open this week. Two critical: Zephyr Fashion (recurring late reports) and Crimson Collective (undisclosed launch delay). Both require director-level intervention. Two positive resolutions: Nomo Finance and Atlas Supplements showing strong renewal signals.',
        serviceSummary: 'Reporting delays are the agency\'s most critical retention risk. 4 of 8 feedback entries this week reference late or inadequate reports. Creative output remains a strong differentiator with consistent positive feedback.',
        operationsSummary: '18 tasks tracked this week. 4 completed. 3 critical tasks remain open and overdue. Change order process and report delivery automation are highest-impact operational improvements to implement.',
        risks: [
          'Reporting delays are causing client dissatisfaction and exits — 3 clients have cited this as a primary complaint',
          'Two critical client relationships (Zephyr Fashion, Crimson Collective) at serious risk without immediate director intervention',
          'No change order process in place — scope creep creating billing disputes and eroding client trust',
        ],
        opportunities: [
          'Orion E-Commerce ($400k/month revenue, urgent need) and Pulse Analytics (funded SaaS) are top-tier leads ready to close this week',
          'Nomo Finance and Atlas Supplements are primed for renewal and upsell — strike while results are fresh',
          'Harbor Hospitality Group multi-property retainer could be $3k-$5k/month recurring revenue if pitched correctly',
        ],
        recommendedPriority: 'Fix the reporting delivery problem this week. It is the single biggest threat to client retention and is mentioned in 4 different pieces of feedback. Implement automated delivery tracking and establish a firm SLA before the next report cycle.',
        fullBriefText: `# Weekly Executive Intelligence Brief
**Period:** ${lastWeekStart.toDateString()} — ${lastWeekEnd.toDateString()}

## WEEK SUMMARY
A productive week for new business with two top-tier leads in pipeline, but client health metrics are flashing warning signs. The reporting delay pattern has reached a critical threshold — three separate clients have flagged it this week alone, and two relationships are at serious risk without immediate escalation.

## REVENUE OUTLOOK
Pipeline is healthy with 6 new leads averaging 7.2/10 quality score. Orion E-Commerce and Pulse Analytics represent $30k-$50k in potential revenue and should be the sales team's sole focus this week. Harbor Hospitality Group's multi-property retainer opportunity is being drafted. Recommend accelerating close on top-2 leads before end of week.

## CLIENT HEALTH
Client satisfaction is under pressure. Five open issues this week, two at critical severity. Zephyr Fashion has raised a third consecutive complaint about late reports — this account is at churn risk. Crimson Collective's undisclosed launch delay requires a director-level call today. Positive signals from Nomo Finance (SEO results) and Atlas Supplements (email performance) provide renewal opportunities to balance the negatives.

## SERVICE QUALITY
The agency's reporting infrastructure is its most pressing quality problem. Four independent feedback entries this week cited late delivery, outdated data, or incorrect format. Conversely, creative output is consistently praised — this is a genuine differentiator worth promoting in sales conversations. Communication response time is the second-highest concern, particularly for clients with active campaigns.

## OPERATIONS STATUS
18 tasks in the system, 4 completed (22% completion rate). Three critical tasks are open and have zero-day deadlines. The team is stretched and task completion rate needs to improve. Recommend a 15-minute daily standup on critical tasks until the open issues are resolved.

## TOP RISKS
- Reporting delays are causing client dissatisfaction and exits — 3 clients cited this as primary complaint this week
- Two critical client relationships (Zephyr Fashion, Crimson Collective) at serious risk without immediate director intervention today
- No formal change order process — scope creep creating billing disputes and eroding trust across multiple accounts

## OPPORTUNITIES
- Orion E-Commerce and Pulse Analytics are top-tier leads ready to close — one discovery call each could convert $30-50k this week
- Nomo Finance and Atlas Supplements are primed for renewal and upsell — act while results are fresh and sentiment is high
- Harbor Hospitality Group multi-property retainer represents $3-5k/month recurring revenue if pitched this week

## RECOMMENDED PRIORITY
Fix the reporting delivery problem. It is the single biggest threat to retention and is mentioned in 4 separate feedback entries this week. This week: implement automated delivery tracking, establish a firm SLA for all report deliveries, and assign one person as reporting ops owner. This one improvement will reduce client risk across the entire portfolio.`,
        createdAt: daysAgo(0),
      },
    ])

    // --- ACTIVITY LOG ---
    await db.insert(activityLog).values([
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '1', description: 'New lead from Orion E-Commerce scored 9/10 — critical priority', createdAt: daysAgo(1) },
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '2', description: 'New lead from Finova Capital scored 8/10 — Series B rebrand opportunity', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '1', description: 'Critical issue: Zephyr Fashion — recurring report delays (severity 5/5)', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '2', description: 'Critical issue: Granite Peak Hotels — mobile nav broken after deployment', createdAt: daysAgo(0) },
      { moduleType: 'operations', eventType: 'task_created', entityId: '1', description: 'Task created: Contact Orion E-Commerce for discovery call', createdAt: daysAgo(1) },
      { moduleType: 'operations', eventType: 'task_created', entityId: '2', description: 'Task created: Escalate Zephyr Fashion complaint to Account Director', createdAt: daysAgo(1) },
      { moduleType: 'customer', eventType: 'issue_resolved', entityId: '6', description: 'Issue resolved: Nomo Finance — SEO milestone achieved, renewal signal', createdAt: daysAgo(3) },
      { moduleType: 'revenue', eventType: 'lead_qualified', entityId: '5', description: 'Lead qualified: Harbor Hospitality Group — retainer proposal in progress', createdAt: daysAgo(4) },
      { moduleType: 'service', eventType: 'feedback_processed', entityId: '1', description: 'Negative feedback: Reporting delays theme cluster — 4th entry this week', createdAt: daysAgo(2) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '3', description: 'High severity issue: Solara Skincare — 3-day non-response on active campaign', createdAt: daysAgo(2) },
      { moduleType: 'executive', eventType: 'brief_generated', entityId: '1', description: 'Weekly executive brief generated — reporting delays flagged as top risk', createdAt: daysAgo(0) },
      { moduleType: 'operations', eventType: 'task_completed', entityId: '14', description: 'Task completed: Bloom Wellness email audit offer sent', createdAt: daysAgo(2) },
      { moduleType: 'operations', eventType: 'task_completed', entityId: '15', description: 'Task completed: Nomo Finance renewal conversation initiated', createdAt: daysAgo(3) },
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '7', description: 'New lead from Urban Threads — 80k email list with 12% open rate opportunity', createdAt: daysAgo(5) },
      { moduleType: 'customer', eventType: 'issue_processed', entityId: '7', description: 'Critical issue: Crimson Collective — undisclosed launch delay, client had press releases ready', createdAt: daysAgo(5) },
      { moduleType: 'service', eventType: 'feedback_processed', entityId: '3', description: 'Positive feedback: Creative output praised — brand differentiation noted', createdAt: daysAgo(4) },
      { moduleType: 'operations', eventType: 'task_created', entityId: '7', description: 'Task created: Resolve Crimson Collective — director-level call required today', createdAt: daysAgo(5) },
      { moduleType: 'service', eventType: 'feedback_processed', entityId: '9', description: 'Positive feedback: Atlas Supplements email campaign — 41% open rate celebrated', createdAt: daysAgo(5) },
      { moduleType: 'customer', eventType: 'issue_resolved', entityId: '9', description: 'Issue resolved: Atlas Supplements — exceptional email results, testimonial requested', createdAt: daysAgo(6) },
      { moduleType: 'revenue', eventType: 'lead_processed', entityId: '13', description: 'Lead qualified: Pulse Analytics — funded SaaS with urgency, fast-tracked', createdAt: daysAgo(7) },
    ])

    return NextResponse.json({ success: true, message: 'Database seeded with Apex Digital demo data' })
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'Seed failed', details: String(error) }, { status: 500 })
  }
}
