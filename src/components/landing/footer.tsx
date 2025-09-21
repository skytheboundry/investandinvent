import { Logo } from '@/components/logo';
import Link from 'next/link';

export function LandingFooter() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4 py-12">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">
            Connecting Investors and Innovators.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Legal</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Connect</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">LinkedIn</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-foreground">Twitter</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Investandinvent. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
