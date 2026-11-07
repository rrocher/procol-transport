import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { FooterSection } from "@/components/sections/FooterSection";
import { useLanguage } from "@/contexts/LanguageContext";
import { legalContent, type LegalPageKind } from "@/lib/legalContent";

export default function LegalPage({ kind }: { kind: LegalPageKind }) {
  const { language } = useLanguage();
  const copy = legalContent[kind][language];
  const french = language === "fr";
  return (
    <>
      <Header />
      <main className="bg-background px-6 pb-20 pt-32 md:pt-40">
        <article className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Procol inc. · {french ? "Québec, Canada" : "Quebec, Canada"}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{copy.title}</h1>
          <p className="mt-5 text-sm text-muted-foreground">{french ? "Version préparée le 6 novembre 2026" : "Version prepared November 6, 2026"}</p>
          <p className="mt-6 text-lg leading-relaxed">{copy.intro}</p>
          <a href="mailto:info@procol.qc.ca" className="mt-4 inline-block text-primary underline underline-offset-4">info@procol.qc.ca</a>
          <div className="mt-10 space-y-9">
            {copy.sections.map(([heading, body]) => (
              <section key={heading}>
                <h2 className="mb-3 font-display text-2xl font-semibold">{heading}</h2>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </section>
            ))}
          </div>
          <nav aria-label={french ? "Informations légales" : "Legal information"} className="mt-12 flex flex-wrap gap-5 border-t pt-6 text-sm">
            <Link className="underline underline-offset-4" to="/privacy">{french ? "Confidentialité" : "Privacy"}</Link>
            <Link className="underline underline-offset-4" to="/terms">{french ? "Conditions et licence" : "Terms and licence"}</Link>
            <Link className="underline underline-offset-4" to="/support">{french ? "Soutien" : "Support"}</Link>
          </nav>
        </article>
      </main>
      <FooterSection />
    </>
  );
}
