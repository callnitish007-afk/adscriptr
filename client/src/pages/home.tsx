import { useState } from "react";
import Header from "@/components/Header";
import InputForm, { FormData } from "@/components/InputForm";
import VisualScoreCard from "@/components/VisualScoreCard";
import WorkingCard from "@/components/WorkingCard";
import IssuesCard from "@/components/IssuesCard";
import BiasOpportunitiesCard from "@/components/BiasOpportunitiesCard";
import LineByLineCard from "@/components/LineByLineCard";
import RewrittenCopyCard from "@/components/RewrittenCopyCard";
import ABTestsCard from "@/components/ABTestsCard";
import MultiVariantCard from "@/components/MultiVariantCard";
import LoadingState from "@/components/LoadingState";
import ContactSection from "@/components/ContactSection";
import BlogSection from "@/components/BlogSection";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ScoreWithExplanation {
  score: number;
  why_not_10: string;
}

interface CopyAnalysisResult {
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
  ab_variants?: {
    variant: string;
    principle: string;
    principle_explanation: string;
    full_copy: string;
    why_this_angle: string;
  }[];
}

export default function Home() {
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] = useState<CopyAnalysisResult | null>(null);
  const [lastFormData, setLastFormData] = useState<FormData | null>(null);

  const analyzeMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/analyze", data);
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Analysis failed");
      }
      return result as CopyAnalysisResult;
    },
    onSuccess: (result) => {
      setAnalysisResult(result);
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: FormData) => {
    setLastFormData(data);
    analyzeMutation.mutate(data);
  };

  const handleReanalyze = () => {
    if (lastFormData) {
      analyzeMutation.mutate(lastFormData);
    }
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
    setLastFormData(null);
    analyzeMutation.reset();
  };

  const showInput = !analysisResult && !analyzeMutation.isPending;
  const showLoading = analyzeMutation.isPending;
  const showReport = !!analysisResult && !analyzeMutation.isPending;

  const getScoreMetrics = (scores: CopyAnalysisResult["scores"]) => [
    { label: "Hook Strength", score: scores.hook_strength.score, explanation: scores.hook_strength.why_not_10 },
    { label: "Value Clarity", score: scores.value_clarity.score, explanation: scores.value_clarity.why_not_10 },
    { label: "Emotional Resonance", score: scores.emotional_resonance.score, explanation: scores.emotional_resonance.why_not_10 },
    { label: "Trust Signals", score: scores.trust_signals.score, explanation: scores.trust_signals.why_not_10 },
    { label: "CTA Effectiveness", score: scores.cta_effectiveness.score, explanation: scores.cta_effectiveness.why_not_10 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        showNewAnalysisButton={showReport} 
        onNewAnalysis={handleNewAnalysis}
      />
      
      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        {showInput && (
          <div className="max-w-2xl mx-auto pt-8 md:pt-16">
            <div className="text-center mb-8 md:mb-12 space-y-4">
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Analyze Your Ad Copy
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Get psychology-backed insights to improve your clicks and sales using proven persuasion techniques.
              </p>
            </div>
            <InputForm onSubmit={handleSubmit} isLoading={analyzeMutation.isPending} />
          </div>
        )}

        {showLoading && (
          <div className="max-w-5xl mx-auto">
            <LoadingState />
          </div>
        )}

        {showReport && analysisResult && (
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
                  Copy Analysis Report
                </h1>
              </div>
              <Button 
                variant="outline" 
                onClick={handleReanalyze}
                disabled={analyzeMutation.isPending}
                data-testid="button-reanalyze"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Re-analyze
              </Button>
            </div>

            <div className="max-w-lg">
              <VisualScoreCard 
                overallScore={analysisResult.overall_score}
                metrics={getScoreMetrics(analysisResult.scores)}
                justification={analysisResult.score_justification}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <WorkingCard items={analysisResult.whats_working} />
              <IssuesCard items={analysisResult.critical_issues} />
            </div>

            <BiasOpportunitiesCard items={analysisResult.bias_opportunities} />

            <LineByLineCard items={analysisResult.line_by_line} />

            <RewrittenCopyCard copy={analysisResult.rewritten_copy} />

            {analysisResult.ab_variants && analysisResult.ab_variants.length > 0 && (
              <MultiVariantCard variants={analysisResult.ab_variants} />
            )}

            <ABTestsCard tests={analysisResult.ab_tests} />
          </div>
        )}
      </main>

      <BlogSection />
      <ContactSection />
    </div>
  );
}
