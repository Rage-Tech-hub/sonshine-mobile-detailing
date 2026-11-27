import { ExternalLink, PenLine, Star } from "lucide-react";
import { BUSINESS } from "../data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

// Google rating & review count for Son Shine Detailing: [UNKNOWN] — could not be verified in
// public listings during research, so NO rating number is claimed anywhere on this page.
// Review links are the business's own [VERIFIED: sonshinedetailingatl.com <head> g.page links].
// The three cards below are clearly marked placeholders: per project rules, fake testimonials are
// never used — the owner must paste real, publicly shown Google reviews with reviewer names.
const PLACEHOLDERS = ["First Google review goes here", "Second Google review goes here", "Third Google review goes here"];

export default function Reviews() {
  return (
    <section id="reviews" className="relative border-y border-line bg-coal py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-pulse-glow absolute -right-32 top-10 h-[20rem] w-[20rem] rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Reviews"
          title={
            <>
              Your experience <span className="text-shine">helps us shine.</span>
            </>
          }
          // [VERIFIED heading: sonshinedetailingatl.com reviews section]
          sub="See what customers are saying about Son Shine Detailing on Google — or share your own experience after your appointment."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Google profile card */}
          <Reveal className="lg:col-span-2">
            <div className="glass flex h-full flex-col items-start rounded-3xl p-8">
              <div className="flex gap-1" aria-label="Five stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-star text-star" />
                ))}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-cream">Son Shine Detailing on Google</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">
                Customer feedback helps Metro Atlanta drivers choose detailing care they can trust.
                Rating and review count are shown live on our Google Business Profile.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={BUSINESS.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="google-reviews-click"
                  className="btn-primary"
                >
                  Read Google reviews <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.googleReviewWrite}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="google-review-write-click"
                  className="btn-ghost"
                >
                  <PenLine className="h-4 w-4" /> Leave a review
                </a>
              </div>
            </div>
          </Reveal>

          {/* placeholder review cards — REPLACE with real attributed Google reviews */}
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-3">
            {PLACEHOLDERS.map((p, i) => (
              <Reveal key={p} delay={0.1 * i}>
                <figure className="flex h-full flex-col rounded-3xl border border-dashed border-brand/30 bg-panel/60 p-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-star/40 text-star/40" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-fog">
                    “{p}…”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-bold text-cream/70">— Reviewer name</figcaption>
                  <span className="mt-3 inline-flex w-fit rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-soft">
                    Placeholder — add real review
                  </span>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
