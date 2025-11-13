export type ProjectCategory = "fullstack" | "blockchain" | "ai";

export interface Project {
  id: number;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  github: string;
  demo: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "DeFi Lending Protocol",
    description: "Decentralized lending platform built on Ethereum with automated market maker functionality and yield farming.",
    category: "blockchain",
    technologies: ["Solidity", "Hardhat", "React", "Ethers.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "AI Content Generation Platform",
    description: "Full-featured AI platform for content generation using GPT models with custom training and fine-tuning capabilities.",
    category: "ai",
    technologies: ["Python", "PyTorch", "FastAPI", "React"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "E-Commerce Marketplace",
    description: "Full-stack marketplace with real-time inventory, payment processing, and seller dashboard.",
    category: "fullstack",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "NFT Marketplace",
    description: "Solana-based NFT marketplace with minting, trading, and royalty distribution.",
    category: "blockchain",
    technologies: ["Rust", "Anchor", "React", "Metaplex"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800&h=600&fit=crop"
  },
  {
    id: 5,
    title: "Machine Learning Model Hub",
    description: "Platform for sharing and deploying ML models with automated training pipelines.",
    category: "ai",
    technologies: ["Python", "TensorFlow", "Docker", "AWS"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop"
  },
  {
    id: 6,
    title: "Real-time Chat Application",
    description: "Scalable chat app with WebSocket support, file sharing, and end-to-end encryption.",
    category: "fullstack",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=600&fit=crop"
  },
  {
    id: 7,
    title: "DAO Governance Platform",
    description: "Decentralized autonomous organization with proposal voting and treasury management.",
    category: "blockchain",
    technologies: ["Solidity", "Ethereum", "React", "IPFS"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=600&fit=crop"
  },
  {
    id: 8,
    title: "Computer Vision Analytics",
    description: "Real-time object detection and tracking system for security and analytics.",
    category: "ai",
    technologies: ["Python", "OpenCV", "PyTorch", "FastAPI"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
  },
  {
    id: 9,
    title: "Project Management SaaS",
    description: "Complete project management tool with Kanban boards, Gantt charts, and team collaboration.",
    category: "fullstack",
    technologies: ["Vue.js", "Express", "PostgreSQL", "Redis"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
  },
  {
    id: 10,
    title: "Cross-Chain Bridge",
    description: "Bridge protocol for asset transfers between Ethereum, Solana, and Polkadot.",
    category: "blockchain",
    technologies: ["Solidity", "Rust", "React", "Web3.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
  },
  {
    id: 11,
    title: "Natural Language Processing API",
    description: "RESTful API for sentiment analysis, entity extraction, and text classification.",
    category: "ai",
    technologies: ["Python", "spaCy", "FastAPI", "Docker"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=600&fit=crop"
  },
  {
    id: 12,
    title: "Social Media Analytics",
    description: "Full-stack analytics platform for social media metrics and audience insights.",
    category: "fullstack",
    technologies: ["Next.js", "Nest.js", "MongoDB", "Chart.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
  },
  {
    id: 13,
    title: "Yield Farming Optimizer",
    description: "Automated yield optimization across multiple DeFi protocols with smart rebalancing.",
    category: "blockchain",
    technologies: ["Solidity", "Hardhat", "React", "The Graph"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop"
  },
  {
    id: 14,
    title: "Recommendation Engine",
    description: "ML-powered recommendation system for e-commerce with collaborative filtering.",
    category: "ai",
    technologies: ["Python", "scikit-learn", "Flask", "Redis"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=800&h=600&fit=crop"
  },
  {
    id: 15,
    title: "Video Streaming Platform",
    description: "Netflix-like streaming platform with CDN integration and adaptive bitrate streaming.",
    category: "fullstack",
    technologies: ["React", "Node.js", "AWS", "HLS"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=600&fit=crop"
  },
  {
    id: 16,
    title: "Blockchain Explorer",
    description: "Real-time blockchain explorer for multiple chains with transaction tracking.",
    category: "blockchain",
    technologies: ["React", "Node.js", "MongoDB", "Web3.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
  },
  {
    id: 17,
    title: "AI Image Generator",
    description: "Stable Diffusion-based image generation platform with custom model training.",
    category: "ai",
    technologies: ["Python", "PyTorch", "FastAPI", "React"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1686191128892-c02d0b6e739f?w=800&h=600&fit=crop"
  },
  {
    id: 18,
    title: "Healthcare Management System",
    description: "HIPAA-compliant platform for patient records, appointments, and telemedicine.",
    category: "fullstack",
    technologies: ["Next.js", "PostgreSQL", "WebRTC", "AWS"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop"
  },
  {
    id: 19,
    title: "Token Launchpad",
    description: "Platform for fair token launches with anti-bot measures and vesting schedules.",
    category: "blockchain",
    technologies: ["Solidity", "React", "Ethers.js", "Chainlink"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop"
  },
  {
    id: 20,
    title: "Predictive Analytics Dashboard",
    description: "Business intelligence platform with ML-powered forecasting and data visualization.",
    category: "ai",
    technologies: ["Python", "TensorFlow", "React", "D3.js"],
    github: "https://github.com",
    demo: "https://demo.com",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
  },
];
