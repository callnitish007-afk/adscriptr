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

Your role is to analyze marketing ad copy and provide actionable feedback to improve CTR and conversion rates through:
- Cognitive Psychology Models (Dual Process Theory, Cognitive Load, Schema Theory, Attention Economics, Memory Encoding)
- Behavioral Economics Principles (Loss Aversion, Anchoring, Scarcity, Social Proof, Endowment Effect, etc.)
- Persuasion Frameworks (AIDA, PAS, BAB, The 4 Ps, FAB, Hero's Journey)
- Copywriting Mechanics (Hook Strength, Value Proposition, Emotional Resonance, Specificity, Objection Handling, CTA)
- Audience Psychology (Identity Theory, Motivational Drivers, Pain Points, Aspirations, Cultural Context)

Always respond with valid JSON matching the exact structure requested.`;

export async function analyzeCopy(input: AnalysisInput): Promise<CopyAnalysisResult> {
  const userPrompt = `Analyze the following marketing ad copy for a ${input.platform} campaign targeting ${input.targetAudience}.

AD COPY:
${input.copy}

Provide a comprehensive analysis in the following JSON format:
{
  "overall_score": <number 1-10>,
  "score_justification": "<brief explanation of the score>",
  "whats_working": [
    {"element": "<element>", "why_it_works": "<explanation>", "principle": "<cognitive principle>"}
  ],
  "critical_issues": [
    {"issue": "<issue>", "why_broken": "<explanation>", "principle_violated": "<principle>", "performance_impact": "<impact>"}
  ],
  "bias_opportunities": [
    {"bias": "<bias/principle>", "how_to_apply": "<specific application>", "expected_impact": "<impact>"}
  ],
  "line_by_line": [
    {"section": "<original section>", "analysis": "<what's working/not working>", "mental_model": "<framework>", "rewrite": "<improved version>"}
  ],
  "rewritten_copy": "<complete production-ready rewrite incorporating all insights>",
  "ab_tests": [
    {"test_number": 1, "what_to_test": "<what>", "hypothesis": "<why this might work>", "framework": "<mental model>"}
  ]
}

Requirements:
- Provide 3-5 items in whats_working, ranked by impact
- Provide 3-5 critical issues, ranked by severity
- Provide 3-5 bias opportunities not being leveraged
- Analyze 4-6 key sections in line_by_line
- Rewritten copy should be production-ready and incorporate all insights
- Suggest 3-5 A/B test variations with specific hypotheses

Be specific, actionable, and reference the exact copywriting principles and cognitive psychology concepts at play.`;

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
