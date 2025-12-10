'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import SosButton from '@/components/guardian-angel/sos-button';
import ActiveAlertView from '@/components/guardian-angel/active-alert-view';
import EmergencyContacts from '@/components/guardian-angel/emergency-contacts';
import SafeLocationSharing from '@/components/guardian-angel/safe-location-sharing';
import FakeCall from '@/components/guardian-angel/fake-call';
import { useShake } from '@/hooks/use-shake';
import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { Accordion } from '@/components/ui/accordion';
import { SmartphoneNfc, Venus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/guardian-angel/logo';
import { type EmergencyContact } from '@/lib/types';

const initialContacts: EmergencyContact[] = [
  { id: '1', name: 'Jane Doe', relation: 'Family', phone: '1234567890' },
  { id: '2', name: 'Local Police', relation: 'Police', phone: '911' },
  { id: '3', name: 'Sarah Smith', relation: 'Friend', phone: '0987654321' },
];

export default function GuardianAngelPage() {
  const [isAlertActive, setAlertActive] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const [contacts, setContacts] = useState<EmergencyContact[]>(initialContacts);

  const { startRecording, stopRecording, recordingStatus, audioUrl, resetRecording } = useAudioRecorder();

  const handleSos = useCallback(() => {
    if (isAlertActive) return;

    if (permissionsGranted) {
      setAlertActive(true);
      toast({
        title: 'SOS Activated',
        description: 'Notifying emergency contacts and recording audio.',
      });
    } else {
      toast({
        title: 'Permissions Required',
        description: 'Please grant microphone and motion permissions first.',
        variant: 'destructive',
      });
    }
  }, [permissionsGranted, toast, isAlertActive]);

  useShake(handleSos);

  const handleCancelAlert = () => {
    setAlertActive(false);
  };

  useEffect(() => {
    if (isAlertActive) {
      startRecording();
    } else {
      stopRecording();
    }
  }, [isAlertActive, startRecording, stopRecording]);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const requestPermissions = async () => {
    let motionGranted = false;
    // @ts-ignore
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        // @ts-ignore
        const permissionState = await DeviceMotionEvent.requestPermission();
        if (permissionState === 'granted') {
          motionGranted = true;
        }
      } catch (error) {
        console.error('Shake detection permission failed:', error);
      }
    } else {
      // For non-iOS 13+ devices, permission is not required
      motionGranted = true;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setPermissionsGranted(true);
      if(motionGranted) {
        toast({
          title: 'Permissions Granted',
          description: 'You can now use all safety features.',
        });
      }
    } catch (error) {
      console.error('Microphone permission failed:', error);
      toast({
        title: 'Microphone permission denied',
        description: 'Audio recording will be unavailable.',
        variant: 'destructive',
      });
      setPermissionsGranted(false);
    }
  };
  
  const addContact = (newContact: Omit<EmergencyContact, 'id'>) => {
    setContacts(prev => [...prev, { ...newContact, id: Date.now().toString() }]);
  };

  const removeContact = (id: string) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };


  if (!isClient) {
    return null;
  }

  if (isAlertActive) {
    return <ActiveAlertView onCancel={handleCancelAlert} recordingStatus={recordingStatus} audioUrl={audioUrl} resetRecording={resetRecording} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 p-4 shadow-md bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="text-2xl font-bold text-primary font-headline flex items-center gap-1">
              <span>Here</span>
              <Venus className="w-5 h-5" />
              <span>Am</span>
            </h1>
          </div>
          {!permissionsGranted && (
            <Button onClick={requestPermissions} size="sm">Enable Features</Button>
          )}
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold font-headline">Emergency Alert</h2>
            <SosButton onSos={handleSos} />
            <p className="text-muted-foreground italic text-center px-4 pt-4">
              &quot;The one Being protected is More precious, than the one Who is protecting&quot;
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <SafeLocationSharing contacts={contacts} />
            <EmergencyContacts contacts={contacts} onAddContact={addContact} onRemoveContact={removeContact} />
            <FakeCall />
          </Accordion>
          
          <div className="flex items-center justify-center text-sm text-muted-foreground gap-2 pt-4">
            <SmartphoneNfc className="w-5 h-5" />
            <span>Shake phone to trigger SOS</span>
          </div>
        </div>
      </main>
    </div>
  );
}
