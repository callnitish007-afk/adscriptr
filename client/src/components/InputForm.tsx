import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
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
  copy: string;
  platform: string;
  targetAudience: string;
}

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
}

export default function InputForm({ onSubmit, isLoading = false }: InputFormProps) {
  const [copy, setCopy] = useState("");
  const [platform, setPlatform] = useState("");
  const [targetAudience, setTargetAudience] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (copy && platform && targetAudience) {
      onSubmit({ copy, platform, targetAudience });
    }
  };

  const isValid = copy.trim().length > 0 && platform && targetAudience.trim().length > 0;

  return (
    <Card className="p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="copy" className="text-sm font-medium">
            Paste your ad copy
          </Label>
          <Textarea
            id="copy"
            placeholder="Enter your ad copy, headline, body text, or landing page content here..."
            value={copy}
            onChange={(e) => setCopy(e.target.value)}
            className="min-h-64 resize-none text-base"
            data-testid="input-copy"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="platform" className="text-sm font-medium">
              Platform
            </Label>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger id="platform" data-testid="select-platform">
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="facebook">Facebook / Meta</SelectItem>
                <SelectItem value="google">Google Ads</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="landing-page">Landing Page</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAudience" className="text-sm font-medium">
              Target Audience
            </Label>
            <Input
              id="targetAudience"
              placeholder="e.g., Small business owners aged 30-50"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              data-testid="input-target-audience"
            />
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
              Analyze Copy
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
