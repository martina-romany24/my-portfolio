import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, isRTL } = useLanguage();

  const contactInfo = [
    { icon: Mail, label: t("email"), value: "martinaromany289@gmail.com", href: "mailto:martinaromany289@gmail.com" },
    { icon: Phone, label: t("phone"), value: "+20 109 084 4018", href: "tel:+201090844018" },
    { icon: MapPin, label: t("location"), value: "Cairo, Egypt", href: "#" },
  ];

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/martina-romany24" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/martina-romany/" },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm text-primary font-semibold tracking-widest uppercase mb-4">
            {t("contact")}
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            {t("letsWorkTogether")}
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("contactDescription")}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border shadow-card text-center hover:shadow-elevated hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <info.icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-muted-foreground text-sm mb-1">{info.label}</p>
                <p className="text-foreground font-medium">{info.value}</p>
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <Button
              size="lg"
              className="bg-gradient-primary text-primary-foreground font-semibold px-10 py-6 text-lg glow-primary hover:glow-strong hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="mailto:martinaromany289@gmail.com">
                <Send className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {t("sendMessage")}
              </a>
            </Button>

            <div className="flex justify-center gap-6 mt-10">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-card border border-border rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
