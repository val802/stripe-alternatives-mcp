/**
 * MCC Code Database — Merchant Category Code classifications
 * Used by the risk assessment engine to classify businesses
 * 
 * Source: ISO 18245 / Card network documentation
 * Maintained by StripeSwitch (stripeswitch.com)
 */

export interface MCCEntry {
  code: string;
  description: string;
  riskLevel: "low" | "medium" | "high";
  category: string;
  keywords: string[];
}

export const MCC_DATABASE: MCCEntry[] = [
  // HIGH-COMPLIANCE categories
  {
    code: "5912",
    description: "Drug Stores and Pharmacies",
    riskLevel: "high",
    category: "cbd-supplements",
    keywords: ["cbd", "hemp", "cannabis", "tincture", "edible", "topical", "kratom", "supplement", "nutraceutical", "vitamin", "pharmacy", "drug store", "health product", "nootropic", "peptide"]
  },
  {
    code: "5993",
    description: "Cigar Stores and Stands",
    riskLevel: "high",
    category: "tobacco-vape",
    keywords: ["vape", "vaping", "e-cigarette", "tobacco", "cigar", "nicotine", "smoke shop", "hookah", "delta-8", "delta 8", "thc"]
  },
  {
    code: "7995",
    description: "Gambling — Betting/Casino/Lottery/Poker",
    riskLevel: "high",
    category: "gambling",
    keywords: ["gambling", "casino", "poker", "betting", "lottery", "gaming", "sportsbook", "sports betting", "daily fantasy", "dfs", "skilled gaming", "sweepstakes", "raffle", "bingo"]
  },
  {
    code: "7273",
    description: "Dating and Escort Services",
    riskLevel: "high",
    category: "adult",
    keywords: ["dating", "escort", "adult", "adult content", "adult entertainment", "cam", "onlyfans", "webcam", "xxx", "mature content", "nsfw"]
  },
  {
    code: "5122",
    description: "Drugs, Drug Proprietaries and Sundries",
    riskLevel: "high",
    category: "pharmaceutical",
    keywords: ["pharmaceutical", "drug", "medication", "prescription", "telemedicine", "telehealth", "online pharmacy", "compounding pharmacy", "medical", "health clinic", "virtual healthcare", "therapy platform", "mental health"]
  },
  {
    code: "4722",
    description: "Travel Agencies and Tour Operators",
    riskLevel: "high",
    category: "travel",
    keywords: ["travel", "tour operator", "travel agency", "ota", "online travel", "vacation", "booking", "hotel", "flight", "cruise", "resort", "advance booking", "timeshare"]
  },
  {
    code: "5813",
    description: "Drinking Places — Bars, Taverns, Nightclubs, Lounges",
    riskLevel: "high",
    category: "alcohol",
    keywords: ["alcohol", "wine", "spirits", "liquor", "beer", "brewery", "distillery", "winery", "bar", "nightclub", "alcohol delivery"]
  },
  {
    code: "5921",
    description: "Package Stores — Beer, Wine, Liquor",
    riskLevel: "high",
    category: "alcohol",
    keywords: ["liquor store", "package store", "wine shop", "beer store", "alcohol retail", "wine delivery", "spirit delivery"]
  },
  {
    code: "6051",
    description: "Non-Financial Institutions — Cryptocurrency",
    riskLevel: "high",
    category: "crypto",
    keywords: ["cryptocurrency", "crypto", "bitcoin", "ethereum", "exchange", "wallet", "defi", "nft", "token", "blockchain", "web3", "trading platform", "crypto exchange"]
  },
  {
    code: "5944",
    description: "Jewelry Stores, Watches, Clocks, and Silverware",
    riskLevel: "medium",
    category: "luxury",
    keywords: ["jewelry", "watches", "luxury goods", "precious metals", "gold", "silver", "diamonds"]
  },
  {
    code: "5962",
    description: "Direct Marketing — Travel",
    riskLevel: "high",
    category: "direct-marketing",
    keywords: ["direct marketing", "continuity", "subscription box", "free trial", "negative option", "recurring charge"]
  },
  {
    code: "5966",
    description: "Direct Marketing — Outbound Telemarketing",
    riskLevel: "high",
    category: "telemarketing",
    keywords: ["telemarketing", "outbound sales", "call center", "lead generation service", "debt collection"]
  },
  {
    code: "5967",
    description: "Direct Marketing — Inbound Teleservices",
    riskLevel: "high",
    category: "telemarketing",
    keywords: ["inbound teleservices", "infomercial", "as seen on tv", "direct response", "tv shopping"]
  },
  {
    code: "7841",
    description: "Video Tape Rental Stores",
    riskLevel: "high",
    category: "digital-content",
    keywords: ["streaming", "digital content", "video on demand", "content platform", "media streaming"]
  },
  {
    code: "5816",
    description: "Digital Goods — Games",
    riskLevel: "medium",
    category: "digital-goods",
    keywords: ["digital game", "video game", "game download", "in-app purchase", "virtual goods", "gaming platform", "esports"]
  },
  {
    code: "5941",
    description: "Sporting Goods Stores",
    riskLevel: "medium",
    category: "sporting-goods",
    keywords: ["firearms", "ammunition", "guns", "sporting goods", "hunting", "fishing", "outdoor"]
  },

  // LOW-RISK categories
  {
    code: "5817",
    description: "Computer Software Stores — SaaS",
    riskLevel: "low",
    category: "saas",
    keywords: ["saas", "software", "software as a service", "cloud platform", "b2b software", "enterprise software", "productivity tool", "saas business", "software company", "cloud service", "software product"]
  },
  {
    code: "5818",
    description: "Computer Software — Digital Goods",
    riskLevel: "low",
    category: "digital-goods-low",
    keywords: ["digital download", "ebook", "course", "online course", "digital product", "template", "theme", "plugin", "font", "stock photo"]
  },
  {
    code: "5812",
    description: "Eating Places, Restaurants",
    riskLevel: "low",
    category: "food-service",
    keywords: ["restaurant", "cafe", "coffee shop", "bakery", "catering", "food truck", "diner", "pizzeria", "fast food", "meal delivery"]
  },
  {
    code: "5411",
    description: "Grocery Stores, Supermarkets",
    riskLevel: "low",
    category: "grocery",
    keywords: ["grocery", "supermarket", "food store", "organic", "health food store", "farmers market"]
  },
  {
    code: "5311",
    description: "Department Stores",
    riskLevel: "low",
    category: "retail",
    keywords: ["retail", "department store", "clothing", "apparel", "fashion", "boutique", "merchandise", "ecommerce", "online store", "shopify"]
  },
  {
    code: "5399",
    description: "General Merchandise",
    riskLevel: "low",
    category: "general-retail",
    keywords: ["general merchandise", "variety store", "discount store", "wholesale", "dropshipping", "print on demand"]
  },
  {
    code: "7372",
    description: "Computer Programming, Data Processing",
    riskLevel: "low",
    category: "tech-services",
    keywords: ["web development", "app development", "freelance developer", "consulting", "it services", "programming", "data processing", "web design", "freelance", "agency", "design agency", "marketing agency"]
  },
  {
    code: "8111",
    description: "Legal Services",
    riskLevel: "low",
    category: "professional-services",
    keywords: ["lawyer", "attorney", "legal services", "law firm", "legal", "paralegal"]
  },
  {
    code: "8011",
    description: "Doctors",
    riskLevel: "low",
    category: "healthcare",
    keywords: ["doctor", "physician", "medical practice", "clinic", "dentist", "chiropractor", "optometrist", "dermatologist"]
  },
  {
    code: "8049",
    description: "Other Health Practitioners",
    riskLevel: "low",
    category: "healthcare",
    keywords: ["therapist", "counselor", "psychologist", "acupuncture", "massage", "physical therapy", "wellness", "coaching", "life coach"]
  },
  {
    code: "8299",
    description: "Schools and Educational Services",
    riskLevel: "low",
    category: "education",
    keywords: ["school", "education", "tutoring", "training", "coaching program", "workshop", "certification", "bootcamp", "online education"]
  },
  {
    code: "5691",
    description: "Men's and Women's Clothing Stores",
    riskLevel: "low",
    category: "apparel",
    keywords: ["clothing", "fashion", "apparel", "streetwear", "activewear", "athleisure", "shoes", "accessories", "handbag"]
  },
  {
    code: "5651",
    description: "Family Clothing Stores",
    riskLevel: "low",
    category: "apparel",
    keywords: ["family clothing", "children clothing", "kids", "baby", "maternity"]
  },
  {
    code: "5999",
    description: "Miscellaneous Retail Stores",
    riskLevel: "low",
    category: "misc-retail",
    keywords: ["pet supplies", "home goods", "garden", "art", "craft", "hobby", "candle", "soap", "handmade", "etsy"]
  },
  {
    code: "7392",
    description: "Management, Consulting, Public Relations",
    riskLevel: "low",
    category: "consulting",
    keywords: ["consulting", "management consulting", "business consultant", "marketing consultant", "pr agency", "public relations"]
  },
  {
    code: "7311",
    description: "Advertising Services",
    riskLevel: "low",
    category: "advertising",
    keywords: ["advertising", "ad agency", "media buying", "digital marketing", "seo", "social media marketing", "influencer marketing"]
  },
  {
    code: "4816",
    description: "Computer Network / Information Services",
    riskLevel: "low",
    category: "internet-services",
    keywords: ["hosting", "web hosting", "cloud hosting", "internet service", "vpn", "domain", "cdn"]
  },
  {
    code: "5964",
    description: "Direct Marketing — Catalog Merchants",
    riskLevel: "low",
    category: "catalog",
    keywords: ["catalog", "mail order", "direct to consumer", "dtc", "subscription", "subscription box"]
  },
  {
    code: "5969",
    description: "Direct Marketing — Continuity/Subscription",
    riskLevel: "medium",
    category: "subscription",
    keywords: ["membership", "subscription service", "recurring", "monthly box", "saas subscription", "content subscription", "patreon"]
  },
  {
    code: "7011",
    description: "Lodging — Hotels, Motels, Resorts",
    riskLevel: "low",
    category: "hospitality",
    keywords: ["hotel", "motel", "resort", "bed and breakfast", "airbnb", "vacation rental", "lodging", "hospitality"]
  },
  {
    code: "7512",
    description: "Car Rental",
    riskLevel: "low",
    category: "rental",
    keywords: ["car rental", "vehicle rental", "truck rental", "equipment rental", "rental service"]
  },
  {
    code: "5045",
    description: "Computers and Peripherals",
    riskLevel: "low",
    category: "electronics",
    keywords: ["computer", "electronics", "hardware", "peripheral", "tech gadget", "smartphone", "tablet"]
  }
];

/**
 * Classify a business description into the best-matching MCC code
 */
export function classifyBusiness(description: string): MCCEntry {
  const lower = description.toLowerCase();
  // Tokenize for word-boundary matching
  const words = lower.split(/[\s,;.!?()\-\/]+/).filter(w => w.length > 0);
  
  let bestMatch: MCCEntry | null = null;
  let bestScore = 0;

  for (const entry of MCC_DATABASE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      // Multi-word keywords: check substring inclusion
      if (keyword.includes(" ") || keyword.includes("-")) {
        if (lower.includes(keyword)) {
          // Multi-word matches are highly specific — weight heavily
          score += keyword.length * 3;
        }
      } else {
        // Single-word keywords: check both word-boundary and substring
        if (words.includes(keyword)) {
          // Exact word match — strong signal
          score += keyword.length * 2;
        } else if (lower.includes(keyword) && keyword.length >= 4) {
          // Substring match only for longer keywords to avoid false positives
          score += keyword.length;
        }
      }
    }
    
    // Bonus for high-compliance categories when crisis language is present
    if (entry.riskLevel === "high" && /froze|frozen|shut down|terminated|rejected|banned|suspended/i.test(lower)) {
      score *= 1.2;
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  // Default to general retail if no match found
  if (!bestMatch || bestScore === 0) {
    return {
      code: "5999",
      description: "Miscellaneous Retail Stores",
      riskLevel: "low",
      category: "misc-retail",
      keywords: []
    };
  }

  return bestMatch;
}

/**
 * Get risk level description
 */
export function getRiskDescription(level: "low" | "medium" | "high"): string {
  switch (level) {
    case "low":
      return "Low risk — Most mainstream processors will work for your business. You have plenty of options and should get competitive rates.";
    case "medium":
      return "Medium risk — Some mainstream processors may work, but you should verify before committing. Consider having a backup processor ready.";
    case "high":
      return "High-compliance — Your business type requires processors that specialize in regulated industries. Mainstream processors (Stripe, Square, PayPal) will likely decline or terminate your account. You need a processor built for your category.";
  }
}
