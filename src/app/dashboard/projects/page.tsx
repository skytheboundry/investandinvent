import { ProjectCard } from '@/components/dashboard/project-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockProjects } from '@/lib/data';
import { Search } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Projects</h1>
        <p className="text-muted-foreground">Discover innovative projects seeking funding.</p>
      </div>
      
       <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search by name or keyword..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by Industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="social">Social Networking</SelectItem>
            <SelectItem value="ecommerce">E-commerce</SelectItem>
            <SelectItem value="sustainability">Sustainability</SelectItem>
          </SelectContent>
        </Select>
         <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Funding Required" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tier1">&lt; $200k</SelectItem>
            <SelectItem value="tier2">$200k - $500k</SelectItem>
            <SelectItem value="tier3">$500k+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
