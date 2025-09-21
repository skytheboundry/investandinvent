import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Search, Sparkles } from 'lucide-react';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

const features = [
  {
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
    title: 'Create & Validate Profiles',
    description: 'Build detailed investor or fundraiser profiles. Our GenAI validates fundraiser profiles against KYC standards for trust and security.',
    image: PlaceHolderImages.find((img) => img.id === 'feature-profile'),
  },
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'Discover Opportunities',
    description: 'Fundraisers can search for investors based on focus and funding size. Investors can discover innovative projects and business models.',
    image: PlaceHolderImages.find((img) => img.id === 'feature-search'),
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Get AI-Powered Matches',
    description: 'Our intelligent matching system suggests potential investor-fundraiser connections based on your profile and project requirements.',
    image: PlaceHolderImages.find((img) => img.id === 'feature-match'),
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
           {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="absolute inset-0 z-0 object-cover opacity-20"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Where Innovation Meets Investment
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Investandinvent is the premier platform for visionary fundraisers to connect with strategic investors and bring groundbreaking ideas to life.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/dashboard/projects">Explore Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="w-full bg-card py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
                A Platform Built for Growth
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Everything you need to find the perfect match and accelerate your vision.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col overflow-hidden">
                   {feature.image && (
                    <div className="aspect-video relative">
                      <Image
                        src={feature.image.imageUrl}
                        alt={feature.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={feature.image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader className="flex flex-row items-start gap-4">
                    {feature.icon}
                    <div className="flex-1">
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
