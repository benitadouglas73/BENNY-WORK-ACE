'use client';

import { useState } from 'react';
import { generateProposal } from '@/app/actions';
import { JobInputForm } from '@/components/job-input-form';
import { ResultsDisplay } from '@/components/results-display';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import type { GenerateProposalResult } from '@/lib/types';

export function AppShell() {
  const [results, setResults] = useState<GenerateProposalResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (jobDescription: string) => {
    if (!jobDescription.trim()) {
      toast({
        variant: 'destructive',
        title: 'Job Description is empty',
        description: 'Please paste a job description to generate a proposal.',
      });
      return;
    }
    setIsLoading(true);
    setResults(null);
    const { data, error } = await generateProposal(jobDescription);
    setIsLoading(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error,
      });
      return;
    }

    setResults(data);
  };

  return (
    <div className="grid min-h-screen md:grid-cols-[400px_1fr] lg:grid-cols-[450px_1fr]">
      <aside className="flex flex-col h-screen border-r bg-card/80">
        <div className="p-6">
          <header className="flex items-center gap-3 mb-6">
            <Logo />
            <h1 className="text-2xl font-bold tracking-tight font-headline">
              BENNY WORK ACE
            </h1>
          </header>
          <p className="text-muted-foreground">
            Paste a job description below and let our AI assistant craft a
            winning proposal for you.
          </p>
        </div>

        <div className="flex-grow px-6 overflow-y-auto">
          <JobInputForm onSubmit={handleGenerate} isLoading={isLoading} />
        </div>

        <footer className="p-6 mt-auto text-xs text-center border-t text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Benny Work Ace. All rights
            reserved.
          </p>
        </footer>
      </aside>

      <main className="h-screen p-6 overflow-y-auto md:p-8 lg:p-10">
        <ResultsDisplay results={results} isLoading={isLoading} />
      </main>
    </div>
  );
}
