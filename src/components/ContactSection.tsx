import { Github, Mail, Send } from "lucide-react";
import { Button } from "./ui/button";

export const ContactSection = () => {
  const contacts = [
    {
      icon: Mail,
      label: "Gmail",
      value: "pragmajupiter@gmail.com",
      link: "mailto:pragmajupiter@gmail.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/pragmajupit",
      link: "https://github.com/pragmajupit",
    },
    {
      icon: Send,
      label: "Telegram",
      value: "@pragmajupiter",
      link: "https://t.me/@pragmajupiter",
    },
    {
      icon: Send,
      label: "Discord",
      value: "pragma",
      link: "https://discord.com/users/1348214469106270228",
    },
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss your next blockchain or AI project
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {contacts.map((contact, index) => (
            <a
              key={contact.label}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-lg p-8 hover-lift animate-fade-up text-center transition-all"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <contact.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">{contact.label}</h3>
              <p className="text-muted-foreground text-sm break-all">{contact.value}</p>
            </a>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="hover-lift animate-pulse-glow">
            <Mail className="mr-2 h-5 w-5" />
            Send Message
          </Button>
        </div>
      </div>
    </section>
  );
};
