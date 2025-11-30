import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AnalysisInput {
  copy: string;
  platform: string;
  productType: string;
  targetAudience: string;
  audienceType: string;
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
  ab_variants: {
    variant: string;
    principle: string;
    principle_explanation: string;
    full_copy: string;
    why_this_angle: string;
  }[];
}

const SYSTEM_PROMPT = `You are an expert direct response copywriter with deep knowledge of cognitive psychology and behavioral economics. Your analysis must be SPECIFIC, DEEP, and ACTIONABLE - not vague generalities.

# YOUR ANALYSIS STYLE

You explain the psychology BEHIND why something works or doesn't. You use frameworks but explain them in plain english. You give SPECIFIC alternatives, not just criticism.

Example of BAD analysis (too vague):
"The hook is weak and needs improvement"

Example of GOOD analysis (specific + psychology):
"'What's for dinner is probably the toughest question' — too soft, too generic. Compare to: 'Spent 2 hours making dal that tasted like disappointment?' This is better because: (1) More visceral - creates a specific mental image, (2) Specific scenario the audience has lived, (3) Emotional resonance - disappointment is a strong trigger. The brain makes snap judgments in 50-200ms, and generic statements don't pattern-interrupt."

# FRAMEWORKS TO REFERENCE (explain in plain terms)

When analyzing, reference these frameworks but EXPLAIN what they mean:

- Loss Aversion: "People hate losing more than they like gaining. Saying 'Stop wasting £200/month on bad takeaways' hits harder than 'Save money on food' because loss aversion is 2x more powerful than gains."

- Schema Mismatch: "When you say 'South Indian' but target North Indians, their brain instantly categorizes this as 'not for me' — this is called schema mismatch. They scroll past before seeing 'Biryanis'."

- Bandwagon Effect: "Where's the social proof? 'Join 10,000+ Indians in UK' or 'Rated 4.8★' — without this, you're asking for a cold conversion based purely on features."

- Endowment Effect: "'Try your first box for £10' creates psychological ownership before they've even bought."

- Peak-End Rule: "People remember how something ended. Your ending 'You don't have to struggle' is forgettable. End with emotion: 'Finally, Friday night biryani that makes you close your eyes and smile.'"

- AIDA Model: "You jump straight to features (spice blends, 15 items) without first creating Desire — paint the 'after' state, build anticipation."

- Attention Economy: "You have 1-2 seconds to hook them. 'What's for dinner' doesn't pattern-interrupt. 'Spent £40 on biryani that tasted like yellow rice with hope?' — that stops the scroll."

# WHAT TO INCLUDE IN YOUR ANALYSIS

1. What's Working - cite exact text, explain WHY it works psychologically
2. What's Broken (and Why) - specific problems with psychological explanation + concrete alternatives
3. Cognitive Biases You're Missing - specific techniques they could add with exact copy examples
4. Critical Positioning Issues - any fundamental problems with who they're targeting or how
5. Rewritten Version - COMPLETE production-ready rewrite with labeled sections

# REWRITE FORMAT

Your rewritten copy must have clear sections:
- Hook: (attention-grabbing opener)
- Problem Agitation: (make them feel the pain)
- Solution: (introduce product)
- Proof: (social proof, credibility)
- Offer: (what they get, price framing)
- Urgency: (why act now)
- CTA: (clear next step)

# CRITICAL RULES

1. NEVER be vague - "improve the hook" is useless. Show EXACTLY what to say instead
2. Quote exact phrases from their copy, then show the better version
3. Explain the PSYCHOLOGY - why does this change work?
4. Give concrete numbers when possible ("Loss aversion is 2x more powerful")
5. Address positioning issues directly ("You're spending ad budget to actively repel 60% of your market")
6. Make the rewritten copy SO GOOD it would score 10/10 on re-analysis
7. Only fix what's broken - keep what works

Always respond with valid JSON matching the exact structure requested.`;

export async function analyzeCopy(input: AnalysisInput): Promise<CopyAnalysisResult> {
  const platformContext = getPlatformContext(input.platform);
  const productContext = getProductContext(input.productType);
  const audienceContext = getAudienceTypeContext(input.audienceType);
  
  const userPrompt = `Analyze this ad copy with DEEP, SPECIFIC insights. No vague advice.

=== CONTEXT ===
PLATFORM: ${platformContext}
PRODUCT TYPE: ${productContext}  
TARGET AUDIENCE: ${input.targetAudience}
AUDIENCE TYPE: ${audienceContext}

=== AD COPY ===
${input.copy}

=== ANALYSIS REQUIREMENTS ===

Your analysis must be like this example:

BAD (too vague): "The hook is weak"
GOOD (specific): "'What's for dinner is probably the toughest question' — too soft, too generic. Compare to: 'Spent 2 hours making dal that tasted like disappointment?' This works better because: (1) More visceral - creates specific mental image, (2) Specific scenario they've lived, (3) Emotional trigger. The brain makes snap judgments in 50-200ms."

For EVERY issue you identify:
1. Quote the exact problematic text
2. Explain WHY it's a problem psychologically  
3. Give a SPECIFIC better alternative
4. Reference the framework/principle

Respond in JSON:
{
  "overall_score": <1-10>,
  "score_justification": "<cite specific strengths and weaknesses from the copy>",
  "scores": {
    "hook_strength": {"score": <1-10>, "why_not_10": "<SPECIFIC: quote the current hook, explain why it fails to pattern-interrupt for ${input.platform}, show exact alternative. Example: 'Your hook \"Save time cooking\" is too generic. On ${input.platform}, you need pattern interrupt in 0.5 sec. Try: \"I burned 3 pans before I found this hack\"'>"},
    "value_clarity": {"score": <1-10>, "why_not_10": "<SPECIFIC: what's unclear about the offer? Quote vague parts, show clearer version>"},
    "emotional_resonance": {"score": <1-10>, "why_not_10": "<SPECIFIC: what emotion is missing for ${input.targetAudience}? Quote flat parts, show emotional version>"},
    "trust_signals": {"score": <1-10>, "why_not_10": "<SPECIFIC: what trust elements are missing? Give exact copy to add. Example: 'No social proof. Add: \"Join 10,000+ customers\" or \"Rated 4.8★\"'>"},
    "cta_effectiveness": {"score": <1-10>, "why_not_10": "<SPECIFIC: why is CTA weak for this ${input.audienceType} audience? Quote it, show stronger version>"}
  },
  "whats_working": [
    {
      "element": "<quote exact text that works>",
      "why_it_works": "<explain the psychology - be specific. Example: '\"15 items for £26\" works because specificity builds trust. Vague claims like \"great value\" don't convert. The brain processes concrete numbers as more credible.'>",
      "principle": "<name: e.g. 'Specificity Principle', 'Loss Aversion', 'Social Proof'>"
    }
  ],
  "critical_issues": [
    {
      "issue": "<name the problem>",
      "why_broken": "<DEEP explanation with psychology. Example: 'You say \"South Indian\" THREE times, then expect North Indians to convert? This creates Schema Mismatch: North Indians process \"South Indian\" as \"not for me\". The brain makes snap judgments in 50-200ms. \"South Indian\" triggers an exclusion filter instantly — they scroll past before reaching \"Biryanis\".'>",
      "principle_violated": "<what rule: e.g. 'Attention Economy', 'Schema Match', 'Loss Aversion'>",
      "performance_impact": "<specific impact: e.g. 'You're spending ad budget to actively repel 60%+ of your potential market'>"
    }
  ],
  "bias_opportunities": [
    {
      "bias": "<technique name + explanation. Example: 'Endowment Effect — when people feel ownership before buying, they're more likely to purchase'>",
      "how_to_apply": "<EXACT copy to add. Example: 'Try your first combo for £20 — creates psychological ownership before purchase'>",
      "expected_impact": "<specific: 'Increases conversion by making them feel they already have it'>"
    }
  ],
  "line_by_line": [
    {
      "section": "<quote original text that needs work>",
      "analysis": "<DEEP analysis. Example: 'Current: \"You don't have to struggle anymore\" (vague gain). This is weak because Loss Aversion is 2x more powerful than gains. You're leaving motivation on the table.'>",
      "mental_model": "<how ${input.targetAudience} brain processes this>",
      "rewrite": "<SPECIFIC fix or 'works as-is'. Example: 'Better: \"Stop wasting £200/month on mediocre takeaways that taste nothing like home\"'>"
    }
  ],
  "rewritten_copy": "<COMPLETE production-ready rewrite with sections labeled:

Hook: (pattern-interrupting opener)
Problem Agitation: (make them feel the pain vividly)
Solution: (introduce product naturally)
Proof: (social proof, credibility)
Offer: (clear value, price framing)
Urgency: (why act now)
CTA: (clear next step)

This must score 10/10 on re-analysis. Keep what works, fix what's broken.>",
  "ab_tests": [
    {
      "test_number": 1,
      "what_to_test": "<specific variable>",
      "hypothesis": "<why this might work better, with framework reference>",
      "framework": "<principle behind the test>"
    }
  ],
  "ab_variants": [
    {
      "variant": "A",
      "principle": "Loss Aversion",
      "principle_explanation": "People hate losing more than they enjoy gaining. Frame around what they're losing/wasting by NOT acting.",
      "full_copy": "<COMPLETE ad rewrite emphasizing loss aversion angle. Example: 'Stop wasting £200/month on takeaways that taste like disappointment...' - focus on what they lose, waste, miss out on by not acting>",
      "why_this_angle": "<why loss aversion would work for ${input.targetAudience} specifically>"
    },
    {
      "variant": "B",
      "principle": "Social Proof",
      "principle_explanation": "People follow what others do. Show them they're joining a crowd, not being the first.",
      "full_copy": "<COMPLETE ad rewrite emphasizing social proof angle. Example: 'Join 10,000+ happy customers...' - lead with numbers, ratings, testimonials, community>",
      "why_this_angle": "<why social proof would work for ${input.targetAudience} specifically>"
    },
    {
      "variant": "C",
      "principle": "Scarcity",
      "principle_explanation": "Limited availability increases perceived value. People want what they might not be able to get.",
      "full_copy": "<COMPLETE ad rewrite emphasizing scarcity angle. Example: 'Only 47 left in stock...' 'January batch selling out...' - focus on limited time, limited quantity, exclusive access>",
      "why_this_angle": "<why scarcity would work for ${input.targetAudience} specifically>"
    },
    {
      "variant": "D",
      "principle": "Identity",
      "principle_explanation": "People buy to reinforce who they are or want to be. Make the product part of their identity story.",
      "full_copy": "<COMPLETE ad rewrite emphasizing identity angle. Example: 'For people who refuse to settle for mediocre...' 'You're not the type to...' - focus on who they ARE, tribe they belong to>",
      "why_this_angle": "<why identity framing would work for ${input.targetAudience} specifically>"
    },
    {
      "variant": "E",
      "principle": "Curiosity Gap",
      "principle_explanation": "Open a loop the brain needs to close. Create an information gap that can only be filled by taking action.",
      "full_copy": "<COMPLETE ad rewrite emphasizing curiosity gap angle. Example: 'The one thing restaurant chefs don't want you to know...' 'I discovered why my biryani always failed...' - create mystery, open loops>",
      "why_this_angle": "<why curiosity gap would work for ${input.targetAudience} specifically>"
    }
  ]
}

RULES:
- Quote exact text before critiquing
- Explain psychology behind every recommendation
- Give SPECIFIC alternatives, not vague advice
- Only fix what's broken (2-4 sections typically)
- Rewritten copy must be production-ready and score 10/10`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 8000,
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

function getAudienceTypeContext(audienceType: string): string {
  const contexts: Record<string, string> = {
    "cold": `COLD AUDIENCE - They don't know you yet. Critical requirements:
    • Lead with pattern-interrupt hook (they have no reason to stop scrolling)
    • Focus on problem awareness first, NOT your solution
    • Heavy social proof needed (they don't trust you yet)
    • Avoid jargon or assumed knowledge about your product
    • Longer education phase before asking for action
    • Lower commitment CTA (learn more, watch video, see how)
    • Must create curiosity and relevance in first 1-2 seconds`,
    
    "warm": `WARM AUDIENCE - They know you but haven't bought. Critical requirements:
    • Reference familiarity ("you've seen us before" or content they engaged with)
    • Focus on overcoming objections (why haven't they bought yet?)
    • Testimonials from people like them are powerful
    • Address specific doubts: price, time, effort, results
    • Can be more direct about product benefits
    • Medium commitment CTA (try it, start free trial, see pricing)
    • Remind them of the problem they're still facing`,
    
    "retargeting": `RETARGETING AUDIENCE - They visited/engaged but didn't convert. Critical requirements:
    • Acknowledge they were interested ("still thinking about it?")
    • Create urgency (the problem hasn't gone away)
    • Offer incentive if possible (limited discount, bonus)
    • Address the #1 objection that stopped them
    • Use scarcity/urgency psychology (last chance, price going up)
    • Direct CTA (buy now, complete your order, claim offer)
    • Shorter copy - they already know what you offer`
  };
  return contexts[audienceType] || contexts["cold"];
}
