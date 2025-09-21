export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'investor' | 'fundraiser';
  profile: InvestorProfile | FundraiserProfile;
};

export type InvestorProfile = {
  expertise: string[];
  pastProjects: string[];
  investmentInterests: string[];
  fundingSize: string;
  bio: string;
};

export type FundraiserProfile = {
  expertise: string[];
  pastProjects: string[];
  bio: string;
  businessModelCanvas: BusinessModelCanvas;
};

export type BusinessModelCanvas = {
  keyPartners: string;
  keyActivities: string;
  keyResources: string;
  valuePropositions: string;
  customerRelationships: string;
  channels: string;
  customerSegments: string;
  costStructure: string;
  revenueStreams: string;
};

export type Project = {
  id: string;
  fundraiserId: string;
  name: string;
  description: string;
  imageUrl: string;
  fundingRequired: number;
  businessPlanUrl: string;
  expectedReturns: string;
};
