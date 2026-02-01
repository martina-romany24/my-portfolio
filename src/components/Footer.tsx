import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Martina Romany. {t("allRightsReserved")}
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            {t("madeWith")} <Heart className="w-4 h-4 text-primary fill-primary" /> React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
