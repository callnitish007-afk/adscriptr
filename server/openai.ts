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

Your rewritten copy must flow as ONE CONTINUOUS NARRATIVE with labeled sections. The sections are structural labels for the marketer - but the COPY ITSELF must read as one cohesive story.

CRITICAL: Hook and Problem Agitation are the SAME narrative beat - NOT two separate hooks!
- Hook grabs attention with a specific scenario/statement
- Problem Agitation CONTINUES that exact scenario, deepening the pain
- They share the same protagonist, same situation, same emotional thread

WRONG (two disconnected hooks):
Hook: "Tired of cold pizza?"
Problem Agitation: "You work hard all day..."  ← This starts a completely new thread!

RIGHT (continuous narrative):
Hook: "Spent $40 on delivery biryani that tasted like yellow rice with hope?"
Problem Agitation: "You waited 45 minutes. Opened the box excited. First bite... disappointment. Again. That's the third time this month you've wasted money chasing a taste that never comes."  ← Same scenario, deepened!

Section structure (but reads as one story):
- Hook: (pattern-interrupting opener - specific scenario or bold statement)
- Problem Agitation: (CONTINUE the hook's scenario - deepen the frustration, make them feel it viscerally)
- Solution: (naturally introduce product as the answer to THAT specific problem)
- Proof: (social proof, credibility - others who had the same problem)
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
  "rewritten_copy": "<COMPLETE production-ready rewrite that flows as ONE CONTINUOUS NARRATIVE with sections labeled:

CRITICAL FLOW RULE: Hook and Problem Agitation must be the SAME story/scenario - NOT two different hooks!
- Hook opens with a specific scenario or bold statement that grabs attention
- Problem Agitation CONTINUES that EXACT scenario - same protagonist, same situation - and deepens the frustration
- Solution naturally emerges as the answer to that specific problem
- All sections should reference back to the narrative thread established in the Hook

Hook: (pattern-interrupting opener with specific scenario)
Problem Agitation: (CONTINUE the hook's scenario - deepen that exact frustration, don't start a new thread)
Solution: (introduce product as the natural answer to THAT problem)
Proof: (social proof from people who had the SAME problem from the hook)
Offer: (clear value, price framing)
Urgency: (why act now)
CTA: (clear next step)

This must score 10/10 on re-analysis. Keep what works, fix what's broken. The copy must read as one cohesive story from Hook through CTA.>",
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
    "facebook": `FACEBOOK/META - Older demographic (25-65+), longer attention spans. Critical requirements:
    • Longer copy works here (up to 500+ words for right audience)
    • Lead with relatable story or problem statement
    • First 125 characters are crucial (that's what shows before "See More")
    • Use line breaks and white space - walls of text don't convert
    • Social proof is HUGE (comments, shares, reviews matter)
    • Direct response copy works well - be explicit about the offer
    • Emojis can work but use sparingly (1-3 max, not every line)
    • Question hooks perform well ("Ever noticed how...?")
    • Address objections directly in the copy
    • Strong CTA - Facebook users expect to be sold to
    
    ALGORITHM INSIGHTS (Andromeda Update 2024-2025):
    • Meta replaced old ad system with "Andromeda" - AI-powered delivery using 10,000x larger ML models
    • Ad ranking = Bid Amount + Estimated Action Rate + Ad Quality (not just highest bidder!)
    • Algorithm PREDICTS likelihood user will complete your objective (click, convert, engage)
    • Narrow targeting is DEAD - broad targeting now outperforms micro-targeting
    • Need 50+ conversion events to exit "Learning Phase" - before that, performance is unstable
    • Ads need 8-15 genuinely DIFFERENT concepts (not minor variations) to let algorithm find winners
    • Video completion rate and watch time are heavily weighted signals
    • "Authentic engagement" (meaningful comments) ranks higher than vanity metrics (likes)
    • Algorithm penalizes repetitive/recycled content - originality matters
    • Reels format now auto-applied to all video - short-form video prioritized
    • Algorithm maps users, contexts, and ads in high-dimensional space - matches based on BEHAVIOR patterns, not just demographics
    
    COPY IMPLICATIONS:
    • Your hook must drive ENGAGEMENT (comments, shares) - algorithm rewards this with lower CPM
    • Longer watch time = higher quality score = cheaper delivery
    • Ask questions that prompt comments ("Anyone else feel this way?")
    • Controversial/polarizing hooks get engagement but watch brand safety
    • Story-based copy that keeps them reading signals quality to algorithm`,
    
    "instagram": `INSTAGRAM - Visual-first, aesthetic-obsessed audience. Critical requirements:
    • Copy is secondary to visual - but still critical for conversion
    • Keep primary text punchy (125 chars visible, then truncated)
    • Lifestyle and aspiration > features and specs
    • User-generated content style outperforms polished ads
    • Stories/Reels copy: ultra-short, punchy, action-oriented
    • Hashtags can extend reach (use 3-5 relevant ones)
    • Aesthetic consistency matters - copy tone should match visual vibe
    • Influencer-style voice works ("obsessed with this", "game-changer")
    • Carousel ads: hook in first slide, value in middle, CTA at end
    • Bio link CTAs crucial ("Link in bio" actually works here)
    
    ALGORITHM INSIGHTS (Shares Meta's Andromeda System 2024-2025):
    • Uses same Andromeda AI system as Facebook - behavior-based matching, not just demographics
    • Reels are HEAVILY prioritized - algorithm pushes short-form video over static posts
    • Watch time and completion rate are primary signals for Reels
    • Saves and Shares weight more heavily than Likes (signals genuine value)
    • Algorithm tracks "dwell time" - how long someone looks at your post before scrolling
    • Carousels get algorithmic boost because they increase time on content
    • Original content prioritized over reposts/aggregated content
    • Comments with meaningful replies (not just emoji) signal high engagement
    • Stories engagement affects feed ranking - active story viewers see your feed posts more
    • "Interested Not Interested" signals teach algorithm quickly - early engagement crucial
    
    COPY IMPLICATIONS:
    • First slide/frame must STOP the scroll - you're competing with beautiful content
    • Carousel copy should create "swipe momentum" - each slide promises value in the next
    • Reels captions need strong text overlay hooks - many watch without sound
    • Ask questions that prompt SAVES ("save this for later")
    • Encourage shares ("tag someone who needs this")
    • Use "link in bio" strategically - it actually converts on Instagram`,
    
    "tiktok": `TIKTOK - Fastest scroll speed, youngest audience, authenticity obsessed. Critical requirements:
    • You have 0.5-1 SECOND to hook them - pattern interrupt or die
    • Raw, unpolished style outperforms polished ads 10:1
    • "Made you look" hooks: controversy, curiosity, shock, relatability
    • Native format: speak like a creator, not a brand
    • Trend-jacking works if done authentically (use trending sounds/formats)
    • Text overlay hooks often outperform voiceover starts
    • Pain point hooks work: "POV: you just wasted $200 on..."
    • Self-aware humor about being an ad can work ("yes this is an ad but...")
    • Fast pacing - new visual/info every 2-3 seconds minimum
    • CTA must feel casual ("link in bio if you want it")
    • Avoid corporate speak - it's the kiss of death here
    
    ALGORITHM INSIGHTS (2024-2025):
    • VIDEO COMPLETION RATE is the #1 ranking signal - getting them to watch to the END is everything
    • REWATCHES are even MORE powerful than completion - indicates highly engaging content
    • First 3 seconds determine if users continue watching - hook is literally make-or-break
    • Algorithm uses auction system: Bid + Ad Quality + Relevance (quality ads beat high bids)
    • Ads that blend naturally with organic content get HIGHER quality scores = cheaper delivery
    • TikTok "reads" captions and on-screen text for targeting - keywords matter
    • Trending sounds give initial algorithm boost - leverage them when authentic
    • Longer videos (30+ sec) are now PRIORITIZED if completion rate stays high
    • Algorithm detects AI-generated/spammy content and deprioritizes it
    • Content gets tested in small batches first - if engagement is high, it scales
    • Follower count DOESN'T matter - new creators have equal shot at virality
    • Community-based distribution (#BookTok, #FitTok) - speaking to niches helps targeting
    
    COPY IMPLICATIONS:
    • Your hook must be so compelling they CAN'T scroll - completion rate is everything
    • Structure content to create "open loops" that make them NEED to watch till end
    • Pacing must prevent drop-off - new info/visual every 2-3 seconds
    • Native, raw style signals "not an ad" to algorithm = better quality score
    • Use text overlays with keywords - algorithm reads them for targeting
    • Create content worth REWATCHING - this is the ultimate algorithm signal
    • End with something memorable - peak-end rule + algorithm tracks how they felt at end`,
    
    "other": "General Social Media (apply platform-agnostic best practices)"
  };
  return contexts[platform] || contexts["other"];
}

function getProductContext(productType: string): string {
  const contexts: Record<string, string> = {
    "ecommerce": `E-COMMERCE (Physical Product) - Tangible goods, shipping, unboxing experience. Critical requirements:
    • Lead with the TRANSFORMATION, not the product ("wake up refreshed" > "memory foam pillow")
    • Price anchoring is crucial (compare to alternatives, break down per-use cost)
    • Shipping/delivery info reduces friction ("free shipping", "arrives in 2 days")
    • Trust signals mandatory: reviews count, star ratings, "10,000+ sold"
    • High-quality visuals described in copy ("as seen in the video...")
    • Risk reversal essential: money-back guarantee, easy returns
    • Scarcity works: limited stock, selling fast, back in stock
    • Bundle/value stacking increases AOV ("plus you'll get...")
    • Unboxing/reveal hooks work well on social
    • Address shipping objections directly for international`,
    
    "saas": `SAAS/SOFTWARE - Digital product, subscriptions, demos. Critical requirements:
    • Lead with the OUTCOME, not features ("close deals 2x faster" > "AI-powered CRM")
    • ROI framing is essential ("saves 10 hours/week" = "$X,XXX/year value")
    • Free trial/freemium reduces risk - emphasize low commitment
    • Before/after scenarios resonate (show the painful manual way vs. your solution)
    • Integration mentions build trust ("works with tools you already use")
    • Speed-to-value matters ("set up in 5 minutes", "see results today")
    • Social proof from similar companies/roles ("trusted by 500+ agencies")
    • Demo/walkthrough CTAs often outperform "sign up" for cold traffic
    • Address the "another tool?" objection - show consolidation
    • Specificity in outcomes ("cut meeting time by 47%", not "save time")`,
    
    "local-service": `LOCAL SERVICE - Geographic-specific, in-person delivery. Critical requirements:
    • Location relevance FIRST ("London's #1 rated...", "serving [area] for 10 years")
    • Urgency works well ("book today, we're filling up fast")
    • Local social proof is gold (Google reviews, "your neighbors love us")
    • Easy booking is crucial - reduce friction to schedule
    • Before/after proof (especially visual services: cleaning, landscaping, beauty)
    • Trust & safety signals matter (licensed, insured, background-checked)
    • Response time as differentiator ("we respond in 2 hours, not 2 days")
    • Seasonal/timely hooks ("spring cleaning special", "before the holidays")
    • Mobile-friendly is crucial - they're searching on phones
    • "Near me" language and local landmarks build relevance`,
    
    "info-product": `INFO PRODUCT/COURSE - Knowledge products, coaching, education. Critical requirements:
    • TRANSFORMATION is everything ("from confused beginner to confident expert")
    • Credibility of creator is make-or-break (results, credentials, story)
    • Specific outcomes beat vague promises ("land your first $5K client" > "grow your business")
    • Social proof from students with SPECIFIC results, not just testimonials
    • Curriculum/module breakdown shows value depth
    • Bonuses and value stacking increase perceived value massively
    • Urgency: cohort-based, doors closing, price increasing
    • Address the "I can find this free on YouTube" objection
    • Before/after student transformations are powerful
    • Community/access to creator adds premium value
    • Money-back guarantee essential for higher price points`,
    
    "b2b-service": `B2B SERVICE - Business clients, longer sales cycles, multiple stakeholders. Critical requirements:
    • Speak to the DECISION MAKER's pain (CEO cares about different things than CMO)
    • ROI and business outcomes trump features ("increased pipeline by 340%")
    • Case studies from similar companies are extremely powerful
    • Risk reduction is huge (pilot programs, performance guarantees)
    • Professional credibility: client logos, certifications, years in business
    • Address the "selling this internally" problem - give them ammunition
    • Longer consideration = more touchpoints needed (webinar, case study, demo)
    • Differentiation from competitors must be crystal clear
    • Time-to-value matters ("see results in 30 days, not 6 months")
    • Industry-specific language shows you understand their world
    • Multiple CTAs for different commitment levels (call vs. download vs. demo)`,
    
    "physical-location": `PHYSICAL LOCATION - Foot traffic, in-store experience, local presence. Critical requirements:
    • Location/convenience is primary ("5 min from [landmark]", "free parking")
    • Atmosphere and experience matter ("cozy cafe vibes", "Instagram-worthy")
    • Visual proof of the space/experience is crucial
    • Limited-time offers drive immediate visits ("this weekend only")
    • Google/Yelp reviews and ratings are gold - reference them
    • Hours of operation and ease of visit reduce friction
    • "Bring a friend" and social experiences increase foot traffic
    • Seasonal and event tie-ins work ("date night special", "game day menu")
    • Staff/service quality as differentiator ("our baristas train for 6 months")
    • First-visit incentives drive trial ("first coffee on us")
    • Mobile-optimized directions/booking essential`,
    
    "other": "General Product/Service (apply versatile copywriting principles)"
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
