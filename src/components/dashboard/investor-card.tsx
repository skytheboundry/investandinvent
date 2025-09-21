import type { User, InvestorProfile } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, DollarSign } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type InvestorCardProps = {
  investor: User;
}

export function InvestorCard({ investor }: InvestorCardProps) {
  const profile = investor.profile as InvestorProfile;
  const avatarImage = PlaceHolderImages.find((img) => img.imageUrl.includes(investor.id));
  const fallback = investor.name.split(' ').map(n => n[0]).join('');

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-start gap-4">
        {avatarImage && (
            <Avatar className="h-16 w-16">
            <AvatarImage src={avatarImage.imageUrl} alt={investor.name} data-ai-hint={avatarImage.imageHint} />
            <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
        )}
        <div className="flex-1">
          <CardTitle>{investor.name}</CardTitle>
          <CardDescription className="line-clamp-2">{profile.bio}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-2">Investment Interests</h4>
          <div className="flex flex-wrap gap-2">
            {profile.investmentInterests.map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </div>
        </div>
         <div>
          <h4 className="text-sm font-semibold mb-2">Funding Size</h4>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4 text-accent" />
            <span>{profile.fundingSize}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
          <MessageSquare className="mr-2 h-4 w-4" />
          Send Message
        </Button>
      </CardFooter>
    </Card>
  );
}
