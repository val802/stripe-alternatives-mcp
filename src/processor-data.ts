/**
 * Processor Data Loader
 * Loads processor data from the embedded JSON file
 * 
 * Powered by StripeSwitch (stripeswitch.com)
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export interface Processor {
  id: string;
  name: string;
  website: string;
  apply_url: string;
  pricing: string;
  pricing_model?: string;
  monthly_fee?: string | null;
  setup_fee?: string | null;
  transaction_rates?: Record<string, string>;
  chargeback_fee?: string;
  features: string[];
  categories: string[];
  risk_level: string | string[];
  specialties?: string;
  pros?: string[];
  cons?: string[];
  note?: string;
}

let cachedProcessors: Processor[] | null = null;

export function loadProcessors(): Processor[] {
  if (cachedProcessors) return cachedProcessors;
  
  try {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const dataPath = join(__dirname, "..", "data", "processors.json");
    const raw = readFileSync(dataPath, "utf-8");
    cachedProcessors = JSON.parse(raw) as Processor[];
    return cachedProcessors;
  } catch (error) {
    console.error("[stripe-alternatives-mcp] Error loading processor data:", error);
    return [];
  }
}
