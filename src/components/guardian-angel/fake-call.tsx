'use client';

import { useState } from 'react';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { PhoneIncoming, User } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useToast } from '@/hooks/use-toast';
import FakeCallScreen from './fake-call-screen';

export default function FakeCall() {
  const [isCalling, setIsCalling] = useState(false);
  const [callerName, setCallerName] = useState('Mom');
  const [delay, setDelay] = useState(0);
  const { toast } = useToast();

  const handleStartCall = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Fake Call Scheduled',
      description: `You will receive a fake call from ${callerName} in ${delay} seconds.`,
    });
    setTimeout(() => {
      setIsCalling(true);
    }, delay * 1000);
  };

  const handleEndCall = () => {
    setIsCalling(false);
  };

  if (isCalling) {
    return <FakeCallScreen callerName={callerName} onEndCall={handleEndCall} />;
  }

  return (
    <AccordionItem value="fake-call">
      <AccordionTrigger className="text-lg font-semibold">
        <div className="flex items-center gap-3">
          <PhoneIncoming className="w-6 h-6 text-primary" />
          Fake Call
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <form onSubmit={handleStartCall} className="space-y-4">
          <p className="text-muted-foreground">
            Schedule a fake call to help you get out of an uncomfortable situation.
          </p>
          <div className="space-y-2">
            <Label htmlFor="callerName">Caller Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="callerName"
                value={callerName}
                onChange={(e) => setCallerName(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="delay">Receive call after</Label>
            <Select
              value={String(delay)}
              onValueChange={(value) => setDelay(Number(value))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Immediately</SelectItem>
                <SelectItem value="5">5 seconds</SelectItem>
                <SelectItem value="15">15 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full">
            <PhoneIncoming className="mr-2" /> Schedule Call
          </Button>
        </form>
      </AccordionContent>
    </AccordionItem>
  );
}
