'use client';

import { useEffect, useRef } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Phone, PhoneOff } from 'lucide-react';

type FakeCallScreenProps = {
  callerName: string;
  onEndCall: () => void;
};

export default function FakeCallScreen({ callerName, onEndCall }: FakeCallScreenProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Ringtone play failed", e));
    }
    
    const timer = setTimeout(() => {
        onEndCall();
    }, 30000); // Automatically end call after 30 seconds

    return () => {
        if (audioRef.current) {
            audioRef.current.pause();
        }
        clearTimeout(timer);
    }
  }, [onEndCall]);

  return (
    <div className="fixed inset-0 bg-gray-800 z-50 flex flex-col items-center justify-between text-white p-8">
       <audio ref={audioRef} src="/ringtone.mp3" loop />
      <div className="text-center mt-16">
        <p className="text-xl">Incoming Call...</p>
        <h1 className="text-5xl font-bold mt-2">{callerName}</h1>
      </div>

      <div className="flex w-full justify-around items-center">
        <div className="flex flex-col items-center gap-2">
          <Button
            variant="destructive"
            size="lg"
            className="rounded-full w-20 h-20"
            onClick={onEndCall}
          >
            <PhoneOff size={36} />
          </Button>
          <span className="text-sm">Decline</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Button
            size="lg"
            className="rounded-full w-20 h-20 bg-green-500 hover:bg-green-600"
            onClick={onEndCall}
          >
            <Phone size={36} />
          </Button>
          <span className="text-sm">Accept</span>
        </div>
      </div>
    </div>
  );
}
