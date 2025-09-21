import { MatchSuggester } from '@/components/dashboard/match-suggester';

export default function MatchesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI-Powered Matches</h1>
        <p className="text-muted-foreground">
          Discover investors and projects curated for you by our intelligent matching algorithm.
        </p>
      </div>

      <MatchSuggester />
      
    </div>
  );
}
