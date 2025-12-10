export type EmergencyContact = {
  id: string;
  name: string;
  relation: 'Family' | 'Friend' | 'Police' | 'Other';
  phone: string;
};
