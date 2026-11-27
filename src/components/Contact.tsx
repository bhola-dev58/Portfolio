import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Github, Linkedin, Code2, Send, Copy, Check, MessageSquare, ExternalLink } from "lucide-react";
import { useProfile, messages as messagesApi } from "@/lib/api";
import { toast } from "sonner";

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data: profile } = useProfile();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!profile) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const personalEmail = profile.email_personal || "bhola.dev58@gmail.com";
  const locationLabel = "Bengaluru, Karnataka, India (Open to On-site / Remote)";

  const socialLinks = [
    { icon: Github, label: "GitHub", href: profile.github, color: "hover:text-primary" },
    { icon: Linkedin, label: "LinkedIn", href: profile.linkedin, color: "hover:text-secondary" },
    { icon: Code2, label: "LeetCode", href: profile.leetcode, color: "hover:text-primary" },
    { icon: MessageSquare, label: "WhatsApp", href: "https://wa.me/919198709984?text=Hi%20Bhola,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect!", color: "hover:text-emerald-500" },
  ];

  return (
    <section id="contact" className="py-16  px-4 sm:px-6 lg:px-8 flex items-center justify-center ">
      <div className="container px-0 mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="p-5 sm:p-6 md:p-8 card-shadow bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl shadow-sm hover:border-primary/50 transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-4 text-card-foreground">Contact Information</h3>
                  <div className="space-y-4">
                    {/* Location (City-level only for privacy) */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="p-2.5 rounded-full bg-primary/10 shrink-0">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-muted-foreground font-medium">Location</p>
                        <p className="text-xs sm:text-sm leading-snug text-card-foreground font-medium">{locationLabel}</p>
                      </div>
                    </motion.div>

                    {/* Visible Personal Email */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="p-2.5 rounded-full bg-primary/10 shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-muted-foreground font-medium">Email</p>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <a
                            href={`mailto:${personalEmail}`}
                            className="text-xs sm:text-sm leading-snug font-medium text-card-foreground hover:text-primary hover:underline break-all transition-colors"
                          >
                            {personalEmail}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(personalEmail, "Email")}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border border-border text-[11px] font-medium transition-colors"
                            title="Copy email address"
                            aria-label="Copy email address"
                          >
                            {copiedField === "Email" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                            {copiedField === "Email" ? "Copied" : "Copy"}
                          </button>
                        </div>
                      </div>
                    </motion.div>

                    {/* Visible Direct Message / WhatsApp */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="p-2.5 rounded-full bg-primary/10 shrink-0">
                        <MessageSquare className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-muted-foreground font-medium">WhatsApp / Direct Message</p>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <a
                            href="https://wa.me/919198709984?text=Hi%20Bhola,%20I%20reviewed%20your%20portfolio%20bhola-yadav.vercel.app%20and%20would%20like%20to%20discuss%20an%20opportunity!"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm leading-snug font-medium text-card-foreground hover:text-primary hover:underline transition-colors"
                          >
                            <span>+91 9198709984</span>
                            <ExternalLink className="w-3 h-3 text-muted-foreground" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy("+91 9198709984", "WhatsApp")}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border border-border text-[11px] font-medium transition-colors"
                            title="Copy WhatsApp number"
                            aria-label="Copy WhatsApp number"
                          >
                            {copiedField === "WhatsApp" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                            {copiedField === "WhatsApp" ? "Copied" : "Copy"}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  <div className="mt-6 pt-5 border-t border-border/60">
                    <h4 className="text-sm font-bold mb-3 text-card-foreground">Connect With Me</h4>
                    <div className="flex gap-3">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ rotateY: 180, scale: 1.12 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className={`p-2.5 rounded-full bg-muted/70 hover:bg-muted ${social.color} transition-all border border-border shadow-sm cursor-pointer`}
                          aria-label={social.label}
                        >
                          <social.icon className="w-4 h-4" />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-2 text-card-foreground">Let's Work Together</h3>
                  <p className="text-xs sm:text-sm leading-snug text-muted-foreground mb-4">I'm currently open for Software Engineering and AI opportunities. Send me a message directly!</p>
                  <ContactForm />
                  <div className="mt-5 p-4 bg-muted/40 rounded-xl border border-border/60">
                    <h4 className="text-xs sm:text-sm font-bold mb-1.5 text-secondary">Current Status</h4>
                    <p className="text-xs leading-snug text-muted-foreground font-medium">🎓 {profile.status_text || "Final-Year B.E. CSE, CMRIT Bengaluru"}</p>
                    <p className="text-xs leading-snug text-muted-foreground font-medium mt-1">💼 {profile.open_for || "Seeking SDE / Full-Stack & AI Developer roles in Bangalore & Remote"}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await messagesApi.create({ name, email, message });
      if (error) throw new Error(error);
      toast.success("Message sent successfully! I will reply soon.");
      setName(""); setEmail(""); setMessage("");
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast.error("Could not send message right now. Please use the Send Email button.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div><Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required className="h-9 text-xs sm:text-sm bg-background/60 border-border/60" /></div>
      <div><Input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-9 text-xs sm:text-sm bg-background/60 border-border/60" /></div>
      <div><Textarea placeholder="Your Message..." value={message} onChange={(e) => setMessage(e.target.value)} required className="min-h-[100px] text-xs sm:text-sm bg-background/60 border-border/60" /></div>
      <Button type="submit" className="w-full h-9 gap-2 text-xs sm:text-sm bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" disabled={loading}>{loading ? "Sending..." : <>Send Message <Send size={14} /></>}</Button>
    </form>
  );
};