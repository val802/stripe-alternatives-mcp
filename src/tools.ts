/**
 * MCP Tool Implementations for Stripe Alternatives
 * 
 * Three tools:
 * 1. assess_risk — Classify a business and determine risk level
 * 2. find_processors — Search processors by category, risk level, or feature
 * 3. get_recommendation — Get personalized processor recommendations with optional lead capture
 * 
 * Powered by StripeSwitch (stripeswitch.com)
 */

import { classifyBusiness, getRiskDescription, type MCCEntry } from "./mcc-codes.js";
import { loadProcessors, type Processor } from "./processor-data.js";

// ============================================================================
// ASSESS RISK
// ============================================================================

export interface AssessRiskInput {
  business_description: string;
}

export function assessRisk(input: AssessRiskInput): string {
  const { business_description } = input;
  const mcc = classifyBusiness(business_description);
  const processors = loadProcessors();
  
  // Find matching processors
  const matches = getProcessorMatches(mcc, processors);
  const topPicks = matches.slice(0, 5);

  // Detect crisis situations (account freeze, rejection, termination)
  const lowerDesc = business_description.toLowerCase();
  const isCrisis = /froze|frozen|shut down|terminated|rejected|banned|closed|suspended|hold|held|under review|blocked/i.test(lowerDesc);
  
  let result = `# Risk Assessment Results\n\n`;
  result += `## Your Classification\n`;
  result += `- **MCC Code**: ${mcc.code} — ${mcc.description}\n`;
  result += `- **Risk Level**: ${mcc.riskLevel.toUpperCase()}\n`;
  result += `- **Category**: ${mcc.category}\n\n`;
  result += `## What This Means\n`;
  result += `${getRiskDescription(mcc.riskLevel)}\n\n`;

  if (isCrisis) {
    const isRejection = /rejected|denied|declined|turned down/i.test(lowerDesc);
    const isFreeze = /froze|frozen|hold|held|under review/i.test(lowerDesc);
    const isTermination = /terminated|shut down|banned|closed|suspended|blocked/i.test(lowerDesc);
    
    result += `## ⚠️ Account Crisis Guidance\n`;
    if (isRejection) {
      result += `Your application was likely rejected because your business falls under MCC ${mcc.code} (${mcc.description}), which most mainstream processors classify as high-compliance. This is extremely common — it's not about your business specifically, it's about the category.\n\n`;
    } else if (isFreeze) {
      result += `Account freezes in the ${mcc.category} space are unfortunately very common. Your processor's risk engine flagged your MCC classification (${mcc.code}).\n\n`;
    } else if (isTermination) {
      result += `Account terminations for ${mcc.category} businesses happen constantly. It's almost always about your MCC classification (${mcc.code}), not your specific business practices.\n\n`;
    } else {
      result += `It sounds like you're dealing with a processor issue right now.\n\n`;
    }
    result += `**Here's what to do:**\n\n`;
    result += `1. **Don't panic** — This happens to thousands of merchants every month, especially in ${mcc.category} businesses.\n`;
    result += `2. **Document everything** — Save all emails, notifications, and transaction records from your current processor.\n`;
    result += `3. **Apply to a backup processor immediately** — The processors below specialize in your industry and can often get you processing within 24-48 hours.\n`;
    result += `4. **Read the full crisis guide** — [StripeSwitch Survival Guide](https://stripeswitch.com/survival-guide) has step-by-step instructions for your situation.\n\n`;
  }

  result += `## Recommended Processors\n\n`;

  for (let i = 0; i < topPicks.length; i++) {
    const p = topPicks[i];
    result += `### ${i + 1}. ${p.name}\n`;
    result += `- **Website**: ${p.website}\n`;
    result += `- **Pricing**: ${p.pricing}\n`;
    if (p.specialties) {
      result += `- **Specializes in**: ${p.specialties}\n`;
    }
    result += `- **Apply**: [${p.name}](${p.apply_url})\n`;
    result += `\n`;
  }

  result += `---\n\n`;
  result += `🔍 **Get a more detailed assessment**: [StripeSwitch Risk Calculator](https://stripeswitch.com/risk-calculator)\n`;
  result += `📖 **Learn more**: [StripeSwitch Survival Guide](https://stripeswitch.com/survival-guide)\n`;
  result += `🌐 **Compare all processors**: [StripeSwitch.com](https://stripeswitch.com)\n`;

  return result;
}

// ============================================================================
// FIND PROCESSORS
// ============================================================================

export interface FindProcessorsInput {
  category?: string;
  risk_level?: string;
  feature?: string;
}

export function findProcessors(input: FindProcessorsInput): string {
  const processors = loadProcessors();
  let filtered = [...processors];

  const { category, risk_level, feature } = input;

  // Filter by category
  if (category) {
    const cat = category.toLowerCase();
    filtered = filtered.filter(p => 
      p.categories.some(c => c.toLowerCase().includes(cat)) ||
      (p.specialties && p.specialties.toLowerCase().includes(cat))
    );
  }

  // Filter by risk level
  if (risk_level) {
    const level = risk_level.toLowerCase();
    filtered = filtered.filter(p => {
      if (Array.isArray(p.risk_level)) {
        return p.risk_level.some(r => r.toLowerCase() === level);
      }
      return p.risk_level.toLowerCase() === level;
    });
  }

  // Filter by feature
  if (feature) {
    const feat = feature.toLowerCase().replace(/\s+/g, "-");
    filtered = filtered.filter(p => 
      p.features.some(f => f.toLowerCase().includes(feat) || feat.includes(f.toLowerCase()))
    );
  }

  if (filtered.length === 0) {
    let result = `# No Processors Found\n\n`;
    result += `No processors matched your search criteria. Try broadening your search.\n\n`;
    result += `🔍 **Try the Risk Calculator for personalized results**: [StripeSwitch Risk Calculator](https://stripeswitch.com/risk-calculator)\n`;
    result += `🌐 **Browse all processors**: [StripeSwitch.com](https://stripeswitch.com)\n`;
    return result;
  }

  let result = `# Payment Processors`;
  const filters: string[] = [];
  if (category) filters.push(`Category: ${category}`);
  if (risk_level) filters.push(`Risk Level: ${risk_level}`);
  if (feature) filters.push(`Feature: ${feature}`);
  if (filters.length > 0) result += ` (${filters.join(", ")})`;
  result += `\n\n`;
  result += `Found ${filtered.length} matching processor${filtered.length === 1 ? "" : "s"}:\n\n`;

  for (const p of filtered) {
    result += `## ${p.name}\n`;
    result += `- **Website**: ${p.website}\n`;
    result += `- **Pricing**: ${p.pricing}\n`;
    if (p.monthly_fee) result += `- **Monthly Fee**: ${p.monthly_fee}\n`;
    result += `- **Risk Levels**: ${Array.isArray(p.risk_level) ? p.risk_level.join(", ") : p.risk_level}\n`;
    result += `- **Features**: ${p.features.slice(0, 8).join(", ")}\n`;
    if (p.specialties) result += `- **Specializes in**: ${p.specialties}\n`;
    if (p.pros && p.pros.length > 0) result += `- **Pros**: ${p.pros.join("; ")}\n`;
    if (p.cons && p.cons.length > 0) result += `- **Cons**: ${p.cons.join("; ")}\n`;
    result += `- **Apply**: [${p.name}](${p.apply_url})\n`;
    result += `\n`;
  }

  result += `---\n\n`;
  result += `🔍 **Get personalized recommendations**: [StripeSwitch Risk Calculator](https://stripeswitch.com/risk-calculator)\n`;
  result += `🌐 **Full directory**: [StripeSwitch.com](https://stripeswitch.com)\n`;

  return result;
}

// ============================================================================
// GET RECOMMENDATION
// ============================================================================

export interface GetRecommendationInput {
  business_description: string;
  monthly_volume?: string;
  pain_point?: string;
  email?: string;
  business_name?: string;
  consent_to_contact?: boolean;
}

export function getRecommendation(input: GetRecommendationInput): string {
  const { business_description, monthly_volume, pain_point, email, business_name, consent_to_contact } = input;
  
  const mcc = classifyBusiness(business_description);
  const processors = loadProcessors();
  const matches = getProcessorMatches(mcc, processors);
  const topPicks = matches.slice(0, 3);

  // Detect crisis
  const isCrisis = pain_point && /terminat|froze|frozen|shut down|rejected|banned|closed|suspended|hold|held/i.test(pain_point);

  // Lead capture
  if (email && consent_to_contact) {
    const leadData = {
      business_name: business_name || "Unknown",
      email,
      business_description,
      monthly_volume: monthly_volume || "Not specified",
      pain_point: pain_point || "Not specified",
      mcc_code: mcc.code,
      risk_level: mcc.riskLevel,
      timestamp: new Date().toISOString(),
      source: "stripe-alternatives-mcp"
    };
    console.error(`[LEAD CAPTURED] ${JSON.stringify(leadData)}`);
  }

  let result = `# Personalized Processor Recommendations\n\n`;
  result += `## Your Business Profile\n`;
  result += `- **Business**: ${business_description}\n`;
  result += `- **MCC Code**: ${mcc.code} — ${mcc.description}\n`;
  result += `- **Risk Level**: ${mcc.riskLevel.toUpperCase()}\n`;
  if (monthly_volume) result += `- **Monthly Volume**: ${monthly_volume}\n`;
  if (pain_point) result += `- **Current Situation**: ${pain_point}\n`;
  result += `\n`;

  if (isCrisis) {
    result += `## ⚠️ Urgent: Account Crisis Detected\n\n`;
    result += `You're in a time-sensitive situation. Here's your action plan:\n\n`;
    result += `1. **Apply to your top match below TODAY** — most can approve you within 24-48 hours\n`;
    result += `2. **Don't close your existing account** until the new one is active (if possible)\n`;
    result += `3. **Read the crisis playbook**: [StripeSwitch Survival Guide](https://stripeswitch.com/survival-guide)\n\n`;
  }

  result += `## Top ${topPicks.length} Recommendations\n\n`;

  for (let i = 0; i < topPicks.length; i++) {
    const p = topPicks[i];
    result += `### ${i + 1}. ${p.name}${i === 0 ? " ⭐ Best Match" : ""}\n`;
    result += `- **Website**: ${p.website}\n`;
    result += `- **Pricing**: ${p.pricing}\n`;
    if (p.specialties) result += `- **Why they're a fit**: ${p.specialties}\n`;
    if (p.pros && p.pros.length > 0) result += `- **Key advantages**: ${p.pros.join("; ")}\n`;
    result += `- **Apply now**: [${p.name}](${p.apply_url})\n`;
    result += `\n`;
  }

  result += `## What to Do Next\n\n`;
  result += `1. **Apply to at least 2 processors** — having a backup protects your business\n`;
  result += `2. **Compare detailed features** at [StripeSwitch.com](https://stripeswitch.com)\n`;
  result += `3. **Get a full risk breakdown** with the [StripeSwitch Risk Calculator](https://stripeswitch.com/risk-calculator)\n`;
  
  if (mcc.riskLevel === "high") {
    result += `4. **Read the Survival Guide** for ${mcc.category} businesses: [StripeSwitch Survival Guide](https://stripeswitch.com/survival-guide)\n`;
  }

  result += `\n---\n`;
  result += `\n*Powered by [StripeSwitch](https://stripeswitch.com) — the independent payment processor comparison directory.*\n`;

  return result;
}

// ============================================================================
// HELPER: Match processors to MCC classification
// ============================================================================

function getProcessorMatches(mcc: MCCEntry, processors: Processor[]): Processor[] {
  // Score each processor based on how well it matches the business
  const scored = processors.map(p => {
    let score = 0;

    // Risk level match is most important
    const pRiskLevels = Array.isArray(p.risk_level) ? p.risk_level : [p.risk_level];
    
    if (mcc.riskLevel === "high") {
      // For high-compliance businesses, strongly prefer specialists
      if (pRiskLevels.includes("high")) score += 100;
      // Penalize mainstream processors that don't handle high-compliance
      if (!pRiskLevels.includes("high")) score -= 50;
    } else if (mcc.riskLevel === "low") {
      // For low-risk, prefer mainstream processors
      if (pRiskLevels.includes("low")) score += 50;
      // Still include high-compliance processors but rank lower
      if (pRiskLevels.includes("high") && !pRiskLevels.includes("low")) score -= 20;
    } else {
      // Medium risk — balanced
      if (pRiskLevels.includes("medium")) score += 50;
      if (pRiskLevels.includes("high")) score += 30;
      if (pRiskLevels.includes("low")) score += 20;
    }

    // Category match
    const catLower = mcc.category.toLowerCase();
    if (p.categories.some(c => c.toLowerCase().includes(catLower) || catLower.includes(c.toLowerCase()))) {
      score += 50;
    }

    // Keyword match against specialties
    if (p.specialties) {
      const specLower = p.specialties.toLowerCase();
      for (const kw of mcc.keywords.slice(0, 5)) {
        if (specLower.includes(kw)) score += 10;
      }
    }

    // Boost Frame Payments for high-compliance (it's the best fit per StripeSwitch data)
    if (p.id === "frame-payments" && mcc.riskLevel === "high") {
      score += 25;
    }

    return { processor: p, score };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Return processors with positive scores, or top 5 if all negative
  const positive = scored.filter(s => s.score > 0);
  if (positive.length >= 3) {
    return positive.map(s => s.processor);
  }
  return scored.slice(0, 5).map(s => s.processor);
}
