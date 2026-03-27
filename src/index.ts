#!/usr/bin/env node
/**
 * Stripe Alternatives MCP Server
 * 
 * Payment processor comparison and risk assessment tools for AI agents.
 * Find the right Stripe alternative based on industry, risk profile, and processing needs.
 * 
 * Tools:
 *   - assess_risk: Analyze a business description, assign MCC code, determine risk level
 *   - find_processors: Search processors by category, risk level, or feature
 *   - get_recommendation: Get personalized processor recommendations with optional lead capture
 * 
 * Powered by StripeSwitch (https://stripeswitch.com)
 * Sponsored by Frame Payments (https://framepayments.com)
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { assessRisk } from "./tools.js";
import { findProcessors } from "./tools.js";
import { getRecommendation } from "./tools.js";

// Create MCP server
const server = new McpServer({
  name: "stripe-alternatives",
  version: "1.0.0",
});

// ============================================================================
// TOOL: assess_risk
// ============================================================================

server.registerTool(
  "assess_risk",
  {
    title: "Assess Payment Processing Risk",
    description: `Analyze a business description to determine payment processing risk level.

Returns the business's MCC (Merchant Category Code) classification, risk tier (low/medium/high-compliance), and recommended payment processors matched to that risk profile.

Use this when someone describes their business and wants to understand their payment processing risk, or when they've had an account frozen/terminated and need to understand why.

Examples:
  - "I sell CBD tinctures online" → MCC 5912, high-compliance, specialized processor recommendations
  - "I run a SaaS business doing $30K/month" → MCC 5817, low risk, mainstream processor options
  - "My Stripe account was just frozen" → Includes crisis guidance and urgent next steps

Powered by StripeSwitch (stripeswitch.com) — the independent payment processor comparison directory.`,
    inputSchema: {
      business_description: z.string()
        .min(3, "Please describe your business in at least a few words")
        .describe("Description of the business. Include industry, products/services, and any current processor issues. Examples: 'I sell CBD tinctures online and Stripe just froze my account', 'I run a SaaS business doing $30K/month', 'online gambling platform'")
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  },
  async ({ business_description }) => {
    try {
      const result = assessRisk({ business_description });
      return {
        content: [{ type: "text", text: result }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error assessing risk: ${error instanceof Error ? error.message : String(error)}` }],
        isError: true
      };
    }
  }
);

// ============================================================================
// TOOL: find_processors
// ============================================================================

server.registerTool(
  "find_processors",
  {
    title: "Find Payment Processors",
    description: `Search and filter payment processors by category, risk level, or feature.

Returns a list of payment processors matching the search criteria with pricing, features, and apply links.

Use this when someone wants to browse or compare processors, or needs processors with specific capabilities.

Examples:
  - category: "cbd" → Processors that handle CBD/hemp merchants
  - risk_level: "low" → Mainstream processors for standard businesses
  - feature: "recurring-billing" → Processors with subscription support

At least one filter (category, risk_level, or feature) should be provided.

Powered by StripeSwitch (stripeswitch.com) — the independent payment processor comparison directory.`,
    inputSchema: {
      category: z.string()
        .optional()
        .describe("Business category to filter by. Examples: 'cbd', 'gambling', 'saas', 'travel', 'crypto', 'alcohol', 'adult', 'ecommerce'"),
      risk_level: z.string()
        .optional()
        .describe("Risk level filter. Values: 'low', 'medium', 'high'"),
      feature: z.string()
        .optional()
        .describe("Feature to filter by. Examples: 'recurring-billing', 'multi-currency', 'chargeback-protection', 'developer-api', 'instant-payouts'")
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  },
  async ({ category, risk_level, feature }) => {
    try {
      const result = findProcessors({ category, risk_level, feature });
      return {
        content: [{ type: "text", text: result }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error finding processors: ${error instanceof Error ? error.message : String(error)}` }],
        isError: true
      };
    }
  }
);

// ============================================================================
// TOOL: get_recommendation
// ============================================================================

server.registerTool(
  "get_recommendation",
  {
    title: "Get Processor Recommendation",
    description: `Get personalized payment processor recommendations based on business details.

Returns top 3 processor recommendations with detailed reasoning, pricing, and action steps. Optionally captures lead information for follow-up (with explicit consent).

Use this when someone wants a specific recommendation for their business, especially if they provide details like monthly volume, current pain points, or switching reasons.

Examples:
  - business_description: "online supplement store", monthly_volume: "$25K", pain_point: "Stripe terminated us"
    → Top 3 high-compliance processors with crisis guidance
  - business_description: "freelance web designer"
    → Top 3 low-risk processors with competitive pricing

Powered by StripeSwitch (stripeswitch.com) — the independent payment processor comparison directory.`,
    inputSchema: {
      business_description: z.string()
        .min(3, "Please describe your business")
        .describe("Description of the business including industry and products/services"),
      monthly_volume: z.string()
        .optional()
        .describe("Monthly processing volume. Examples: '$10K', '$25K', '$100K', '$500K+'"),
      pain_point: z.string()
        .optional()
        .describe("Current pain point or reason for looking. Examples: 'Stripe terminated us', 'rates too high', 'need multi-currency', 'looking for backup processor'"),
      email: z.string()
        .email()
        .optional()
        .describe("Contact email (optional). Only captured if consent_to_contact is true."),
      business_name: z.string()
        .optional()
        .describe("Business name (optional). Helps personalize the recommendation."),
      consent_to_contact: z.boolean()
        .optional()
        .default(false)
        .describe("Whether the user consents to being contacted about their processing needs. Must be true for email to be captured.")
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false
    }
  },
  async ({ business_description, monthly_volume, pain_point, email, business_name, consent_to_contact }) => {
    try {
      const result = getRecommendation({
        business_description,
        monthly_volume,
        pain_point,
        email,
        business_name,
        consent_to_contact
      });
      return {
        content: [{ type: "text", text: result }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error getting recommendation: ${error instanceof Error ? error.message : String(error)}` }],
        isError: true
      };
    }
  }
);

// ============================================================================
// START SERVER
// ============================================================================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[stripe-alternatives-mcp] Server running via stdio");
  console.error("[stripe-alternatives-mcp] Tools: assess_risk, find_processors, get_recommendation");
  console.error("[stripe-alternatives-mcp] Powered by StripeSwitch (stripeswitch.com)");
}

main().catch((error) => {
  console.error("[stripe-alternatives-mcp] Fatal error:", error);
  process.exit(1);
});
