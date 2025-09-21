import { InvestorCard } from '@/components/dashboard/investor-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockInvestors } from '@/lib/data';
import { Search } from 'lucide-react';

export default function InvestorsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Investors</h1>
        <p className="text-muted-foreground">Browse and connect with potential investors.</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search by name or keyword..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by Focus" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="saas">SaaS</SelectItem>
            <SelectItem value="fintech">FinTech</SelectItem>
            <SelectItem value="ai">AI</SelectItem>
            <SelectItem value="healthcare">Healthcare</SelectItem>
            <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
          </SelectContent>
        </Select>
         <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Funding Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tier1">$50k - $250k</SelectItem>
            <SelectItem value="tier2">$250k - $1M</SelectItem>
            <SelectItem value="tier3">$1M+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockInvestors.map((investor) => (
          <InvestorCard key={investor.id} investor={investor} />
        ))}
      </div>
    </div>
  );
}
