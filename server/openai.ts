import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AnalysisInput {
  copy: string;
  platform: string;
  targetAudience: string;
}

export interface CopyAnalysisResult {
  overall_score: number;
  score_justification: string;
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
- Avoid jargon - Explain mental models in plain language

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
  
  const userPrompt = `Analyze the following marketing ad copy for ${platformContext} targeting: ${input.targetAudience}

AD COPY:
${input.copy}

Provide a comprehensive, direct analysis in the following JSON format:
{
  "overall_score": <number 1-10>,
  "score_justification": "<direct, honest assessment of why this score - cite specific elements>",
  "whats_working": [
    {"element": "<quote the exact phrase/element>", "why_it_works": "<explain the psychology>", "principle": "<cognitive principle>"}
  ],
  "critical_issues": [
    {"issue": "<be specific, not generic>", "why_broken": "<explain with psychology - cite exact text>", "principle_violated": "<principle>", "performance_impact": "<predicted impact on CTR/conversion>"}
  ],
  "bias_opportunities": [
    {"bias": "<specific bias/principle>", "how_to_apply": "<concrete, specific implementation with example text>", "expected_impact": "<predicted improvement>"}
  ],
  "line_by_line": [
    {"section": "<quote the original section>", "analysis": "<what's working/broken and why - be direct>", "mental_model": "<framework that explains this>", "rewrite": "<production-ready improved version>"}
  ],
  "rewritten_copy": "<complete production-ready rewrite that incorporates ALL insights - make it specific, compelling, and ready to deploy>",
  "ab_tests": [
    {"test_number": 1, "what_to_test": "<specific element>", "hypothesis": "<why this might improve performance - cite psychology>", "framework": "<mental model>"}
  ]
}

Requirements:
- Provide 3-5 items in whats_working - quote exact phrases, explain the psychology
- Provide 3-5 critical issues ranked by impact - be direct, cite specific text, never say generic things like "improve the hook" without showing exactly how
- Provide 3-5 bias opportunities with CONCRETE examples of how to implement them in this specific copy
- Analyze 4-6 key sections in line_by_line - quote original, provide production-ready rewrites
- Rewritten copy must be complete, specific, and immediately usable - not template-like
- Suggest 3-5 A/B tests with clear hypotheses grounded in psychology

Be brutally honest but constructive. Cite exact text. Show don't tell. Focus on high-impact changes.`;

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
    "facebook": "Facebook/Meta Ads (visual-first, scroll-stopping hooks critical, 125 char primary text limit for mobile)",
    "google": "Google Ads (intent-based, keyword relevance, character limits, benefit-focused headlines)",
    "tiktok": "TikTok Ads (native feel, trend-aware, fast hooks in first 1 second, younger audience)",
    "landing-page": "Landing Page (longer form, objection handling, trust signals, clear CTA hierarchy)",
    "email": "Email Marketing (subject line critical, personalization, mobile optimization, clear single CTA)",
    "other": "Digital Marketing"
  };
  return contexts[platform] || contexts["other"];
}
