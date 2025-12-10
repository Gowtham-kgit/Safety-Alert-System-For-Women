'use client';

import { useState } from 'react';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Share2 } from 'lucide-react';
import { type EmergencyContact } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type SafeLocationSharingProps = {
  contacts: EmergencyContact[];
};

export default function SafeLocationSharing({ contacts }: SafeLocationSharingProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleShare = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const contactId = formData.get('contact') as string;
    const contact = contacts.find(c => c.id === contactId);

    if (!contact) {
      toast({
        title: "Error",
        description: "Please select a valid contact.",
        variant: "destructive",
      });
      return;
    }

    if (!navigator.geolocation) {
      toast({
        title: "Geolocation Error",
        description: "Your browser does not support location sharing.",
        variant: "destructive",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const googleMapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const message = `I'm sharing my current location with you: ${googleMapsUrl}`;
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${contact.phone}&text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, '_blank');
        setIsDialogOpen(false);
        toast({
            title: "Location Link Generated",
            description: "Redirecting to WhatsApp to share your location.",
        });
      },
      () => {
        toast({
          title: "Geolocation Error",
          description: "Unable to retrieve your location. Please ensure location services are enabled and permissions are granted.",
          variant: "destructive",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };


  return (
    <AccordionItem value="safe-location-sharing">
      <AccordionTrigger className="text-lg font-semibold">
        <div className="flex items-center gap-3">
          <MapPin className="w-6 h-6 text-primary" />
          Safe Location Sharing
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-4">
          <p className="text-muted-foreground">Share your live location with a trusted contact via WhatsApp.</p>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full">
                  <Share2 className="mr-2" /> Share Location
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share Your Location</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleShare} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact">Share with</Label>
                    <Select name="contact" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a contact" />
                      </SelectTrigger>
                      <SelectContent>
                        {contacts.map(contact => (
                          <SelectItem key={contact.id} value={contact.id}>
                            {contact.name} ({contact.relation})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Share via WhatsApp</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
