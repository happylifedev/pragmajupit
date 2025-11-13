export interface Review {
  id: number;
  name: string;
  role: string;
  company: string;
  rating: number;
  comment: string;
  avatar: string;
  gender: "male" | "female";
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Michael Chen",
    role: "CTO",
    company: "DeFi Protocol Inc",
    rating: 5.0,
    comment: "Exceptional blockchain developer. Built our entire DeFi protocol with perfect security and scalability.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "AI Innovations Ltd",
    rating: 5.0,
    comment: "Outstanding AI engineer. Delivered our ML pipeline ahead of schedule with impressive accuracy.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    gender: "female"
  },
  {
    id: 3,
    name: "David Park",
    role: "Founder",
    company: "NFT Marketplace",
    rating: 4.8,
    comment: "Brilliant Solana developer. Created a seamless NFT platform with excellent user experience.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 5,
    name: "James Wilson",
    role: "Tech Lead",
    company: "Crypto Exchange",
    rating: 4.9,
    comment: "Expert in blockchain security. Implemented robust smart contracts that passed all audits perfectly.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 7,
    name: "Robert Kim",
    role: "CTO",
    company: "Web3 Gaming",
    rating: 4.7,
    comment: "Excellent Web3 integration. Created an immersive blockchain gaming experience with smooth gameplay.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 10,
    name: "Jennifer Lee",
    role: "CTO",
    company: "ML Analytics",
    rating: 5.0,
    comment: "Brilliant AI architect. Created predictive models that transformed our business intelligence.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop",
    gender: "female"
  },
  {
    id: 11,
    name: "Thomas Brown",
    role: "CEO",
    company: "Blockchain Labs",
    rating: 4.8,
    comment: "Expert Ethereum developer. Implemented complex DeFi protocols with outstanding gas optimization.",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 13,
    name: "Daniel White",
    role: "Tech Director",
    company: "Crypto Wallet",
    rating: 4.9,
    comment: "Security-first developer. Built a highly secure multi-chain wallet with excellent UX.",
    avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=150&h=150&fit=crop",
    gender: "male"
  },
  {
    id: 14,
    name: "Sophia Davis",
    role: "VP Product",
    company: "Tech Corp",
    rating: 5.0,
    comment: "Outstanding full-stack skills. Created a scalable SaaS platform that handles millions of users.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    gender: "female"
  },
  {
    id: 15,
    name: "Christopher Moore",
    role: "Founder",
    company: "Smart Contracts Co",
    rating: 4.7,
    comment: "Solidity expert. Wrote clean, auditable smart contracts for our token ecosystem.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    gender: "male"
  },
];
