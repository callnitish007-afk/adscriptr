import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Loader2 } from "lucide-react";

export interface FormData {
  script: string;
  adGoal: string;
  audienceType: string;
}

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
}

export default function InputForm({ onSubmit, isLoading = false }: InputFormProps) {
  const [script, setScript] = useState("");
  const [adGoal, setAdGoal] = useState("");
  const [audienceType, setAudienceType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (script && adGoal && audienceType) {
      onSubmit({ script, adGoal, audienceType });
    }
  };

  const isValid = script.trim().length > 0 && adGoal && audienceType;

  return (
    <Card className="p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="script" className="text-sm font-medium">
            Paste your ad script or raw idea
          </Label>
          <Textarea
            id="script"
            placeholder="Enter your ad script, concept, or raw idea here..."
            value={script}
            onChange={(e) => setScript(e.target.value)}
            className="min-h-64 resize-none text-base"
            data-testid="input-script"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="adGoal" className="text-sm font-medium">
              Ad Goal
            </Label>
            <Select value={adGoal} onValueChange={setAdGoal}>
              <SelectTrigger id="adGoal" data-testid="select-ad-goal">
                <SelectValue placeholder="Select your ad goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="awareness">Awareness</SelectItem>
                <SelectItem value="clicks">Clicks</SelectItem>
                <SelectItem value="conversions">Conversions</SelectItem>
                <SelectItem value="leads">Leads</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="audienceType" className="text-sm font-medium">
              Audience Type
            </Label>
            <Select value={audienceType} onValueChange={setAudienceType}>
              <SelectTrigger id="audienceType" data-testid="select-audience-type">
                <SelectValue placeholder="Select audience type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cold">Cold Audience</SelectItem>
                <SelectItem value="warm">Warm Audience</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={!isValid || isLoading}
          className="w-full md:w-auto px-8"
          data-testid="button-analyze"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze Script
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
