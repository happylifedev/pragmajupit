import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Button } from "./ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import avatar from "@/assets/avatar.png";

export const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.3,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-0" />
      
      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Avatar/Image Section */}
          <div className="flex-1 flex justify-center animate-fade-in">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-primary to-secondary p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold animate-float">
                Available for Hire
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 text-center lg:text-left animate-fade-up">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="text-gradient">Blockchain</span> &{" "}
              <span className="text-gradient">AI</span> Engineer
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl">
              Building the future of decentralized applications and intelligent systems.
              Specializing in Ethereum, Solana, and cutting-edge machine learning solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" className="hover-lift">
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </Button>
              <Button size="lg" variant="outline" className="hover-lift">
                View Projects
              </Button>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift"
              >
                <Button size="icon" variant="outline" className="rounded-full">
                  <Github className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="mailto:example@gmail.com"
                className="hover-lift"
              >
                <Button size="icon" variant="outline" className="rounded-full">
                  <Mail className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift"
              >
                <Button size="icon" variant="outline" className="rounded-full">
                  <Send className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift"
              >
                <Button size="icon" variant="outline" className="rounded-full">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
