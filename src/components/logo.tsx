import { Handshake } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="Investandinvent Logo">
      <Handshake className="h-8 w-8 text-primary" />
      <span className="text-xl font-bold">Investandinvent</span>
    </div>
  );
}
