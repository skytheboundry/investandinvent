import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockInvestors, mockProjects } from '@/lib/data';
import { Activity, ArrowRight, Briefcase, Sparkles, Users } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s a snapshot of your network.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Potential Investors" value={mockInvestors.length} icon={<Users />} />
        <StatCard title="Active Projects" value={mockProjects.length} icon={<Briefcase />} />
        <StatCard title="New Matches" value="3" icon={<Sparkles />} description="since last week" />
        <StatCard title="Profile Activity" value="12" icon={<Activity />} description="views this week" />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Match Suggestions</CardTitle>
            <CardDescription>Discover investors perfectly aligned with your vision.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-sm text-muted-foreground">
              Our AI analyzes your profile and project details to suggest the most relevant investors. Let us help you find your next strategic partner.
            </p>
            <Button asChild>
              <Link href="/dashboard/matches">
                View My Matches <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Complete Your Profile</CardTitle>
            <CardDescription>A detailed profile attracts more attention.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="mb-6 text-sm text-muted-foreground">
              Make sure your profile is up-to-date with your latest projects and business model. A complete profile increases your visibility and match potential.
            </p>
            <Button variant="outline" asChild>
              <Link href="/dashboard/profile">
                Go to My Profile <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
