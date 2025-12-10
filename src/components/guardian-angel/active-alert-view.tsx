
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, MapPin, Mic, XCircle, Download, CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type ActiveAlertViewProps = {
  onCancel: () => void;
  recordingStatus: string;
  audioUrl: string | null;
  resetRecording: () => void;
};

export default function ActiveAlertView({ onCancel, recordingStatus, audioUrl, resetRecording }: ActiveAlertViewProps) {
  const [location, setLocation] = useState<string | null>(null);
  const locationWatcher = useRef<number | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      locationWatcher.current = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`(${latitude.toFixed(5)}, ${longitude.toFixed(5)})`);
        },
        () => {
          setLocation('Location access denied.');
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    } else {
      setLocation('Geolocation is not supported by this browser.');
    }

    // Clean up the watcher when the component unmounts
    return () => {
      if (locationWatcher.current !== null) {
        navigator.geolocation.clearWatch(locationWatcher.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto py-8">
      <div className="w-full max-w-md mx-auto space-y-6 text-center px-4">
        <div className="relative flex items-center justify-center w-40 h-40 mx-auto">
          <div className="absolute inset-0 bg-accent rounded-full animate-pulse-orange"></div>
          <AlertTriangle className="relative w-20 h-20 text-accent-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-destructive-foreground animate-pulse font-headline bg-destructive p-2 rounded-md">ALERT ACTIVE</h1>
        
        <Alert variant="default" className="bg-secondary/50">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          <AlertTitle className="font-bold">Alert Sent!</AlertTitle>
          <AlertDescription>
            Your location and alert have been sent to your emergency contacts.
          </AlertDescription>
        </Alert>

        <Card className="text-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold">Live Location</p>
                <p className="text-sm text-muted-foreground">{location || 'Fetching location...'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mic className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold">Audio Recording</p>
                <p className="text-sm text-muted-foreground capitalize">{recordingStatus}...</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {audioUrl && (
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <p className="font-semibold">Recording saved</p>
              <Button asChild variant="outline" size="sm">
                <a href={audioUrl} download="guardianangel-recording.webm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </a>
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col gap-4">
           <Button variant="destructive" size="lg" onClick={onCancel}>
             <XCircle className="mr-2 h-5 w-5" />
             Cancel Alert
           </Button>
            {audioUrl && <Button variant="secondary" onClick={resetRecording}>Start New Recording</Button>}
        </div>
      </div>
    </div>
  );
}
