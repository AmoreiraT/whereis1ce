export type AlertType = 'inspection' | 'checkpoint' | 'rights' | 'support';

export interface Alert {
  id: string;
  type: AlertType;
  description: string;
  radius: number;
  location: {
    lat: number;
    lng: number;
  };
  createdAt: number | null;
  userId: string;
}

export interface NewAlertInput {
  type: AlertType;
  description: string;
  radius: number;
  location: {
    lat: number;
    lng: number;
  };
  userId?: string;
}
