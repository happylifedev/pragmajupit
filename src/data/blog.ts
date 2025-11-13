export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Future of DeFi: Layer 2 Solutions",
    excerpt: "Exploring how Layer 2 scaling solutions are revolutionizing decentralized finance with lower fees and faster transactions.",
    content: "Layer 2 solutions have become critical infrastructure for DeFi applications. By processing transactions off the main Ethereum chain while maintaining security guarantees, protocols like Optimism and Arbitrum are enabling a new generation of DeFi applications. In this article, we'll explore the technical architecture of Layer 2 solutions, their impact on gas fees, and why they're essential for DeFi's mass adoption. We'll also examine real-world case studies of successful Layer 2 implementations and discuss the trade-offs between different scaling approaches.",
    date: "2024-01-15",
    category: "Blockchain",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
    readTime: "8 min read"
  },
  {
    id: 2,
    title: "Machine Learning in Production: Best Practices",
    excerpt: "A comprehensive guide to deploying and maintaining ML models in production environments.",
    content: "Deploying machine learning models to production requires careful consideration of scalability, monitoring, and model versioning. This guide covers essential best practices including containerization with Docker, model serving with TensorFlow Serving, monitoring with Prometheus, and implementing CI/CD pipelines for ML workflows. We'll discuss strategies for handling model drift, A/B testing different model versions, and ensuring consistent performance under varying loads. Learn from real production scenarios and avoid common pitfalls that can impact your ML system's reliability.",
    date: "2024-01-10",
    category: "AI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    readTime: "12 min read"
  },
  {
    id: 3,
    title: "Building Scalable Microservices with Node.js",
    excerpt: "Learn how to architect and deploy microservices that can handle millions of requests with Node.js and Kubernetes.",
    content: "Microservices architecture enables teams to build, deploy, and scale applications independently. In this comprehensive guide, we'll walk through designing a microservices architecture using Node.js, implementing service discovery with Consul, managing inter-service communication with message queues, and deploying to Kubernetes. We'll cover essential patterns like circuit breakers, API gateways, and distributed tracing. You'll learn how to handle common challenges such as data consistency, service failures, and debugging across multiple services.",
    date: "2024-01-05",
    category: "Full-Stack",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    readTime: "10 min read"
  },
  {
    id: 4,
    title: "Smart Contract Security: Common Vulnerabilities",
    excerpt: "Understanding and preventing the most critical security vulnerabilities in Solidity smart contracts.",
    content: "Smart contract security is paramount in blockchain development. This article examines the most common vulnerabilities including reentrancy attacks, integer overflow/underflow, front-running, and access control issues. We'll analyze real-world exploits like the DAO hack and demonstrate how to write secure Solidity code using OpenZeppelin libraries and best practices. Learn about security auditing tools, formal verification methods, and how to implement comprehensive testing strategies. We'll also cover the importance of upgradeability patterns and emergency stop mechanisms in production smart contracts.",
    date: "2023-12-28",
    category: "Blockchain",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&h=600&fit=crop",
    readTime: "15 min read"
  },
];
