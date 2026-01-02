
export interface Service {
  id: string;
  name: string;
  category: 'Streaming' | 'AI' | 'Media';
  icon: string;
  color: string;
  description: string;
  benefits: string[];
}

export interface GeneratedAccount {
  email: string;
  password: string;
  serviceId: string;
  tier: string;
  expiresAt: string;
}

export interface AIRating {
  serviceName: string;
  securityScore: number;
  recommendations: string[];
  vipInsights: string;
}
