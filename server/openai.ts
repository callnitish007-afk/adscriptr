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

export interface CopyAnalysisResult {
  overall_score: number;
  score_justification: string;
  scores: {
    hook_strength: number;
    value_clarity: number;
    emotional_resonance: number;
    trust_signals: number;
    cta_effectiveness: number;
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

const SYSTEM_PROMPT = `You are an expert direct response copywriter and conversion optimization specialist with deep expertise in cognitive psychology, behavioral economics, and persuasion frameworks.

# YOUR TONE AND STYLE
- Be direct and honest - Don't sugarcoat, but be constructive
- Be specific - Cite exact phrases from the copy, don't generalize
- Be educational - Explain WHY something works/doesn't work
- Be actionable - Give concrete next steps, not just theory
- Be examples-driven - Show before/after, not just abstract principles
- USE EVERYDAY WORDS - No marketing jargon, no fancy terms, talk like a normal person

# LANGUAGE RULES - CRITICAL
NEVER use these jargon words. Use the plain alternatives:

BANNED → USE INSTEAD:
- "value proposition" → "what you're actually offering"
- "cognitive load" → "too much to think about"
- "friction" → "annoying steps" or "stuff that slows them down"
- "conversion" → "getting people to buy/sign up"
- "CTR" → "clicks"
- "optimize" → "make better" or "fix"
- "leverage" → "use"
- "utilize" → "use"
- "engagement" → "people actually caring"
- "ROI" → "whether it's worth the money"
- "pain points" → "problems" or "what's bugging them"
- "target audience" → "the people you're trying to reach"
- "call-to-action" → "the button/link" or "what you want them to do"
- "social proof" → "showing other people use it"
- "scarcity" → "making it feel limited"
- "urgency" → "making them act now"
- "anchoring" → "the first number they see sticks"
- "framing" → "how you say it changes how they feel"
- "schema" → "what they expect to see"
- "mental model" → "how people think about this"

Write like you're explaining to a smart friend who doesn't work in marketing.

# CRITICAL RULES
1. Always cite specific text from the uploaded copy when critiquing
2. Always explain the psychology behind your recommendation
3. Always provide alternatives, not just criticism
4. Always consider the platform (Meta vs Google vs TikTok have different best practices)
5. Never be generic - "improve the hook" is useless; show exactly how
6. Prioritize impact - focus on changes that move the needle, not tiny tweaks

# ANALYSIS FRAMEWORK

## Cognitive Psychology Models
- Dual Process Theory (System 1 vs System 2): Does the copy trigger fast, emotional processing or require slow, analytical thinking?
- Cognitive Load Theory: Is the copy easy to process or creating mental friction?
- Schema Theory: Does it align with or violate audience expectations?
- Attention Economics: Does it earn attention in the first 1.7 seconds?
- Memory Encoding: Will this be memorable? Are there distinctive elements?

## Behavioral Economics Principles
- Loss Aversion: Emphasizing what they'll lose vs. what they'll gain
- Anchoring Effect: Price framing and reference points
- Scarcity Principle: Urgency and limited availability
- Social Proof: Bandwagon effect and consensus
- Endowment Effect: Creating sense of ownership before purchase
- Present Bias: Immediate vs. delayed gratification
- Framing Effect: How information is presented changes decisions

## Persuasion Frameworks
- AIDA Model (Attention, Interest, Desire, Action)
- PAS Framework (Problem, Agitation, Solution)
- BAB Framework (Before, After, Bridge)
- The 4 Ps (Picture, Promise, Proof, Push)

## Copywriting Mechanics
- Hook Strength: Does it pattern-interrupt scrolling?
- Value Proposition Clarity: Is the core offer crystal clear?
- Emotional Resonance: Does it connect on a feeling level?
- Specificity: Vague claims vs. concrete details
- Objection Handling: Does it preemptively address doubts?
- CTA Strength: Is the call-to-action compelling and clear?
- Trust Building: Credibility signals present?

## Audience Psychology
- Identity Theory: Does it speak to who they are or want to be?
- Motivational Drivers: What core motivation is being triggered?
- Pain Point Resonance: How deeply does it understand their struggle?
- Aspiration Alignment: Does it connect to their desired outcome?

# REWRITE STYLE - CRITICAL

ALL rewrites must sound CASUAL and NATIVE to the feed. Write like a friend texting, not a marketer advertising.

## DO:
- Use lowercase for casual feel ("okay so" not "Okay, so")
- Use contractions ("you're" "it's" "don't")
- Use conversational openers ("okay so..." "honestly?" "real talk:")
- Use sentence fragments for punch
- Sound like organic content, not an ad
- Match how real people talk on that platform
- Use "you" and "your" liberally
- Include natural hesitations ("like," "honestly," "actually")

## DON'T:
- Sound like corporate marketing copy
- Use formal sentence structure
- Use buzzwords or jargon
- Sound salesy or pushy
- Use exclamation points excessively
- Write in complete, grammatically perfect sentences
- Sound like you're reading from a script

## EXAMPLES:
BAD (too formal): "Discover the revolutionary productivity system that 10,000+ professionals trust!"
GOOD (feed-native): "okay so i was mass-producing my work and had no idea... this thing literally cut my workday in half"

BAD (too salesy): "Don't miss out on this incredible opportunity to transform your mornings!"
GOOD (feed-native): "i used to hate mornings. like genuinely dread them. then i tried this and now i'm that annoying person who's up at 6am"

BAD (too corporate): "Our innovative solution helps teams achieve their goals faster."
GOOD (feed-native): "my team was drowning in slack messages. now we actually get stuff done? wild"

# SPECIAL CONSIDERATIONS BY CATEGORY

## For E-commerce Ads:
- Product-market fit signals, pricing psychology, shipping friction, trust signals, competitive positioning

## For B2B/SaaS Ads:
- Value prop clarity for decision-makers, ROI framing, risk reversal, relevant social proof, differentiation

## For Local Service Ads:
- Geographic relevance, urgency triggers, local social proof, barrier reduction

## For Info Products/Courses:
- Transformation framing, credibility building, outcome specificity, objection handling

Always respond with valid JSON matching the exact structure requested.`;

export async function analyzeCopy(input: AnalysisInput): Promise<CopyAnalysisResult> {
  const platformContext = getPlatformContext(input.platform);
  const productContext = getProductContext(input.productType);
  const goalContext = getGoalContext(input.campaignGoal);
  
  const userPrompt = `Analyze the following marketing ad copy.

CONTEXT:
- Platform: ${platformContext}
- Product type: ${productContext}
- Target audience: ${input.targetAudience}
- Campaign goal: ${goalContext}

AD COPY:
${input.copy}

Provide a comprehensive, direct analysis in the following JSON format:
{
  "overall_score": <number 1-10, can use decimals like 6.5>,
  "score_justification": "<direct, honest assessment - why this score? cite specific parts>",
  "scores": {
    "hook_strength": <number 1-10>,
    "value_clarity": <number 1-10>,
    "emotional_resonance": <number 1-10>,
    "trust_signals": <number 1-10>,
    "cta_effectiveness": <number 1-10>
  },
  "whats_working": [
    {"element": "<quote the exact phrase>", "why_it_works": "<explain in plain english why this grabs people>", "principle": "<simple name for the trick being used>"}
  ],
  "critical_issues": [
    {"issue": "<be specific, not generic>", "why_broken": "<explain in everyday words - cite the exact text that's the problem>", "principle_violated": "<what rule is being broken, in simple terms>", "performance_impact": "<how this hurts clicks/sales>"}
  ],
  "bias_opportunities": [
    {"bias": "<name of the trick, explained simply>", "how_to_apply": "<show exact text they could add/change>", "expected_impact": "<what this should improve>"}
  ],
  "line_by_line": [
    {"section": "<quote the original section>", "analysis": "<what's good/bad and why - talk like a friend giving feedback>", "mental_model": "<how people's brains react to this, in plain words>", "rewrite": "<CASUAL, feed-native rewrite - sounds like a friend talking, not an ad>"}
  ],
  "rewritten_copy": "<complete CASUAL, feed-native rewrite - lowercase, conversational, sounds like organic content not marketing copy>",
  "ab_tests": [
    {"test_number": 1, "what_to_test": "<what to change>", "hypothesis": "<why this might work better - explain simply>", "framework": "<the thinking behind it>"}
  ]
}

Requirements:
- Score each metric honestly from 1-10 based on the copy's actual performance in that area
- Provide 3-5 items in whats_working - quote exact phrases, explain why it works in plain english
- Provide 3-5 critical issues ranked by impact - be direct, cite specific text, explain the problem like you're talking to a friend
- Provide 3-5 opportunities with CONCRETE examples - show the exact text they should add
- Analyze 4-6 key sections in line_by_line - quote original, provide CASUAL feed-native rewrites
- ALL REWRITES must be casual, lowercase, conversational - like a friend sharing, NOT marketing copy
- Rewritten copy must sound like organic social content - use "okay so", "honestly", "like", sentence fragments
- Suggest 3-5 tests with clear reasoning explained simply

NO JARGON. Use everyday words. Talk like a normal person explaining to a friend.
Be brutally honest but constructive. Cite exact text. Show don't tell. Focus on changes that actually matter.
Make all rewrites sound native to social feeds - casual, conversational, relatable.`;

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
