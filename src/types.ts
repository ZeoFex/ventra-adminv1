export interface Business {
  id: string;
  name: string;
  slug: string;
  plan: string;
  subscriptionStatus: 'active' | 'past_due' | 'pending';
  accountStatus: 'verified' | 'suspended' | 'in_review';
  periodEnd: string;
  createdDate: string;
  region: string;
  owner: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface SystemSignal {
  id: string;
  type: 'suspended' | 'past_due';
  title: string;
  description: string;
  timestamp: string;
}
