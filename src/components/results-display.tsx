import type { GenerateProposalResult } from '@/lib/types';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { CopyButton } from '@/components/copy-button';
import {
  FileText,
  Lightbulb,
  Sparkles,
  Image as ImageIcon,
  Wand2,
} from 'lucide-react';

interface ResultsDisplayProps {
  results: GenerateProposalResult | null;
  isLoading: boolean;
}

export function ResultsDisplay({ results, isLoading }: ResultsDisplayProps) {
  if (isLoading) {
    return <ResultsSkeleton />;
  }

  if (!results) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="p-8 border-2 border-dashed rounded-lg bg-card/50">
          <Wand2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold font-headline">Proposal Awaits</h2>
          <p className="max-w-md mx-auto mt-2 text-muted-foreground">
            Your generated summary, proposal draft, and suggestions will appear
            here once you provide a job description.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-primary" />
            <CardTitle>Client Needs Summary</CardTitle>
          </div>
          <CopyButton textToCopy={results.summary} />
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-line">{results.summary}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" />
            <CardTitle>Proposal Draft</CardTitle>
          </div>
          <CopyButton textToCopy={results.draft} />
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] w-full rounded-md border p-4">
            <p className="whitespace-pre-line">{results.draft}</p>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <CardTitle>Suggested Skills & Keywords</CardTitle>
          </div>
          <CopyButton textToCopy={results.skills.join(', ')} />
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {results.skills.map((skill, index) => (
            <Badge key={index} variant="secondary">
              {skill}
            </Badge>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <ImageIcon className="w-6 h-6 text-primary" />
            <CardTitle>Profile Image Suggestion</CardTitle>
          </div>
          <CopyButton textToCopy={results.imageSuggestion} />
        </CardHeader>
        <CardContent>
          <p>{results.imageSuggestion}</p>
        </CardContent>
      </Card>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-3/4 h-4" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
        </CardHeader>
        <CardContent>
          <div className="p-4 space-y-2 border rounded-md">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-5/6 h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-2/3 h-4" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Skeleton className="w-20 h-6" />
          <Skeleton className="w-24 h-6" />
          <Skeleton className="w-16 h-6" />
          <Skeleton className="w-28 h-6" />
          <Skeleton className="w-20 h-6" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="w-full h-4" />
        </CardContent>
      </Card>
    </div>
  );
}
