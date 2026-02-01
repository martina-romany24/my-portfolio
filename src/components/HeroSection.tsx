import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => {
  const { t, isRTL } = useLanguage();


  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-hero pt-20">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={isRTL ? 'lg:order-1' : ''}
          >
            <motion.p 
              className="text-primary font-semibold mb-4 tracking-wider uppercase text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t("hello")}
            </motion.p>
            
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-4 text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Martina Romany
            </motion.h1>
            
            <motion.h2 
              className="text-2xl md:text-3xl lg:text-4xl text-primary font-display font-semibold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {t("frontendDeveloper")}
            </motion.h2>
            
            <motion.p 
              className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {t("heroDescription")}
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button 
                size="lg" 
                className="bg-gradient-primary text-primary-foreground font-semibold px-8 glow-primary hover:glow-strong transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                {t("getInTouch")}
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 px-8 font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                {t("viewMyWork")}
              </Button>
            </motion.div>

            <motion.div 
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <a 
                href="https://github.com/martina-romany24"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/martina-romany/"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:martinaromany289@gmail.com"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Photo with Animated Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`relative flex items-center justify-center ${isRTL ? 'lg:order-2' : ''}`}
          >
            {/* Outer gradient glow ring - fades from photo edge to background */}
            <div 
              className="absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full"
              style={{
                background: 'radial-gradient(circle, transparent 48%, hsl(200 50% 85% / 0.5) 50%, hsl(200 40% 90% / 0.35) 65%, hsl(200 30% 95% / 0.15) 85%, transparent 100%)'
              }}
            />
            
            {/* Photo container without border */}
            <motion.div
              className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src={profilePhoto} 
                alt="Martina Romany" 
                className="w-full h-full object-cover object-[center_20%]"
              />
            </motion.div>

            {/* React.js badge - top right on the ring */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5, delay: 1 }}
  className="absolute top-[10%] right-[20%] md:top-[15%] md:right-[8%]"
>
  <motion.div 
    className="px-4 py-2 bg-card rounded-full shadow-elevated border border-border text-sm font-medium text-foreground"
    animate={{ y: [0, -5, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  >
    React.js
  </motion.div>
</motion.div>

{/* TypeScript badge - bottom left on the ring */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5, delay: 1.2 }}
  className="absolute bottom-[15%] left-[16%] md:bottom-[20%] md:left-[3%]"
>
  <motion.div 
    className="px-4 py-2 bg-card rounded-full shadow-elevated border border-border text-sm font-medium text-foreground"
    animate={{ y: [0, -5, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
  >
    TypeScript
  </motion.div>
</motion.div>

            {/* Next.js badge - bottom left on the ring, parallel to TypeScript */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="absolute bottom-[35%] left-[-5%] md:left-[-2%]"
            >
              <motion.div 
                className="px-4 py-2 bg-card rounded-full shadow-elevated border border-border text-sm font-medium text-foreground"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                Next.js
              </motion.div>
            </motion.div> */}

            {/* Download button - bottom right corner */}
            {/* <motion.a
              href="#"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="absolute bottom-2 right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-elevated hover:scale-110 transition-transform"
            >
              <Download size={20} />
            </motion.a> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
