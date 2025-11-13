export const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
          </div>

          <div className="glass rounded-lg p-8 lg:p-12 animate-fade-up">
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a passionate blockchain and AI engineer with over 5 years of experience building 
              decentralized applications and intelligent systems. My expertise spans across multiple 
              blockchain platforms including Ethereum, Solana, Cardano, and Polkadot.
            </p>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              In the AI domain, I specialize in machine learning, deep learning, and natural language 
              processing. I've built production-ready ML models that serve millions of users and have 
              experience with frameworks like PyTorch, TensorFlow, and scikit-learn.
            </p>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              As a full-stack developer, I'm proficient in modern web technologies including React, 
              Next.js, Node.js, and various database systems. I believe in writing clean, maintainable 
              code and following best practices for scalability and security.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always excited to work on challenging projects that push the boundaries of what's 
              possible with blockchain and AI technology. Let's build something amazing together!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
