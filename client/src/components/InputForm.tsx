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
  productType: string;
  targetAudience: string;
  audienceType: string;
}

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
}

export default function InputForm({ onSubmit, isLoading = false }: InputFormProps) {
  const [copy, setCopy] = useState("");
  const [platform, setPlatform] = useState("");
  const [productType, setProductType] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [audienceType, setAudienceType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (copy && platform && productType && targetAudience && audienceType) {
      onSubmit({ copy, platform, productType, targetAudience, audienceType });
    }
  };

  const isValid = 
    copy.trim().length > 0 && 
    platform && 
    productType && 
    targetAudience.trim().length > 0 && 
    audienceType;

  return (
    <Card className="p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="copy" className="text-sm font-medium">
            Ad Copy / Script
          </Label>
          <Textarea
            id="copy"
            placeholder="Paste your ad copy, headline, body text, or script here..."
            value={copy}
            onChange={(e) => setCopy(e.target.value)}
            className="min-h-48 resize-none text-base"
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
                <SelectItem value="meta">Meta (Facebook / Instagram)</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="productType" className="text-sm font-medium">
              Product / Service Type
            </Label>
            <Select value={productType} onValueChange={setProductType}>
              <SelectTrigger id="productType" data-testid="select-product-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ecommerce">E-commerce</SelectItem>
                <SelectItem value="saas">SaaS / Software</SelectItem>
                <SelectItem value="local-service">Local Service</SelectItem>
                <SelectItem value="info-product">Info Product / Course</SelectItem>
                <SelectItem value="b2b-service">B2B Service</SelectItem>
                <SelectItem value="physical-location">Physical Location</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="targetAudience" className="text-sm font-medium">
            Target Audience
          </Label>
          <Input
            id="targetAudience"
            placeholder="Describe your ideal customer (e.g., busy moms aged 25-40 who struggle with meal planning)"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            data-testid="input-target-audience"
          />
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
              <SelectItem value="retargeting">Retargeting Audience</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button
            type="submit"
            size="lg"
            disabled={!isValid || isLoading}
            className="px-8"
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

          <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-semibold">✓</span>
              <span>Free</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-semibold">✓</span>
              <span>No signup</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-semibold">✓</span>
              <span>Instant</span>
            </div>
          </div>
        </div>
      </form>
    </Card>
  );
}
