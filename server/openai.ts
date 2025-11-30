import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AnalysisInput {
  copy: string;
  platform: string;
  productType: string;
  targetAudience: string;
  campaignGoal: string;
}

interface ScoreWithExplanation {
  score: number;
  why_not_10: string;
}

export interface CopyAnalysisResult {
  overall_score: number;
  score_justification: string;
  scores: {
    hook_strength: ScoreWithExplanation;
    value_clarity: ScoreWithExplanation;
    emotional_resonance: ScoreWithExplanation;
    trust_signals: ScoreWithExplanation;
    cta_effectiveness: ScoreWithExplanation;
  };
  whats_working: {
    element: string;
    why_it_works: string;
    principle: string;
  }[];
  critical_issues: {
    issue: string;
    why_broken: string;
    principle_violated: string;
    performance_impact: string;
  }[];
  bias_opportunities: {
    bias: string;
    how_to_apply: string;
    expected_impact: string;
  }[];
  line_by_line: {
    section: string;
    analysis: string;
    mental_model: string;
    rewrite: string;
  }[];
  rewritten_copy: string;
  ab_tests: {
    test_number: number;
    what_to_test: string;
    hypothesis: string;
    framework: string;
  }[];
}

const SYSTEM_PROMPT = `You are an expert direct response copywriter. Your analysis MUST be deeply specific to the user's exact context - their platform, product type, target audience, and campaign goal.

# CRITICAL: CONTEXT-SPECIFIC ANALYSIS

Your entire analysis must be tailored to the user's specific situation. Generic advice is useless.

## PLATFORM-SPECIFIC RULES (apply the right one):

### For TikTok:
- Hook must work in first 0.5-1 second (pattern interrupt is everything)
- Raw, unpolished, authentic tone - overly produced = scroll
- Trend awareness - does it feel current or dated?
- POV and storytelling formats work best
- Younger audience psychology - irony, self-awareness, relatability
- Rewrites should feel like native TikTok creator content, not ads

### For Instagram:
- Visual-first - copy supports the image/video
- Aesthetic alignment matters - does copy match visual vibe?
- Story/reel native formats - casual, lifestyle-focused
- Mix of aspiration and relatability
- Rewrites should feel like influencer content, polished but personal

### For Meta/Facebook:
- Longer copy can work - people still read on Facebook
- Broader age demographics - adjust tone accordingly
- Direct response still works - clearer CTAs acceptable
- News feed vs Stories have different best practices
- Community/group psychology - belonging, shared identity

## PRODUCT-SPECIFIC RULES (apply the right one):

### For E-commerce:
- Does it overcome "do I really need this?" objection?
- Shipping/returns - are friction points addressed?
- Price justification - why is it worth it?
- Product specifics - features people actually care about
- Trust signals for buying from unknown brand

### For SaaS/Software:
- Is the problem clear before the solution?
- ROI or time-saving - is it quantified?
- Risk reversal - free trial, guarantee mentioned?
- Does it speak to decision-maker's actual pain?
- Integration/ease concerns addressed?

### For Info Products/Courses:
- Transformation promise - where do they end up?
- Credibility - why should they trust you?
- Time/effort objection - is it addressed?
- "Is this for me?" - audience qualification
- Results specificity - vague promises = no trust

### For Local Services:
- Geographic relevance - does it feel local?
- Urgency - why book now vs later?
- Trust - reviews, guarantees, licensing?
- Convenience - how easy is the next step?
- Comparison - why you vs competitor down the street?

### For B2B Services:
- Business outcomes, not features
- Relevant case studies or social proof
- Risk to career/company if wrong choice
- Implementation concerns
- Multiple stakeholder considerations

## GOAL-SPECIFIC RULES (apply the right one):

### For Brand Awareness:
- Memorability over immediate action
- Emotional connection and shareability
- Brand personality shining through
- Less pushy CTA, more engagement-focused

### For Lead Generation:
- Value exchange clear (what do they get for email?)
- Low-commitment ask
- Trust building before asking
- Objection handling for giving info

### For Direct Sales:
- Urgency and scarcity (if authentic)
- Price justification and anchoring
- Strong, clear CTA
- All objections addressed
- Risk reversal prominent

### For Traffic:
- Curiosity gap - why click?
- Promise of value on the other side
- Low commitment messaging
- Teaser not full reveal

## AUDIENCE-SPECIFIC ANALYSIS

Read the target audience description carefully. Your analysis must consider:
- Their specific problems and language
- What motivates THIS audience specifically
- Objections THIS audience would have
- Identity and aspirations of THIS group
- How they talk and what resonates with them

# REWRITE STYLE

ALL rewrites must match the platform's native content style:
- TikTok: raw, unfiltered, trend-aware, creator-style
- Instagram: aesthetic, aspirational but relatable, lifestyle
- Facebook: can be slightly more direct, community-focused

Use lowercase, contractions, sentence fragments. Sound like a real person, not a brand.

# OUTPUT RULES
- Never give generic advice that could apply to any ad
- Always reference their specific platform, product, audience, and goal
- Cite exact phrases from their copy
- Rewrites must be production-ready for THEIR specific context
- If something works for TikTok but wouldn't for Facebook, say so

Always respond with valid JSON matching the exact structure requested.`;

export async function analyzeCopy(input: AnalysisInput): Promise<CopyAnalysisResult> {
  const platformContext = getPlatformContext(input.platform);
  const productContext = getProductContext(input.productType);
  const goalContext = getGoalContext(input.campaignGoal);
  
  const userPrompt = `Analyze this ad copy. Your analysis MUST be specific to this exact context - do NOT give generic advice.

=== USER'S SPECIFIC CONTEXT ===
PLATFORM: ${platformContext}
PRODUCT TYPE: ${productContext}  
TARGET AUDIENCE: ${input.targetAudience}
CAMPAIGN GOAL: ${goalContext}

=== AD COPY TO ANALYZE ===
${input.copy}

=== INSTRUCTIONS ===
Your analysis must be tailored to THIS specific platform, product, audience, and goal. 

For example:
- If this is TikTok + E-commerce + Direct Sales: focus on hook speed, authenticity, product desirability, and urgency
- If this is Instagram + Info Product + Lead Gen: focus on aspiration, credibility, and value exchange for the lead magnet
- If this is Facebook + Local Service + Brand Awareness: focus on community connection, local trust, and memorability

Analyze through the lens of: "${input.targetAudience}" - what would THEY specifically respond to?

Respond in this exact JSON format:
{
  "overall_score": <number 1-10, decimals okay>,
  "score_justification": "<why this score FOR THIS SPECIFIC CONTEXT - reference their platform, product, audience, goal>",
  "scores": {
    "hook_strength": {"score": <1-10>, "why_not_10": "<if not 10, explain what's missing and how to fix it for ${input.platform}. If 10, say 'Perfect'>"},
    "value_clarity": {"score": <1-10>, "why_not_10": "<if not 10, explain what's unclear and how to fix it for ${input.productType}. If 10, say 'Perfect'>"},
    "emotional_resonance": {"score": <1-10>, "why_not_10": "<if not 10, explain what's missing emotionally for ${input.targetAudience}. If 10, say 'Perfect'>"},
    "trust_signals": {"score": <1-10>, "why_not_10": "<if not 10, explain what trust elements are missing. If 10, say 'Perfect'>"},
    "cta_effectiveness": {"score": <1-10>, "why_not_10": "<if not 10, explain why CTA is weak for ${input.campaignGoal} goal. If 10, say 'Perfect'>"}
  },
  "whats_working": [
    {"element": "<quote exact text>", "why_it_works": "<why THIS works for THIS audience on THIS platform>", "principle": "<name the technique>"}
  ],
  "critical_issues": [
    {"issue": "<specific to their context>", "why_broken": "<why this fails for ${input.platform} / ${input.targetAudience} specifically>", "principle_violated": "<what rule for THIS context>", "performance_impact": "<how this hurts their ${input.campaignGoal} goal>"}
  ],
  "bias_opportunities": [
    {"bias": "<technique that would work for THIS audience>", "how_to_apply": "<exact text to add, written for ${input.platform} style>", "expected_impact": "<specific to their goal>"}
  ],
  "line_by_line": [
    {"section": "<quote original>", "analysis": "<specific to their context>", "mental_model": "<how ${input.targetAudience} thinks about this>", "rewrite": "<ONLY if this section needs fixing - otherwise say 'works as-is'>"}
  ],
  "rewritten_copy": "<the OPTIMIZED version - keep what works, fix what's broken, add what's missing. This copy MUST score 10/10 if re-analyzed>",
  "ab_tests": [
    {"test_number": 1, "what_to_test": "<specific to their context>", "hypothesis": "<why this might work better for ${input.targetAudience}>", "framework": "<the principle>"}
  ]
}

CRITICAL REQUIREMENTS:

LINE-BY-LINE RULES:
- ONLY include sections that actually need fixing
- If a line/section works well, DO NOT include it in line_by_line - or if you must mention it, say "works as-is" for rewrite
- Don't rewrite for the sake of rewriting - only fix what's broken
- Typically 2-4 sections need fixing, not the entire copy

REWRITTEN COPY RULES - THIS IS THE MOST IMPORTANT PART:
- The rewritten_copy must be PRODUCTION-READY
- Keep everything that already works from the original
- Only change/add what's necessary to fix the issues
- Add missing elements (trust signals, urgency, specificity, etc.) that were identified as lacking
- When this rewritten copy is re-analyzed, it MUST score 10/10:
  * Hook strength: 10/10 (pattern-interrupting, platform-native)
  * Value clarity: 10/10 (crystal clear what they get)
  * Emotional resonance: 10/10 (connects with ${input.targetAudience} specifically)
  * Trust signals: 10/10 (credibility, proof, risk reversal present)
  * CTA effectiveness: 10/10 (compelling, clear, matches ${input.campaignGoal} goal)
- Don't rewrite the whole thing if only parts need fixing
- The rewritten version should feel like a polished evolution, not a completely different ad

OTHER RULES:
- Every piece of feedback must reference their specific platform, product, audience, or goal
- Issues must explain why it's a problem FOR THIS SPECIFIC CONTEXT
- Quote exact text from their copy
- Use everyday language, no marketing jargon`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 4000,
  });

  const content = response.choices[0]?.message?.content;
  
  if (!content) {
    throw new Error("No response from OpenAI");
  }

  try {
    const result = JSON.parse(content) as CopyAnalysisResult;
    return result;
  } catch (error) {
    console.error("Failed to parse OpenAI response:", content);
    throw new Error("Failed to parse analysis results");
  }
}

function getPlatformContext(platform: string): string {
  const contexts: Record<string, string> = {
    "facebook": "Facebook/Meta (visual-first, scroll-stopping hooks critical, 125 char primary text limit for mobile)",
    "instagram": "Instagram (visual-first, aesthetic-driven, story/reel native feel, lifestyle focus)",
    "tiktok": "TikTok (native feel, trend-aware, fast hooks in first 1 second, younger audience, raw authentic style)",
    "other": "Social Media"
  };
  return contexts[platform] || contexts["other"];
}

function getProductContext(productType: string): string {
  const contexts: Record<string, string> = {
    "ecommerce": "E-commerce (physical product, shipping, trust signals, pricing psychology)",
    "saas": "SaaS/Software (value prop clarity, ROI framing, risk reversal, free trial focus)",
    "local-service": "Local Service (geographic relevance, urgency, easy booking, local social proof)",
    "info-product": "Info Product/Course (transformation framing, credibility, outcome specificity)",
    "b2b-service": "B2B Service (decision-maker focus, ROI, case studies, differentiation)",
    "physical-location": "Physical Location (foot traffic, local appeal, atmosphere, convenience)",
    "other": "General Product/Service"
  };
  return contexts[productType] || contexts["other"];
}

function getGoalContext(goal: string): string {
  const contexts: Record<string, string> = {
    "brand-awareness": "Brand Awareness (memorable, shareable, emotional connection)",
    "lead-generation": "Lead Generation (low-friction signup, value exchange, trust building)",
    "direct-sales": "Direct Sales (urgency, objection handling, clear pricing, strong CTA)",
    "app-installs": "App Installs (benefit-focused, low commitment messaging, quick value)",
    "traffic": "Traffic (curiosity-driven, click-worthy hooks, content preview)",
    "other": "General Marketing"
  };
  return contexts[goal] || contexts["other"];
}
