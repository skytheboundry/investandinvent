'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { suggestInvestorFundraiserMatches } from '@/ai/flows/suggest-investor-fundraiser-matches';
import { mockInvestors, mockCurrentUser } from '@/lib/data';
import type { FundraiserProfile, User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { InvestorCard } from './investor-card';

export function MatchSuggester() {
  const [matches, setMatches] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const findMatches = async () => {
    setIsLoading(true);
    setMatches([]);
    try {
      const fundraiserProfile = mockCurrentUser.profile as FundraiserProfile;
      const investorProfiles = mockInvestors.map(i => {
        const profile = i.profile as { bio: string };
        return profile.bio;
      });

      const result = await suggestInvestorFundraiserMatches({
        fundraiserProfile: fundraiserProfile.bio,
        projectRequirements: "Seeking seed funding for a mobile-first social networking platform with a focus on community building.",
        investorProfiles: investorProfiles,
      });

      const matchedInvestors = mockInvestors.filter(investor => {
        const profile = investor.profile as { bio: string };
        return result.matches.includes(profile.bio);
      });
      
      setMatches(matchedInvestors);

      if (matchedInvestors.length === 0) {
        toast({
          title: 'No matches found',
          description: 'The AI could not find any suitable matches at this time. Try updating your profile.',
        });
      }

    } catch (error) {
      console.error('Match suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'Matching Error',
        description: 'Could not generate matches. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Find Your Perfect Investor Match</CardTitle>
        <CardDescription>
          Click the button below to analyze your profile and find the best investor matches from our network.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
            <Button onClick={findMatches} disabled={isLoading} size="lg">
            {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Sparkles className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Finding Matches...' : 'Generate AI Matches'}
            </Button>
        </div>

        {matches.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-4 text-center">Top Matches for You</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matches.map((investor) => (
                <InvestorCard key={investor.id} investor={investor} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
