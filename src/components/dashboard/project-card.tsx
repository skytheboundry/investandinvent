import type { Project } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProjectCardProps = {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = PlaceHolderImages.find((img) => img.id === project.id);

  return (
    <Card className="flex flex-col overflow-hidden">
      {projectImage && (
        <div className="aspect-video relative">
            <Image
            src={projectImage.imageUrl}
            alt={project.name}
            fill
            className="object-cover"
            data-ai-hint={projectImage.imageHint}
            />
        </div>
      )}
      <CardHeader>
        <CardTitle>{project.name}</CardTitle>
        <CardDescription className="line-clamp-3">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-center gap-2 text-lg font-semibold text-accent">
          <Target />
          <span>
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(project.fundingRequired)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">Funding Required</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
          View Details <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
