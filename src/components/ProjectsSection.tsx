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
      title: "PMD Marketing Agency",
      description: isRTL 
        ? "موقع ويب احترافي لوكالة تسويق رقمي مع تصميم عصري وواجهة مستخدم تفاعلية"
        : "Professional website for digital marketing agency with modern design and interactive UI",
      tech: ["React.js", "Django", "Python", "TypeScript", "TailwindCSS", "Framer Motion"],
      featured: true,
      liveLink: "https://pmd360.agency/",
    },
    {
      title: "Airbrush Website Redesign",
      description: isRTL 
        ? "إعادة تصميم كاملة لموقع Airbrush مع واجهة مستخدم حديثة وتجربة مستخدم محسّنة"
        : "Complete redesign of Airbrush website with modern UI and enhanced user experience",
      tech: ["React.js", "TypeScript", "TailwindCSS", "Framer Motion", "Next.js"],
      featured: true,
      liveLink: "https://ai-brush-hero-redesign-l5c3q0ede-martinas-projects-2f9711a0.vercel.app/",
    },
    {
      title: "Social Media Platform",
      description: isRTL 
        ? "منصة تواصل اجتماعي شاملة مع ميزات النشر والتواصل ومتابعة المستخدمين"
        : "Complete social media platform with posting, messaging, and user interaction features",
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io", "TailwindCSS"],
      featured: true,
      liveLink: "https://social-media-app-main-nu.vercel.app/login",
    },

    {
      title: "Master Mind Company",
      description: isRTL 
        ? "موقع ويب احترافي لشركة Master Mind مع حلول مبتكرة وتصميم عصري"
        : "Professional website for Master Mind company with innovative solutions and modern design",
      tech: ["React.js", "TypeScript", "TailwindCSS", "Next.js", "Framer Motion"],
      featured: true,
      GithubLink: "https://github.com/martina-romany24/master-mind-landing",
    },
    {
      title: "E-Learning Platform",
      description: isRTL
        ? "منصة تعليمية تفاعلية مع نظام دورات ومتابعة التقدم"
        : "Interactive learning platform with courses and progress tracking",
      tech: ["HTML", "CSS", "JavaScript (ES6+)"],
      featured: true,
      GithubLink: "https://github.com/martina-romany24/E-Learning-Platform",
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
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.liveLink && (
                    <a 
                      href={project.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
                    >
                      {isRTL ? "معاينة مباشرة" : "Live Preview"}
                      <svg 
                        className="w-4 h-4" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                        />
                      </svg>
                    </a>
                  )}
                  {project.GithubLink && (
                    <a 
                      href={project.GithubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
                    >
                      {isRTL ? "كود المصدر" : "Source Code"}
                      <svg 
                        className="w-4 h-4" 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}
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
