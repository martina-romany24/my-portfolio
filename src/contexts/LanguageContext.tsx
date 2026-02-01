import { createContext, useContext, useState, ReactNode } from "react";

type Language = "ar" | "en";

interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

export const translations: Translations = {
  hello: { ar: "مرحباً، أنا", en: "HELLO, I'M" },
  frontendDeveloper: { ar: "مطورة واجهات أمامية", en: "Frontend Developer" },
  heroDescription: {
    ar: "مطورة واجهات أمامية شغوفة متخصصة في React.js، مع خبرة في JavaScript الحديث والتصميم المتجاوب. أبني تطبيقات ويب عالية الأداء وسهلة الاستخدام.",
    en: "A passionate Front-End Developer specializing in React.js, with expertise in modern JavaScript and responsive design. I build intuitive, high-performance web applications.",
  },
  getInTouch: { ar: "تواصل معي", en: "Get In Touch" },
  viewMyWork: { ar: "عرض أعمالي", en: "View My Work" },
  about: { ar: "نبذة عني", en: "About" },
  skills: { ar: "المهارات", en: "Skills" },
  experience: { ar: "الخبرات", en: "Experience" },
  projects: { ar: "المشاريع", en: "Projects" },
  contact: { ar: "التواصل", en: "Contact" },
  resume: { ar: "السيرة الذاتية", en: "Resume" },
  whoAmI: { ar: "من أنا؟", en: "Who Am I?" },
  aboutMe: { ar: "نبذة عني", en: "About Me" },
  aboutDescription1: {
    ar: "مطورة واجهات أمامية شغوفة ومهتمة بالتفاصيل، متخصصة في React.js مع أساس قوي في JavaScript الحديث (ES6+) والتصميم المتجاوب، بالإضافة إلى إلمام بتطوير الواجهات الخلفية.",
    en: "A passionate and detail-oriented Front-End Developer specializing in React.js with a solid foundation in modern JavaScript (ES6+) and responsive design, along with familiarity with back-end development.",
  },
  aboutDescription2: {
    ar: "حاصلة على بكالوريوس علوم حاسب من جامعة أسيوط بتقدير تراكمي 3.5/4.0، ومشروع تخرج بتقدير A+ في تشخيص الأمراض العصبية العضلية باستخدام React و Django و Machine Learning.",
    en: "Bachelor's degree in Computer Science from Assiut University with a GPA of 3.5/4.0, and a graduation project graded A+ in NMD diagnosis using React, Django, and Machine Learning.",
  },
  cleanCode: { ar: "كود نظيف", en: "Clean Code" },
  cleanCodeDesc: { ar: "التزام بأفضل الممارسات", en: "Following best practices" },
  modernDesign: { ar: "تصميم عصري", en: "Modern Design" },
  modernDesignDesc: { ar: "واجهات جذابة وسهلة الاستخدام", en: "Attractive and user-friendly interfaces" },
  highPerformance: { ar: "أداء عالي", en: "High Performance" },
  highPerformanceDesc: { ar: "تطبيقات سريعة ومحسنة", en: "Fast and optimized applications" },
  teamwork: { ar: "عمل جماعي", en: "Collaboration" },
  teamworkDesc: { ar: "تعاون فعال مع الفرق", en: "Effective team collaboration" },
  technicalSkills: { ar: "المهارات التقنية", en: "Technical Skills" },
  whatIMaster: { ar: "ما أتقنه", en: "What I Master" },
  frontend: { ar: "الواجهة الأمامية", en: "Frontend" },
  backend: { ar: "الواجهة الخلفية", en: "Backend" },
  toolsOthers: { ar: "أدوات وغيرها", en: "Tools & Others" },
  languages: { ar: "اللغات", en: "Languages" },
  arabic: { ar: "العربية (اللغة الأم)", en: "Arabic (Native)" },
  english: { ar: "الإنجليزية (طلاقة)", en: "English (Fluent)" },
  french: { ar: "الفرنسية (أساسي)", en: "French (Basic)" },
  myCareer: { ar: "مسيرتي المهنية", en: "My Career" },
  workExperience: { ar: "الخبرة العملية", en: "Work Experience" },
  education: { ar: "التعليم", en: "Education" },
  certificates: { ar: "الشهادات", en: "Certificates" },
  featuredWorks: { ar: "أعمالي المميزة", en: "Featured Works" },
  otherProjects: { ar: "مشاريع أخرى", en: "Other Projects" },
  letsWorkTogether: { ar: "لنعمل معاً", en: "Let's Work Together" },
  contactDescription: {
    ar: "أنا متاحة حالياً للعمل على مشاريع جديدة. لا تتردد في التواصل معي!",
    en: "I'm currently available to work on new projects. Don't hesitate to reach out!",
  },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  phone: { ar: "الهاتف", en: "Phone" },
  location: { ar: "الموقع", en: "Location" },
  sendMessage: { ar: "أرسل رسالة", en: "Send Message" },
  allRightsReserved: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  madeWith: { ar: "صُنع بـ", en: "Made with" },
  availableForWork: { ar: "متاحة للعمل", en: "Available for Work" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  const isRTL = language === "ar";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
