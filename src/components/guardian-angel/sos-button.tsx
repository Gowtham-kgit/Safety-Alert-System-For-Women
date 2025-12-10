'use client';

import { Button } from '@/components/ui/button';

type SosButtonProps = {
  onSos: () => void;
};

export default function SosButton({ onSos }: SosButtonProps) {
  return (
    <div className="relative flex items-center justify-center">
      <Button
        onClick={onSos}
        aria-label="Activate SOS Alert"
        className="relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-accent text-accent-foreground shadow-2xl
                   hover:bg-orange-500 transition-all duration-300 ease-in-out
                   focus-visible:ring-4 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <span className="text-4xl md:text-5xl font-bold tracking-wider font-headline">SOS</span>
      </Button>
    </div>
  );
}
