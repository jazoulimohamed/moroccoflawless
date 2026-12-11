import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, FileText, MapPin, Phone, Mail, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/legal-notice")({
  head: () => ({
    meta: [
      { title: "Legal Notice | Morocco Flawless Travel SARL AU" },
      {
        name: "description",
        content:
          "Legal information for Morocco Flawless Travel SARL AU, a registered Moroccan travel company based in Marrakech. Trade Register RC 127549, Tax ID IF 52570241, ICE 003629086000004.",
      },
      { property: "og:title", content: "Legal Notice | Morocco Flawless Travel SARL AU" },
      {
        property: "og:description",
        content:
          "Registered travel company based in Marrakech, Morocco. Legal registration and contact details.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LegalNoticePage,
});

function LegalNoticePage() {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Legal Notice
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Company Legal Information
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Official legal details for Morocco Flawless Travel, a registered Moroccan travel company.
        </p>
      </div>

      {/* Company Identity */}
      <div className="bg-card p-8 sm:p-10 rounded-3xl border border-border/60 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-border/50 pb-3">
          <Building2 className="w-6 h-6 text-accent" />
          <h2 className="font-serif text-2xl font-bold text-foreground">Company Identity</h2>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Legal Company Name
            </dt>
            <dd className="text-sm font-semibold text-foreground mt-1">{BRAND.legalName}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Business Name
            </dt>
            <dd className="text-sm font-semibold text-foreground mt-1">{BRAND.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Company Type
            </dt>
            <dd className="text-sm text-foreground mt-1">{BRAND.companyType}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Trade Register (RC)
            </dt>
            <dd className="text-sm text-foreground mt-1">{BRAND.tradeRegister}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Tax Identification (IF)
            </dt>
            <dd className="text-sm text-foreground mt-1">{BRAND.taxId}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              ICE
            </dt>
            <dd className="text-sm text-foreground mt-1">{BRAND.ice}</dd>
          </div>
        </dl>
      </div>

      {/* Registered Office — Morocco */}
      <div className="bg-card p-8 sm:p-10 rounded-3xl border border-border/60 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-border/50 pb-3">
          <MapPin className="w-6 h-6 text-accent" />
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Registered Office — Morocco
          </h2>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">{BRAND.registeredOffice}</p>
            <p className="text-xs text-muted-foreground mt-1">Marrakech, Morocco</p>
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div className="bg-card p-8 sm:p-10 rounded-3xl border border-border/60 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-border/50 pb-3">
          <FileText className="w-6 h-6 text-accent" />
          <h2 className="font-serif text-2xl font-bold text-foreground">Contact Details</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Phone
              </p>
              <a
                href={BRAND.phoneTel}
                className="text-sm text-foreground hover:text-accent mt-0.5 block"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                WhatsApp
              </p>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-foreground hover:text-accent mt-0.5 block"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-sm text-foreground hover:text-accent mt-0.5 block"
              >
                {BRAND.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Website
              </p>
              <span className="text-sm text-foreground mt-0.5 block">
                www.MoroccoFlawlessTravel.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Director / Manager note */}
      <div className="bg-secondary/40 p-8 rounded-3xl border border-border/60 space-y-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-accent" />
          <h2 className="font-serif text-xl font-bold text-foreground">Director / Manager</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{BRAND.legalName}</p>
        <p className="text-xs text-muted-foreground">
          Email:{" "}
          <a href={`mailto:${BRAND.email}`} className="hover:text-accent">
            {BRAND.email}
          </a>
        </p>
      </div>

      {/* Footer links */}
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/terms">Terms & Conditions</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/privacy-policy">Privacy Policy</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/contact">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
}
