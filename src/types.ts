/** GET /api/platform/businesses — paginated list */
export interface PlatformBusinessListItem {
  id: string;
  name: string;
  slug: string;
  plan: string;
  contactEmail: string;
  status: string;
  subscriptionStatus: string;
  createdAt: string;
}

export interface PlatformBusinessListResponse {
  total: number;
  items: PlatformBusinessListItem[];
  limit: number;
  offset: number;
}

export interface PlatformBusinessScheduleDay {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

/** GET /api/platform/businesses/{id} — several fields may be null until onboarding / profile is complete */
export interface PlatformBusinessDetail {
  id: string;
  name: string;
  slug: string;
  businessType: string | null;
  legalName: string | null;
  registrationId: string | null;
  contactEmail: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  region: string | null;
  currency: string | null;
  locale: string | null;
  timezone: string | null;
  taxRegistered: boolean;
  taxType: string | null;
  taxRate: string | null;
  logoUrl: string | null;
  receiptHeader: string | null;
  receiptFooter: string | null;
  schedule: Record<string, PlatformBusinessScheduleDay> | null;
  structure: string | null;
  onboardingCompleted: boolean;
  onboardingProgress: unknown;
  status: string;
  plan: string;
  subscriptionStatus: string;
  currentPeriodEnd: string | null;
  createdAt: string;
  updatedAt: string;
  referralCode: string | null;
  referredByBusinessId: string | null;
  referralRewardBps: number;
  referralDiscountReservedBps: number;
}

/** GET /api/platform/overview */
export interface PlatformCounts {
  businesses: number;
  users: number;
  branches: number;
  categories: number;
  tags: number;
  products: number;
  productVariations: number;
  productTags: number;
  customers: number;
  sales: number;
  saleItems: number;
  expenses: number;
  discounts: number;
  notifications: number;
  reports: number;
  roles: number;
  permissions: number;
  rolePermissions: number;
  userRoles: number;
  auditLogs: number;
  emailVerifications: number;
  passwordResets: number;
  pendingSubscriptions: number;
  referralQualifications: number;
}

/** Billing snapshot: nested under `GET /api/platform/overview` and returned as-is from `GET /api/platform/billing/summary`. */
export interface PlatformBillingOverview {
  filter: unknown;
  businessesTotal: number;
  businessesWithReferralSignup: number;
  plans: Record<string, number>;
  subscriptionStatus: {
    active: number;
    past_due: number;
  };
  businessStatus: Record<string, number>;
  referralQualifications: number;
  pendingSubscriptions: {
    total: number;
    byStatus: Record<string, number>;
  };
  relatedPlatformLists: Record<string, string>;
}

/** Alias for `GET /api/platform/billing/summary` response body */
export type PlatformBillingSummary = PlatformBillingOverview;

export interface PlatformOverview {
  generatedAt: string;
  filter: unknown;
  counts: PlatformCounts;
  billing: PlatformBillingOverview;
}

/** GET /api/platform/stats — same `counts` shape as overview; no `billing` */
export interface PlatformStats {
  filter: unknown;
  counts: PlatformCounts;
}
