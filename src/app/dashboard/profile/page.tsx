import { BusinessModelCanvas } from '@/components/dashboard/profile/business-model-canvas';
import { ProfileValidator } from '@/components/dashboard/profile/profile-validator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mockCurrentUser } from '@/lib/data';
import type { FundraiserProfile } from '@/lib/types';

export default function ProfilePage() {
  const user = mockCurrentUser;
  const profile = user.profile as FundraiserProfile;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">Manage your profile and project details.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <Button variant="outline">Change Photo</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={user.email} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" rows={4} defaultValue={profile.bio} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expertise">Expertise (comma-separated)</Label>
                <Input id="expertise" defaultValue={profile.expertise.join(', ')} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="pastProjects">Past Projects (comma-separated)</Label>
                <Input id="pastProjects" defaultValue={profile.pastProjects.join(', ')} />
              </div>
              <div className="flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <BusinessModelCanvas bmc={profile.businessModelCanvas} />

        </div>
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Profile Validation</CardTitle>
              <CardDescription>Use our GenAI tool to check if your profile complies with KYC standards.</CardDescription>
            </CardHeader>
            <CardContent>
              <ProfileValidator fundraiserProfile={profile} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
