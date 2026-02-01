import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, isRTL } = useLanguage();

  const projects = [
    {
      title: "NMD Diagnosis Website",
      description: isRTL 
        ? "موقع لتشخيص الأمراض العصبية العضلية باستخدام الذكاء الاصطناعي - مشروع تخرج بتقدير A+"
        : "NMD diagnosis website using AI - A+ Graduation Project",
      tech: ["React.js", "Django", "Machine Learning", "Bootstrap"],
      featured: true,
    },
    {
      title: "E-commerce Template",
      description: isRTL 
        ? "قالب متجر إلكتروني متكامل مع سلة تسوق ونظام طلبات"
        : "Complete e-commerce template with cart and order system",
      tech: ["Angular 20", "TypeScript", "SCSS"],
      featured: true,
    },
    {
      title: "E-Learning Platform",
      description: isRTL
        ? "منصة تعليمية تفاعلية مع نظام دورات ومتابعة التقدم"
        : "Interactive learning platform with courses and progress tracking",
      tech: ["HTML", "CSS", "JavaScript (ES6+)"],
      featured: true,
    },
    {
      title: "ChatGPT Clone",
      description: isRTL
        ? "استنساخ لواجهة ChatGPT مع تكامل API للذكاء الاصطناعي"
        : "ChatGPT interface clone with AI API integration",
      tech: ["HTML", "CSS", "JavaScript", "API"],
      featured: false,
    },
    {
      title: "Blog Website",
      description: isRTL
        ? "موقع مدونة ديناميكي مع نظام إدارة محتوى"
        : "Dynamic blog website with content management system",
      tech: ["React.js", "RESTful APIs", "Bootstrap"],
      featured: false,
    },
    {
      title: "Task Manager System",
      description: isRTL
        ? "نظام إدارة مهام متكامل مع تصنيف وتتبع المهام"
        : "Complete task management system with categorization and tracking",
      tech: ["Node.js", "Express", "MongoDB"],
      featured: false,
    },
  ];

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32 bg-muted/50 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm text-primary font-semibold tracking-widest uppercase mb-4">
            {t("projects")}
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            {t("featuredWorks")}
          </h3>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative bg-card rounded-2xl border border-border shadow-card overflow-hidden hover:shadow-elevated hover:border-primary/50 transition-all duration-500"
            >
              {/* Project visual placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative overflow-hidden">
                <Code2 className="w-16 h-16 text-primary/30 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              <div className="p-6">
                <h4 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h4 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            {t("otherProjects")}
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <Code2 className="w-8 h-8 text-primary" />
                </div>
                <h5 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h5>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="text-center mt-12">
          <a href="/FrontendDeveloper-Martina-Romany.pdf" target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 font-semibold px-6 py-3 rounded-full"
            >
              {isRTL ? "تحقق من جميع المشاريع في السيرة الذاتية" : "Check all projects in CV"}
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
