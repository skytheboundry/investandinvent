'use client';

import { useState } from 'react';
import type { ValidateFundraiserProfileOutput } from '@/ai/flows/validate-fundraiser-profile';
import { validateFundraiserProfile } from '@/ai/flows/validate-fundraiser-profile';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Loader2, ShieldAlert, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { FundraiserProfile } from '@/lib/types';

type ProfileValidatorProps = {
  fundraiserProfile: FundraiserProfile;
};

export function ProfileValidator({ fundraiserProfile }: ProfileValidatorProps) {
  const [validationResult, setValidationResult] = useState<ValidateFundraiserProfileOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleValidate = async () => {
    setIsLoading(true);
    setValidationResult(null);
    try {
      const profileString = `
        Bio: ${fundraiserProfile.bio}
        Expertise: ${fundraiserProfile.expertise.join(', ')}
        Past Projects: ${fundraiserProfile.pastProjects.join(', ')}
        Business Model: ${JSON.stringify(fundraiserProfile.businessModelCanvas)}
      `;
      const result = await validateFundraiserProfile({ profileData: profileString });
      setValidationResult(result);
    } catch (error) {
      console.error('Validation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Could not validate the profile. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleValidate} disabled={isLoading} className="w-full">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        {isLoading ? 'Validating...' : 'Validate Profile with AI'}
      </Button>

      {validationResult && (
        <Alert variant={validationResult.isProfileValid ? 'default' : 'destructive'}>
            {validationResult.isProfileValid ? <CheckCircle className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
          <AlertTitle className="font-bold">
            {validationResult.isProfileValid ? 'Profile Valid' : 'Profile Invalid'}
          </AlertTitle>
          <AlertDescription>
            {validationResult.validationFeedback}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
