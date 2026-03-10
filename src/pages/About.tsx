import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Award,
  Building2,
  Lightbulb,
  Mail,
  Phone,
  Target,
  Users,
} from "lucide-react";

const AboutContent = () => {
  const { t } = useLanguage();

  const historyParagraphs = [
    t("about.history1"),
    t("about.history2"),
    t("about.history3"),
    t("about.history4"),
    t("about.history5"),
  ];

  const services = [
    t("about.service1"),
    t("about.service2"),
    t("about.service3"),
    t("about.service4"),
    t("about.service5"),
  ];

  const iconClass = "h-6 w-6 shrink-0 text-primary";

  return (
    <div className="min-h-screen bg-background">
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-8">
            {t("about.title")}
          </h1>
          <p className="text-muted-foreground text-center text-lg leading-relaxed mb-12">
            {t("about.intro")}
          </p>

          <section className="mb-12">
            <h2 className="flex items-center gap-3 text-xl font-bold text-foreground mb-6">
              <Building2 className={iconClass} aria-hidden />
              {t("about.historique")}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {historyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
              <Target className={iconClass} aria-hidden />
              {t("about.missionTitle")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("about.mission")}
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="rounded-lg bg-muted/50 border border-border/50 p-6">
              <h3 className="flex items-center gap-3 text-lg font-bold text-foreground mb-4">
                <Users className={iconClass} aria-hidden />
                {t("about.servicesTitle")}
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {services.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-muted/50 border border-border/50 p-6">
              <h3 className="flex items-center gap-3 text-lg font-bold text-foreground mb-4">
                <Lightbulb className={iconClass} aria-hidden />
                {t("about.approachTitle")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.approach")}
              </p>
            </div>
          </div>

          <section className="mb-12">
            <div className="rounded-lg bg-muted/50 border border-border/50 p-6">
              <h2 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                <Award className={iconClass} aria-hidden />
                {t("about.recognitionTitle")}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.recognition")}
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground text-center mb-8">
              {t("about.contactTitle")}
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <a
                href="mailto:info@procol.qc.ca"
                className="rounded-lg bg-muted/50 border border-border/50 p-6 flex flex-col items-center text-center hover:bg-muted/70 transition-colors"
              >
                <Mail className={`${iconClass} mb-2`} aria-hidden />
                <span className="font-medium text-foreground">
                  {t("about.email")}
                </span>
                <span className="text-sm text-primary underline mt-1">
                  info@procol.qc.ca
                </span>
              </a>
              <div className="rounded-lg bg-muted/50 border border-border/50 p-6 flex flex-col items-center text-center">
                <Phone className={`${iconClass} mb-2`} aria-hidden />
                <span className="font-medium text-foreground">
                  {t("about.phone")}
                </span>
                <span className="text-sm text-muted-foreground mt-1">
                  (514) 336-8551
                </span>
              </div>
              <div className="rounded-lg bg-muted/50 border border-border/50 p-6 flex flex-col items-center text-center">
                <Phone className={`${iconClass} mb-2`} aria-hidden />
                <span className="font-medium text-foreground">
                  {t("about.tollFree")}
                </span>
                <span className="text-sm text-muted-foreground mt-1">
                  1 (877) 917-4777
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AboutContent />
      <FooterSection />
    </div>
  );
};

export default About;
