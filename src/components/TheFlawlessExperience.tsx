import { Link } from "@tanstack/react-router";
import { Sparkles, HeartHandshake, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/images";

export function TheFlawlessExperience() {
  return (
    <section className="relative py-14 sm:py-20 bg-background overflow-hidden border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Mobile Image (order-1 on mobile, order-2 on desktop) */}
          <div className="lg:col-span-6 lg:order-2 order-1 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg group">
              {/* Decorative warm glow behind image */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 rounded-3xl sm:rounded-4xl bg-linear-to-tr from-accent/20 via-sand to-transparent blur-xl opacity-70 group-hover:opacity-90 transition-opacity"
              />

              {/* Main Image Frame */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-accent/25 shadow-2xl bg-card">
                <img
                  src={IMAGES.moroccanTeaHospitality}
                  alt="Warm Moroccan hospitality — pouring traditional mint tea with a welcoming smile on a private Morocco tour"
                  width={800}
                  height={1067}
                  loading="lazy"
                  className="w-full h-auto max-h-[540px] sm:max-h-[600px] object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Subtle vignette border inside */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-black/10" />

                {/* Floating Authentic Hospitality Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-primary/95 backdrop-blur-md text-primary-foreground p-3 sm:p-3.5 rounded-xl border border-white/10 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold leading-tight text-white">
                      Authentic Moroccan Hospitality
                    </p>
                    <p className="text-[11px] text-white/75 leading-tight mt-0.5">
                      Warmth, care & personal attention
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content (order-2 on mobile, order-1 on desktop) */}
          <div className="lg:col-span-6 lg:order-1 order-2 space-y-6 text-left">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
                <span className="w-6 h-px bg-accent" />
                THE FLAWLESS EXPERIENCE
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
                Your Journey, <span className="italic text-accent">Our Passion.</span>
              </h2>

              <div className="w-16 h-0.5 bg-linear-to-r from-accent via-accent/60 to-transparent" />
            </div>

            {/* Paragraphs with subtle orange accent highlights */}
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
              <p>
                At{" "}
                <strong className="font-semibold text-foreground">Morocco Flawless Travel</strong>,
                we go the extra mile to make our Morocco tours{" "}
                <span className="text-accent font-medium">truly special</span>, creating{" "}
                <span className="text-accent font-medium">unforgettable experiences</span> for our
                guests.
              </p>

              <p>
                Planning a private Morocco tour can be confusing and time-consuming, often causing
                unnecessary stress before your vacation even begins. We believe your pre-vacation
                time should be{" "}
                <span className="text-accent font-medium">peaceful and stress-free</span>.
              </p>

              <p>
                With our <span className="text-accent font-medium">customised Morocco tours</span>,
                we take care of all the details, ensuring a{" "}
                <span className="text-accent font-medium">seamless and relaxing</span> experience
                for everyone. Let us handle the complexities while you focus on enjoying your dream
                Morocco trip.
              </p>
            </div>

            {/* Subtle value points */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-foreground/85 border-t border-border/60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>100% tailor-made to your pace</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>Peace of mind from day one</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold px-8 shadow-lg h-12 text-sm sm:text-base"
              >
                <Link to="/custom-trip" className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent-foreground" />
                  <span>Start Planning Your Trip</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
