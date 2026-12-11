import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  Mountain,
  Sun,
  Sparkles,
  UtensilsCrossed,
  Landmark,
  ArrowRight,
  Quote,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/data";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "Meet The Founder — Noureddine | Morocco Flawless Travel" },
      {
        name: "description",
        content:
          "Noureddine, founder of Morocco Flawless Travel, shares his story growing up in an Amazigh village in the Atlas Mountains and his vision for personal, authentic Moroccan travel.",
      },
      { property: "og:title", content: "Meet The Founder — Noureddine | Morocco Flawless Travel" },
      {
        property: "og:description",
        content:
          "A love for Morocco turned into a way of travel. Meet Noureddine, founder of Morocco Flawless Travel.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGES.founderPortrait },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMAGES.founderPortrait },
    ],
  }),
  component: FounderPage,
});

const SPECIALTIES = [
  {
    icon: Building2,
    title: "Cities & Culture",
    description:
      "Discover Marrakech, Fes, Chefchaouen, Essaouira and Morocco's imperial cities through private guided experiences and authentic local encounters.",
  },
  {
    icon: Mountain,
    title: "Atlas Mountains & Amazigh Villages",
    description:
      "Explore mountain landscapes, traditional villages, local homes and the Amazigh culture.",
  },
  {
    icon: Sun,
    title: "Sahara Desert Adventures",
    description:
      "Experience camel rides at sunset, luxury desert camps, spectacular landscapes and unforgettable nights beneath the stars.",
  },
  {
    icon: Sparkles,
    title: "Tailor-Made & Luxury Travel",
    description:
      "Private journeys, boutique riads, luxury camps, carefully selected hotels, private transportation and personalized experiences.",
  },
  {
    icon: UtensilsCrossed,
    title: "Culinary Experiences",
    description:
      "Visit local markets, learn traditional Moroccan recipes and share meals with the people who make Moroccan hospitality so special.",
  },
  {
    icon: Landmark,
    title: "History & Heritage",
    description:
      "Discover Morocco's ancient medinas, monuments, kasbahs and historic sites with knowledgeable local guides.",
  },
];

function FounderPage() {
  return (
    <div className="space-y-16 py-12 px-4 sm:px-8 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="text-center space-y-5">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Meet The Founder
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          A Love for Morocco, Turned Into a Way of Travel
        </h1>
      </div>

      {/* Founder portrait */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/60 max-w-2xl mx-auto bg-muted">
        <div className="aspect-[3/4] sm:aspect-[4/5] max-h-[580px] w-full relative">
          <img
            src={IMAGES.founderPortrait}
            alt="Noureddine, Founder of Morocco Flawless Travel, at the summit of Mount M'Goun (4,071 m) in the Atlas Mountains"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gold bg-primary/80 backdrop-blur-md px-3 py-1 rounded-full inline-block">
              Founder & Local Mountain Expert
            </span>
            <p className="font-serif text-2xl font-bold">Noureddine</p>
            <p className="text-xs text-white/90">
              Atlas Mountains native · Summit of Mount M'Goun (4,071 m), Morocco
            </p>
          </div>
        </div>
      </div>

      {/* Main first-person story */}
      <article className="space-y-6 text-foreground">
        <div className="space-y-4">
          <p className="text-base sm:text-lg leading-relaxed">
            My name is <strong>Noureddine</strong>, and Morocco has been home to me for as long as I
            can remember.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            I grew up in an Amazigh village in the Atlas Mountains, surrounded by dramatic
            landscapes, simple traditions, and a community where hospitality was never something you
            had to learn — it was simply the way we lived.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            I began my journey in tourism as a guide, sharing the country I already knew by heart
            with travelers from around the world. Along the way, I discovered that the most
            memorable moments were rarely the ones found on a checklist.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            They were the moments in between.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            A cup of mint tea with a local family. A conversation with a craftsman in his workshop.
            Walking through a quiet village in the Atlas Mountains. Getting lost in the narrow
            streets of a medina. Watching the sunset over the Sahara and realizing there is nowhere
            else you would rather be.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Those experiences showed me the Morocco I wanted travelers to discover.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            So I created <strong>Morocco Flawless Travel</strong> with a simple idea: travel should
            feel personal, authentic, and effortless.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Today, I work with a dedicated local team that shares the same passion to create private
            and tailor-made tours for travelers who want to experience Morocco beyond the usual
            tourist routes. From luxury stays and private tours to desert adventures, culinary
            experiences, mountain villages and cultural encounters, every journey is carefully
            designed around the people traveling and the way they want to experience Morocco.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            For me, luxury is not only about beautiful hotels or comfortable vehicles. It is also
            about having the right people around you, discovering places at your own pace, feeling
            genuinely welcomed, and knowing that every detail has been thoughtfully taken care of.
          </p>
          <p className="text-base sm:text-lg leading-relaxed font-medium">
            This is the Morocco I grew up with.
          </p>
          <p className="text-base sm:text-lg leading-relaxed font-medium text-accent">
            And it would be my pleasure to share it with you.
          </p>
        </div>
      </article>

      {/* What we Specialize In */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            What We Specialize In
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Six Ways to Experience Morocco
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SPECIALTIES.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.title}
                className="bg-card p-6 rounded-2xl border border-border/60 hover:shadow-lg transition-all space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">{spec.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{spec.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* How I Got Into Travel */}
      <div className="bg-secondary/40 p-8 sm:p-10 rounded-3xl border border-border/60 space-y-5">
        <h2 className="font-serif text-2xl font-bold text-foreground">How I Got Into Travel</h2>
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            I didn't discover Morocco through travel. I discovered travel through Morocco.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Growing up in the Atlas Mountains gave me a natural connection to the landscapes,
            traditions and people that make this country unique. Becoming a guide allowed me to
            share that connection with visitors.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Over time, I realized I wanted to do more than simply show people Morocco's famous
            sights. I wanted to create journeys that felt genuine — journeys where travelers could
            slow down, meet local people, discover hidden corners and experience the country beyond
            the postcards.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            That vision eventually became <strong>Morocco Flawless Travel</strong>. Today, every
            trip we create is built around the same principle: Morocco is best experienced through
            its people, its culture and its stories.
          </p>
        </div>
      </div>

      {/* A Moment I Will Never Forget */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl border border-accent/30">
        <img
          src={IMAGES.travelerDuneSun}
          alt="Traveler seated peacefully on Sahara sand dunes beneath the sun"
          className="w-full h-[340px] object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/30" />
        <div className="absolute inset-0 flex items-center">
          <div className="p-8 sm:p-12 max-w-2xl space-y-4 text-primary-foreground">
            <Quote className="w-9 h-9 text-gold" />
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              A Moment I Will Never Forget
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/90">
              After riding camels into the dunes at sunset, everything became incredibly quiet. As
              darkness fell, the desert seemed to stretch endlessly in every direction. Then the
              stars appeared — countless stars across a completely clear sky.
            </p>
            <p className="text-sm leading-relaxed text-primary-foreground/90">
              Standing there, far away from the noise of everyday life, I felt the true scale and
              beauty of Morocco. It was a simple moment, but it reminded me why I chose this
              profession in the first place — to create moments that travelers remember long after
              they return home.
            </p>
          </div>
        </div>
      </div>

      {/* Welcome to My Morocco */}
      <div className="space-y-5 max-w-2xl mx-auto text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          Welcome to My Morocco
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
          I Want You to Feel It
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          I don't want you to simply visit Morocco. I want you to feel it.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Meet its people. Taste its food. Walk its streets. Sit down for tea. Hear its stories.
          Wake up in the mountains. Watch the sun disappear behind the Sahara dunes.
        </p>
        <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed">
          This is my home, and I would be honored to help you discover it in your own way.
        </p>
        <p className="font-serif text-xl text-accent font-bold">
          Welcome to Morocco. Welcome to my home.
        </p>
        <p className="text-sm text-muted-foreground">— Noureddine, Founder</p>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-accent/20 via-sand to-accent/20 p-10 rounded-3xl border border-accent/40 space-y-5 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
          Let's Plan Your Morocco Journey
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-8 shadow-lg"
          >
            <Link to="/custom-trip">
              <Sparkles className="w-5 h-5 mr-2" />
              Plan My Trip
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full border-primary/30">
            <a href={`mailto:${BRAND.email}`}>
              <Mail className="w-4 h-4 mr-2" />
              Email Noureddine's Team
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full border-primary/30">
            <Link to="/about">
              More About Us
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
