"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Github, Linkedin, Mail, Phone, CodeXml } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("fullname");
    const email = formData.get("email");
    const message = formData.get("message");
    
    const recipientEmail = "sasi21146540@gmail.com";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}`
    );

    const mailtoLink = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="pt-24 pb-10 relative overflow-hidden bg-surface/20">
      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Left Side: Info */}
          <div className="w-full md:w-1/3">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black mb-8 tracking-tighter"
            >
              LET’S BUILD <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                THE FUTURE.
              </span>
            </motion.h2>

            <p className="text-muted-foreground text-lg mb-10">
              Partner with me to engineer scalable digital solutions that redefine the standard of user interaction and performance.
            </p>

            <div className="space-y-6">
              {/* Email Link */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border-sky-500/20 group-hover:border-sky-500/50 transition-all">
                  <Mail className="text-sky-400 h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Email</p>
                  <a href="mailto:sasi21146540@gmail.com" className="relative z-10 text-foreground font-medium hover:text-sky-400 transition-colors">
                    sasi21146540@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Link */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border border-sky-500/20 group-hover:border-sky-500/50 transition-all">
                  <Phone className="text-sky-400 h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <p className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground font-bold">Phone</p>
                  <a href="tel:+917092339414" className="relative z-10 text-foreground font-medium hover:text-sky-400 transition-colors">
                    +91 7092339414
                  </a>
                </div>
              </div>

              {/* Socials */}
              <div className="flex gap-4 mt-12">
                {[
                  { icon: Github, link: "https://github.com/sasi72/" },
                  { icon: Linkedin, link: "https://www.linkedin.com/in/sasidharanv/" },
                  { icon: CodeXml, link: "https://leetcode.com/u/sasidharan72/" },
                ].map((data, i) => (
                  <motion.a
                    key={i}
                    href={data.link}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-12 h-12 rounded-2xl glass flex items-center justify-center border-sky-500/10 hover:border-sky-500/40 text-muted-foreground hover:text-sky-400 transition-all"
                  >
                    <data.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full md:w-2/3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground ml-4">Full Name</label>
                    <Input name="fullname" placeholder="Your Name" required className="bg-background/50 border-white/10 rounded-2xl h-14" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground ml-4">Email Address</label>
                    <Input name="email" type="email" placeholder="mailaddress@mail.com" required className="bg-background/50 border-white/10 rounded-2xl h-14" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground ml-4">Your Message</label>
                  <Textarea name="message" placeholder="Tell me about your vision..." required className="bg-background/50 border-white/10 rounded-2xl min-h-[150px] resize-none" />
                </div>

                <Button type="submit" disabled={isSubmitting} className={`w-full h-16 rounded-2xl font-black text-lg transition-all relative overflow-hidden ${submitted ? "bg-emerald-500" : "bg-sky-500 hover:bg-sky-600"}`}>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {submitted ? "MISSION COMPLETE" : isSubmitting ? "TRANSMITTING..." : "SEND MESSAGE"}
                    {!submitted && !isSubmitting && <Send className="h-5 w-5" />}
                  </span>
                  {isSubmitting && (
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-sky-400 via-blue-600 to-sky-400"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </Button>
              </form>
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
          </div> 
        </div> {/* End of Flex */}

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-muted-foreground font-medium tracking-widest uppercase">
            &copy; 2026 Sasidharan V. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
