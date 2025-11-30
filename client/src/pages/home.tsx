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
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [lastFormData, setLastFormData] = useState<FormData | null>(null);

  const analyzeMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/analyze", data);
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Analysis failed");
      }
      return result as AnalysisResult;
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

  return (
    <div className="min-h-screen bg-background">
      <Header 
        showNewAnalysisButton={showReport} 
        onNewAnalysis={handleNewAnalysis}
        user={user}
      />
      
      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        {showInput && (
          <div className="max-w-2xl mx-auto pt-8 md:pt-16">
            <div className="text-center mb-8 md:mb-12 space-y-4">
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Analyze Your Ad Script
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Get psychology-backed insights to improve your ad performance using cognitive biases and mental models.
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
                  Your Ad Concept Report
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ScoreCard 
                title="Hook Score" 
                score={analysisResult.hook_score} 
                description="Measures attention-grabbing power"
              />
              <ScoreCard 
                title="Cold Audience" 
                score={analysisResult.cold_score} 
                description="Performance with new viewers"
              />
              <ScoreCard 
                title="Warm Audience" 
                score={analysisResult.warm_score} 
                description="Performance with familiar viewers"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BiasCard 
                biases={analysisResult.biases_used}
                type="used"
              />
              <BiasCard 
                biases={analysisResult.missing_biases}
                type="missing"
              />
            </div>

            <MentalModelCard models={analysisResult.mental_models} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ImprovementsList improvements={analysisResult.improvements} />
              <HooksList hooks={analysisResult.alternative_hooks} />
            </div>

            <ShotListTable shots={analysisResult.shot_list} />

            <PacingCard pacing={analysisResult.pacing} />
          </div>
        )}
      </main>
    </div>
  );
}
