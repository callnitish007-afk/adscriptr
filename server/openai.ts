import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface AnalysisInput {
  script: string;
  adGoal: string;
  audienceType: string;
}

export interface AnalysisResult {
  hook_score: number;
  cold_score: number;
  warm_score: number;
  biases_used: { name: string; explanation: string; strength: number }[];
  missing_biases: { name: string; how_to_add: string }[];
  mental_models: { model: string; what_it_means: string; script_analysis: string }[];
  improvements: string[];
  alternative_hooks: string[];
  shot_list: { shot: string; camera: string; action: string; purpose: string }[];
  pacing: string;
}

const SYSTEM_PROMPT = `You are an expert advertising strategist and cognitive psychologist who analyzes ad scripts through the lens of behavioral psychology, cognitive biases, and mental models.

Your task is to analyze advertising scripts and provide comprehensive feedback including:
1. Hook effectiveness scores (0-100)
2. Audience performance predictions for cold and warm audiences
3. Cognitive biases used and missing
4. Mental model analysis
5. Actionable improvements
6. Alternative hook suggestions
7. Shot-by-shot production guidance
8. Pacing recommendations

Always respond with valid JSON matching the exact structure requested.`;

export async function analyzeAdScript(input: AnalysisInput): Promise<AnalysisResult> {
  const userPrompt = `Analyze the following ad script/concept for a ${input.adGoal} campaign targeting a ${input.audienceType} audience.

AD SCRIPT/CONCEPT:
${input.script}

Provide a comprehensive analysis in the following JSON format:
{
  "hook_score": <number 0-100 rating the hook's attention-grabbing power>,
  "cold_score": <number 0-100 predicting performance with cold audiences who don't know the brand>,
  "warm_score": <number 0-100 predicting performance with warm audiences who are familiar>,
  "biases_used": [
    {"name": "<bias name>", "explanation": "<how it's used in the script>", "strength": <1-10>}
  ],
  "missing_biases": [
    {"name": "<bias name>", "how_to_add": "<specific suggestion to incorporate this bias>"}
  ],
  "mental_models": [
    {
      "model": "<one of: First Principles, Inversion, JTBD, Story Arc, OODA Loop, 5-Second Test>",
      "what_it_means": "<brief explanation of the model>",
      "script_analysis": "<how well the script applies this model and suggestions>"
    }
  ],
  "improvements": [
    "<specific, actionable improvement suggestion>"
  ],
  "alternative_hooks": [
    "<alternative hook text that could be more effective>"
  ],
  "shot_list": [
    {
      "shot": "<shot name/description>",
      "camera": "<camera angle/type>",
      "action": "<what happens in this shot>",
      "purpose": "<psychological/marketing purpose>"
    }
  ],
  "pacing": "<detailed pacing recommendations for the ad, including timing suggestions>"
}

Requirements:
- Include 3-5 biases_used (common ones: Social Proof, Scarcity, Authority, Loss Aversion, Anchoring, Reciprocity, Liking, Commitment, Unity, Curiosity Gap)
- Include 2-3 missing_biases that could strengthen the ad
- Analyze all 6 mental models: First Principles, Inversion, JTBD, Story Arc, OODA Loop, 5-Second Test
- Provide 5-8 specific improvements
- Suggest 4-6 alternative hooks
- Create a 5-7 shot production guide
- Give detailed pacing advice with specific timing recommendations

Be specific and actionable in all suggestions. Reference the actual content of the script in your analysis.`;

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 4000,
    system: SYSTEM_PROMPT,
    messages: [
      { role: "user", content: userPrompt }
    ],
  });

  const content = response.content[0];
  
  if (content.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }

  const text = content.text;
  
  if (!text) {
    throw new Error("No response from Claude");
  }

  try {
    // Extract JSON from the response (Claude might wrap it in markdown code blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : text;
    const result = JSON.parse(jsonString) as AnalysisResult;
    return result;
  } catch (error) {
    console.error("Failed to parse Claude response:", text);
    throw new Error("Failed to parse analysis results");
  }
}
