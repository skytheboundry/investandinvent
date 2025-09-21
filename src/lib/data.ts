import type { User, Project, InvestorProfile } from './types';

// Mock data for users (investors and fundraisers)
export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatarUrl: 'https://picsum.photos/seed/user1/200/200',
    role: 'investor',
    profile: {
      expertise: ['SaaS', 'FinTech', 'AI'],
      pastProjects: ['Invested in CloudNine', 'Advised on SecurePay'],
      investmentInterests: ['Early Stage Startups', 'Disruptive Technologies'],
      fundingSize: '$50k - $250k',
      bio: 'Seasoned investor with a passion for technology that changes the world. Looking for the next big thing in SaaS and AI.',
    },
  },
  {
    id: 'user-2',
    name: 'Bob Williams',
    email: 'bob@example.com',
    avatarUrl: 'https://picsum.photos/seed/user2/200/200',
    role: 'fundraiser',
    profile: {
      expertise: ['Mobile Development', 'Product Management'],
      pastProjects: ['Launched ConnectApp', 'Grew SocialSphere to 1M users'],
      bio: 'Entrepreneur building mobile-first solutions to connect people. Currently seeking funding for a new social networking platform.',
      businessModelCanvas: {
        keyPartners: 'App Stores, Influencers',
        keyActivities: 'App Development, Marketing',
        keyResources: 'Development Team, User Data',
        valuePropositions: 'A new way to connect with like-minded people.',
        customerRelationships: 'Community Management, Push Notifications',
        channels: 'iOS App Store, Google Play Store',
        customerSegments: 'Young Adults (18-25)',
        costStructure: 'Salaries, Server Costs, Marketing',
        revenueStreams: 'Premium Subscriptions, In-app Purchases',
      },
    },
  },
  {
    id: 'user-3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    avatarUrl: 'https://picsum.photos/seed/user3/200/200',
    role: 'investor',
    profile: {
      expertise: ['Healthcare', 'Biotech', 'MedTech'],
      pastProjects: ['Seed funding for MedInnovate', 'Series A for BioHealth'],
      investmentInterests: ['Clinical trial stage companies', 'Digital health platforms'],
      fundingSize: '$500k - $2M',
      bio: 'Physician turned venture capitalist. I invest in technologies that improve patient outcomes and revolutionize healthcare delivery.',
    },
  },
  {
    id: 'user-4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    avatarUrl: 'https://picsum.photos/seed/user4/200/200',
    role: 'fundraiser',
    profile: {
      expertise: ['E-commerce', 'Sustainable Products'],
      pastProjects: ['Co-founded GreenCart', 'Managed logistics for EcoGoods'],
      bio: 'Building a sustainable future through conscious consumerism. Seeking investment for a new line of eco-friendly home products.',
      businessModelCanvas: {
        keyPartners: 'Ethical Suppliers, Eco-bloggers',
        keyActivities: 'Product Sourcing, Online Retail',
        keyResources: 'Website, Inventory, Supplier relations',
        valuePropositions: 'High-quality, sustainable products for the modern home.',
        customerRelationships: 'Newsletter, Social Media',
        channels: 'Direct-to-consumer website',
        customerSegments: 'Eco-conscious millennials',
        costStructure: 'Inventory, Shipping, Website Maintenance',
        revenueStreams: 'Product Sales',
      },
    },
  },
  {
    id: 'user-5',
    name: 'Ethan Hunt',
    email: 'ethan@example.com',
    avatarUrl: 'https://picsum.photos/seed/user5/200/200',
    role: 'investor',
    profile: {
      expertise: ['Cybersecurity', 'Enterprise Software'],
      pastProjects: ['Led investment in SecureNet', 'On the board of DataShield'],
      investmentInterests: ['Threat intelligence', 'Cloud security'],
      fundingSize: '$100k - $1M',
      bio: 'Dedicated to protecting the digital world. I back founders who are building the next generation of cybersecurity solutions.',
    },
  },
];

export const mockInvestors: User[] = mockUsers.filter(u => u.role === 'investor');
export const mockFundraisers: User[] = mockUsers.filter(u => u.role === 'fundraiser');
export const mockCurrentUser = mockFundraisers[0];

// Mock data for projects
export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    fundraiserId: 'user-2',
    name: 'ConnectSphere',
    description: 'A revolutionary social networking app that connects users based on shared real-world experiences, not just online profiles.',
    imageUrl: 'https://picsum.photos/seed/proj1/600/400',
    fundingRequired: 150000,
    businessPlanUrl: '#',
    expectedReturns: '20% equity stake',
  },
  {
    id: 'proj-2',
    fundraiserId: 'user-4',
    name: 'TerraHome Essentials',
    description: 'A D2C brand offering a curated collection of beautiful, sustainable, and ethically-sourced products for everyday living.',
    imageUrl: 'https://picsum.photos/seed/proj2/600/400',
    fundingRequired: 250000,
    businessPlanUrl: '#',
    expectedReturns: 'Convertible note with 15% discount',
  },
];
