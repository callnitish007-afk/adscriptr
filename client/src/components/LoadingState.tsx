import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Brain } from "lucide-react";

export default function LoadingState() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary">
            <Brain className="h-8 w-8 text-primary-foreground animate-pulse" />
          </div>
        </div>
        <h3 className="mt-6 font-display text-xl font-semibold">Analyzing your ad concept...</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Applying cognitive science and behavioral psychology
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-8">
          <Skeleton className="h-4 w-20 mx-auto mb-4" />
          <Skeleton className="h-16 w-24 mx-auto mb-2" />
          <Skeleton className="h-6 w-16 mx-auto rounded-full" />
        </Card>
        <Card className="p-8">
          <Skeleton className="h-4 w-24 mx-auto mb-4" />
          <Skeleton className="h-16 w-24 mx-auto" />
        </Card>
        <Card className="p-8">
          <Skeleton className="h-4 w-24 mx-auto mb-4" />
          <Skeleton className="h-16 w-24 mx-auto" />
        </Card>
      </div>

      <Card className="p-6">
        <Skeleton className="h-6 w-48 mb-6" />
        <div className="space-y-4">
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>
      </Card>
    </div>
  );
}
