import { useState } from "react";
import Header from "@/components/Header";
import InputForm, { FormData } from "@/components/InputForm";
import ScoreCard from "@/components/ScoreCard";
import BiasCard from "@/components/BiasCard";
import MentalModelCard from "@/components/MentalModelCard";
import ImprovementsList from "@/components/ImprovementsList";
import HooksList from "@/components/HooksList";
import ShotListTable from "@/components/ShotListTable";
import PacingCard from "@/components/PacingCard";
import LoadingState from "@/components/LoadingState";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface AnalysisResult {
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

// todo: remove mock functionality
const mockAnalysisResult: AnalysisResult = {
  hook_score: 78,
  cold_score: 65,
  warm_score: 82,
  biases_used: [
    { name: "Social Proof", explanation: "The script leverages testimonials and user counts to establish credibility and trust with the viewer.", strength: 9 },
    { name: "Scarcity", explanation: "Limited time offer creates urgency to act now before the opportunity disappears.", strength: 7 },
    { name: "Authority", explanation: "Expert endorsement from industry leaders adds trust and positions the product as legitimate.", strength: 6 },
  ],
  missing_biases: [
    { name: "Loss Aversion", how_to_add: "Frame benefits as what users might lose without the product. Instead of 'gain X', say 'stop losing Y'." },
    { name: "Anchoring", how_to_add: "Show a higher original price before revealing the discount to make the deal seem more valuable." },
  ],
  mental_models: [
    { model: "First Principles", what_it_means: "Breaking down complex problems to fundamental truths.", script_analysis: "Good foundation but could simplify the value proposition to one core benefit." },
    { model: "Inversion", what_it_means: "Thinking about what to avoid rather than what to achieve.", script_analysis: "Missing pain point emphasis at the start - consider opening with the problem." },
    { model: "JTBD", what_it_means: "Jobs to be done - what progress is the customer trying to make.", script_analysis: "Clearly addresses the core job of saving time and increasing efficiency." },
    { model: "Story Arc", what_it_means: "Narrative structure with beginning, middle, end.", script_analysis: "Strong opening hook but weak resolution - strengthen the call-to-action." },
    { model: "OODA Loop", what_it_means: "Observe, Orient, Decide, Act - decision-making framework.", script_analysis: "Good at orienting the viewer but needs clearer action step at the end." },
    { model: "5-Second Test", what_it_means: "What viewers remember after 5 seconds.", script_analysis: "The main benefit is clear but the brand name could be more prominent." },
  ],
  improvements: [
    "Add a stronger hook in the first 3 seconds to capture attention immediately.",
    "Include social proof earlier in the video - move testimonials to the first 10 seconds.",
    "Simplify the value proposition to one clear, memorable benefit.",
    "Add urgency with a limited-time offer or scarcity element.",
    "End with a clearer call-to-action that tells viewers exactly what to do next.",
    "Consider adding subtitles for sound-off viewing on social media.",
    "Reduce the product demonstration from 15 to 8 seconds to maintain engagement.",
    "Add more visual cuts in the middle section to prevent viewer drop-off.",
  ],
  alternative_hooks: [
    "Stop scrolling if you've ever wasted money on ads that don't convert.",
    "I spent $50k on ads before I discovered this one simple trick.",
    "Your competitors are using this strategy. Are you?",
    "What if I told you your ad is leaving money on the table?",
    "The psychology hack that 10x'd my conversion rate overnight.",
  ],
  shot_list: [
    { shot: "Opening Hook", camera: "Close-up", action: "Speaker delivers hook looking directly at camera", purpose: "Pattern interrupt to capture attention" },
    { shot: "Problem Setup", camera: "Medium", action: "Show frustration with current solution", purpose: "Build relatability and pain point connection" },
    { shot: "Solution Reveal", camera: "Wide", action: "Reveal product in use with smooth transition", purpose: "Visual demonstration of value proposition" },
    { shot: "Social Proof", camera: "B-roll", action: "Show testimonials, user count, or logos", purpose: "Establish credibility and trust" },
    { shot: "Demo", camera: "Screen capture", action: "Quick walkthrough of key features", purpose: "Prove the solution works" },
    { shot: "CTA", camera: "Close-up", action: "Direct viewer to take specific action", purpose: "Drive conversion with clear next step" },
  ],
  pacing: `Cut the introduction from 5 seconds to 2 seconds - get to the hook immediately to prevent scroll.

Move the social proof earlier in the video (within first 10 seconds) to establish trust before the pitch.

Shorten the product demonstration from 15 to 8 seconds - keep it punchy.

Add more visual cuts in the middle section (every 2-3 seconds) to maintain engagement.

Consider adding a "pattern interrupt" at the 15-second mark if the video is longer than 30 seconds.

Ideal runtime: 30-45 seconds for cold audience, 45-60 seconds for warm audience who already know your brand.`
};

type ViewState = "input" | "loading" | "report";

export default function Home() {
  const { user } = useAuth();
  const [viewState, setViewState] = useState<ViewState>("input");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    setViewState("loading");
    
    // todo: remove mock functionality - replace with actual API call
    setTimeout(() => {
      setAnalysisResult(mockAnalysisResult);
      setViewState("report");
    }, 2500);
  };

  const handleNewAnalysis = () => {
    setViewState("input");
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        showNewAnalysisButton={viewState === "report"} 
        onNewAnalysis={handleNewAnalysis}
        user={user}
      />
      
      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        {viewState === "input" && (
          <div className="max-w-2xl mx-auto pt-8 md:pt-16">
            <div className="text-center mb-8 md:mb-12 space-y-4">
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Analyze Your Ad Script
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Get psychology-backed insights to improve your ad performance using cognitive biases and mental models.
              </p>
            </div>
            <InputForm onSubmit={handleSubmit} />
          </div>
        )}

        {viewState === "loading" && (
          <div className="max-w-5xl mx-auto">
            <LoadingState />
          </div>
        )}

        {viewState === "report" && analysisResult && (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={handleNewAnalysis}
                  data-testid="button-back"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  Your Ad Concept Report
                </h1>
              </div>
              <Button 
                onClick={handleNewAnalysis}
                className="gap-2"
                data-testid="button-new-analysis"
              >
                <RefreshCw className="h-4 w-4" />
                Run New Analysis
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ScoreCard 
                title="Hook Score" 
                score={analysisResult.hook_score} 
                size="large"
                description="Overall effectiveness of your opening hook"
              />
              <ScoreCard 
                title="Cold Audience" 
                score={analysisResult.cold_score} 
                variant="cold"
                description="Predicted performance with new viewers"
              />
              <ScoreCard 
                title="Warm Audience" 
                score={analysisResult.warm_score} 
                variant="warm"
                description="Predicted performance with existing audience"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BiasCard type="used" biases={analysisResult.biases_used} />
              <BiasCard type="missing" biases={analysisResult.missing_biases} />
            </div>

            <MentalModelCard models={analysisResult.mental_models} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ImprovementsList improvements={analysisResult.improvements} />
              <HooksList hooks={analysisResult.alternative_hooks} />
            </div>

            <ShotListTable shots={analysisResult.shot_list} />

            <PacingCard pacing={analysisResult.pacing} />

            <div className="flex justify-center pt-8">
              <Button 
                size="lg"
                onClick={handleNewAnalysis}
                className="px-8"
                data-testid="button-analyze-another"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Run Another Analysis
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
