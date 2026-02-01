import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, isRTL } = useLanguage();

  const skillCategories = [
    {
      title: t("frontend"),
      skills: [
        { name: "React.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript (ES6+)", level: 95 },
        { name: "Next.js", level: 80 },
        { name: "Angular", level: 75 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "SASS", level: 85 },
      ],
    },
    {
      title: t("backend"),
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Python/Django", level: 75 },
        { name: "RESTful APIs", level: 90 },
        { name: "MongoDB", level: 75 },
        { name: "NestJS", level: 70 },
      ],
    },
    {
      title: t("toolsOthers"),
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Unit Testing", level: 75 },
        { name: "PWA", level: 70 },
        { name: "AI Tools", level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/50 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm text-primary font-semibold tracking-widest uppercase mb-4">
            {t("technicalSkills")}
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            {t("whatIMaster")}
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-card"
            >
              <h4 className="text-xl font-display font-bold text-foreground mb-8 flex items-center gap-3">
                <span className="w-3 h-3 bg-primary rounded-full" />
                {category.title}
              </h4>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: catIndex * 0.2 + skillIndex * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick skill tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">{t("languages")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[t("arabic"), t("english"), t("french")].map((lang) => (
              <span
                key={lang}
                className="px-6 py-3 bg-card border border-border rounded-full text-foreground font-medium hover:border-primary/50 transition-colors shadow-card"
              >
                {lang}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
