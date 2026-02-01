import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, isRTL } = useLanguage();

  const experiences = [
    {
      title: "Freelance Shopify Frontend Developer",
      company: "Remotely",
      date: "08/2025 – 10/2025",
      description: isRTL 
        ? "تطوير واجهات متاجر Shopify باستخدام React, TypeScript, Tailwind"
        : "Developing Shopify store interfaces using React, TypeScript, Tailwind",
    },
    {
      title: "Freelance Frontend Developer",
      company: "Remotely",
      date: "07/2024 – present",
      description: isRTL
        ? "بناء تطبيقات ويب مخصصة للعملاء باستخدام React.js والتقنيات الحديثة"
        : "Building custom web applications for clients using React.js and modern technologies",
    },
    {
      title: "Full Stack MERN Developer Intern",
      company: "Information Technology Institute (ITI) - Sohag",
      date: "03/2025 – 07/2025",
      description: isRTL
        ? "تدريب مكثف على MERN Stack مع التركيز على بناء تطبيقات full-stack"
        : "Intensive training on MERN Stack with focus on building full-stack applications",
    },
    {
      title: "Front-end Developer",
      company: "Ramzy Tech Agency",
      date: "09/2023 – 01/2024",
      description: isRTL
        ? "بناء تطبيقات ويب متجاوبة ومتكاملة مع APIs باستخدام React.js"
        : "Building responsive web applications integrated with APIs using React.js",
    },
  ];

  const education = [
    {
      title: isRTL ? "بكالوريوس علوم حاسب" : "Bachelor's in Computer Science",
      institution: isRTL ? "جامعة أسيوط - قسم المعلوماتية الحيوية" : "Assiut University - Bioinformatics Dept.",
      date: "09/2019 – 06/2023",
      description: isRTL 
        ? "GPA: 3.5/4.0 | مشروع تخرج A+: موقع تشخيص NMD"
        : "GPA: 3.5/4.0 | A+ Graduation Project: NMD Diagnosis Website",
    },
  ];

  return (
    <section id="experience" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm text-primary font-semibold tracking-widest uppercase mb-4">
            {t("experience")}
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            {t("myCareer")}
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h4 className="text-2xl font-display font-bold text-foreground">{t("workExperience")}</h4>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
              <div className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-0 bottom-0 w-0.5 bg-border`} />

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative ${isRTL ? 'pr-12' : 'pl-12'}`}
                  >
                    {/* Timeline dot */}
                    <div className={`absolute ${isRTL ? 'right-2' : 'left-2'} top-2 w-5 h-5 bg-card border-2 border-primary rounded-full z-10`} />
                    
                    <div className="bg-card p-6 rounded-xl border border-border shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300">
                      <span className="text-primary text-sm font-medium">{exp.date}</span>
                      <h5 className="text-lg font-display font-semibold text-foreground mt-2">
                        {exp.title}
                      </h5>
                      <p className="text-muted-foreground text-sm mt-1">{exp.company}</p>
                      <p className="text-muted-foreground mt-3 leading-relaxed">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <h4 className="text-2xl font-display font-bold text-foreground">{t("education")}</h4>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-card p-8 rounded-xl border border-border shadow-card"
                >
                  <span className="text-primary text-sm font-medium">{edu.date}</span>
                  <h5 className="text-xl font-display font-semibold text-foreground mt-2">
                    {edu.title}
                  </h5>
                  <p className="text-muted-foreground mt-1">{edu.institution}</p>
                  <p className="text-foreground mt-4 leading-relaxed">{edu.description}</p>
                </motion.div>
              ))}

              {/* Certificates */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-card p-8 rounded-xl border border-border shadow-card"
              >
                <h5 className="text-xl font-display font-semibold text-foreground mb-4">
                  {t("certificates")}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {[
                    "MongoDB Atlas Administrator",
                    "HTML, CSS, JS Fundamentals",
                    "Innovegypt Program",
                    "MaharaTech-ITIMooca",
                  ].map((cert) => (
                    <span
                      key={cert}
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
