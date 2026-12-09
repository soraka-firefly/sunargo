export type PageId = 'home' | 'products' | 'packaging' | 'factory' | 'rfq';

export type TechCategory = 'all' | 'freeze' | 'soft' | 'vacuum';

export interface ProductItem {
  id: string;
  name: string;
  tech: Exclude<TechCategory, 'all'>;
  techLabel: string;
  badgeStyle: 'freeze' | 'soft' | 'vacuum';
  hsCode: string;
  moq: string;
  description: string;
  mobileDescription: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TechComparisonSummary {
  id: Exclude<TechCategory, 'all'>;
  badgeLabel: string;
  badgeVariant: 'freeze' | 'soft' | 'vacuum';
  moisture: string;
  title: string;
  description: string;
  mobileDescription: string;
  shelfLife: string;
  markets: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PackagingItem {
  id: string;
  title: string;
  shortTitle: string;
  badgeLabel: string;
  badgeVariant: 'primary' | 'moss' | 'mango' | 'earth';
  homeKicker: string;
  homeDescription: string;
  detailDescription: string;
  mobileDescription: string;
  netWeight: string;
  moqLabel: string;
  moqValue: string;
  rfqOption: string;
  imageUrl: string;
  imageAlt: string;
}

export interface RfqPrefill {
  techOption?: string;
  packagingOption?: string;
  productNote?: string;
  includeSamples?: boolean;
}

export interface RfqSubmission {
  id: string;
  companyName: string;
  email: string;
  techOption: string;
  packagingOption: string;
  quantity: string;
  incoterms: string;
  note: string;
  includeSamples: boolean;
  submittedAt: string;
}
