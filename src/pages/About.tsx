import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { Linkedin, Mail, Phone } from "lucide-react";

const PIERRE_LINKEDIN = "https://www.linkedin.com/in/pierre-boulay-4b818219/";

const MEMBERS = [
  {
    name: "Virgo Edgar",
    roleKey: "team.virgo.role",
    image: "/team/virgo-edgar.jpg",
    altKey: "team.virgo.alt",
    quoteKeys: ["team.virgo.q1", "team.virgo.q2", "team.virgo.q3", "team.virgo.q4"],
  },
  {
    name: "François Marceau",
    roleKey: "team.francois.role",
    image: "/team/francois-marceau.jpg",
    altKey: "team.francois.alt",
    quoteKeys: [
      "team.francois.q1",
      "team.francois.q2",
      "team.francois.q3",
      "team.francois.q4",
    ],
  },
] as const;

type Member = (typeof MEMBERS)[number];

const portraitClass =
  "aspect-[3/4] w-full max-w-sm rounded-2xl object-cover object-[center_20%]";

const TeamPortrait = ({ member }: { member: Member }) => {
  const { t } = useLanguage();

  return <img src={member.image} alt={t(member.altKey)} className={portraitClass} />;
};

const TeamQuote = ({ member }: { member: Member }) => {
  const { t } = useLanguage();

  return (
    <blockquote>
      <div className="space-y-4 text-lg leading-relaxed text-foreground md:text-xl">
        {member.quoteKeys.map((key) => (
          <p key={key}>{t(key)}</p>
        ))}
      </div>
      <footer className="mt-6">
        <p className="font-display text-2xl font-bold text-foreground">{member.name}</p>
        <p className="mt-1 text-base text-muted-foreground">{t(member.roleKey)}</p>
      </footer>
    </blockquote>
  );
};

const TeamMember = ({ member, flip }: { member: Member; flip: boolean }) => (
  <article className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
    <div className={flip ? "md:order-2" : undefined}>
      <TeamPortrait member={member} />
    </div>
    <TeamQuote member={member} />
  </article>
);

const Founder = () => {
  const { t } = useLanguage();

  return (
    <article className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
      <img
        src="/team/pierre-boulay.jpg"
        alt={t("team.pierre.alt")}
        className={portraitClass}
      />
      <div>
        <p className="font-display text-2xl font-bold text-foreground">Pierre Boulay</p>
        <p className="mt-1 text-base text-muted-foreground">{t("team.pierre.role")}</p>
        <a
          href={PIERRE_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("team.pierre.linkedin")}
          className="mt-5 inline-flex items-center gap-2 text-base font-medium text-primary hover:underline"
        >
          <Linkedin className="h-5 w-5" aria-hidden />
          LinkedIn
        </a>
      </div>
    </article>
  );
};

const AboutTeam = () => {
  const { t } = useLanguage();

  return (
    <section id="equipe" className="mb-20 md:mb-28">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="font-display text-4xl font-bold text-foreground md:text-5xl">
          {t("team.headline")}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground md:text-xl">
          {t("team.subheadline")}
        </p>
      </div>
      <div className="space-y-16 md:space-y-24">
        <Founder />
        {MEMBERS.map((member, index) => (
          <TeamMember key={member.name} member={member} flip={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

const AboutHeading = ({ children }: { children: string }) => (
  <h2 className="mb-5 font-display text-3xl font-bold text-foreground md:text-4xl">{children}</h2>
);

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

  return (
    <main className="section-full py-16 md:py-24">
      <div className="section-full-inner">
        <h1 className="page-title mb-6">
          {t("about.title")}
        </h1>
        <p className="page-lead mb-16">
          {t("about.intro")}
        </p>

        <AboutTeam />

        <div className="mx-auto max-w-3xl">
          <section className="mb-14">
            <AboutHeading>{t("about.historique")}</AboutHeading>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              {historyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          <section className="mb-14">
            <AboutHeading>{t("about.missionTitle")}</AboutHeading>
            <p className="text-lg leading-relaxed text-muted-foreground">{t("about.mission")}</p>
          </section>
        </div>

        <div className="mx-auto mb-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-4 font-display text-2xl font-semibold text-foreground">
              {t("about.servicesTitle")}
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted-foreground">
              {services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-4 font-display text-2xl font-semibold text-foreground">
              {t("about.approachTitle")}
            </h3>
            <p className="text-lg leading-relaxed text-muted-foreground">{t("about.approach")}</p>
          </div>
        </div>

        <section className="mx-auto mb-14 max-w-3xl">
          <AboutHeading>{t("about.recognitionTitle")}</AboutHeading>
          <p className="text-lg leading-relaxed text-muted-foreground">{t("about.recognition")}</p>
        </section>

        <section className="mx-auto max-w-5xl">
          <AboutHeading>{t("about.contactTitle")}</AboutHeading>
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href="mailto:info@procol.qc.ca"
              className="rounded-xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/40"
            >
              <Mail className="mx-auto mb-3 h-5 w-5 text-primary" aria-hidden />
              <span className="block font-display text-xl font-semibold text-foreground">
                {t("about.email")}
              </span>
              <span className="mt-1 block text-lg text-primary">info@procol.qc.ca</span>
            </a>
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <Phone className="mx-auto mb-3 h-5 w-5 text-primary" aria-hidden />
              <span className="block font-display text-xl font-semibold text-foreground">
                {t("about.phone")}
              </span>
              <span className="mt-1 block text-lg text-muted-foreground">(514) 336-8551</span>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <Phone className="mx-auto mb-3 h-5 w-5 text-primary" aria-hidden />
              <span className="block font-display text-xl font-semibold text-foreground">
                {t("about.tollFree")}
              </span>
              <span className="mt-1 block text-lg text-muted-foreground">1 (877) 917-4777</span>
            </div>
          </div>
        </section>
      </div>
    </main>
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
