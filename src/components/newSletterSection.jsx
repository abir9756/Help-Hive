
import {
  ArrowRight,
  Mail,
  Send,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

export default function NewsletterSection() {
  return (
    <section className="bg-brand-surface px-5 pb-16 pt-4 md:pb-20">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-2xl bg-brand">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -top-32 -right-20 size-80 rounded-full bg-brand-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full bg-brand-light/10 blur-3xl" />

        <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 md:py-14 lg:grid-cols-2 lg:px-14">

          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-brand-light uppercase">
              <Sparkles size={13} />
              Stay Connected
            </div>

            <h2 className="max-w-lg text-3xl leading-tight font-bold text-white md:text-4xl">
              Be the First to
              <span className="block text-brand-light">
                Make a Difference.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-xs leading-7 text-white/65 sm:text-sm">
              Get inspiring stories, upcoming events, and
              opportunities to give back. A little good news
              can make your day brighter.
            </p>

            <div className="mt-7 flex flex-wrap gap-5">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <HeartHandshake size={17} className="text-brand-light" />
                Community stories
              </div>

              <div className="flex items-center gap-2 text-xs text-white/80">
                <Mail size={17} className="text-brand-light" />
                Event updates
              </div>
            </div>
          </div>

          {/* Right Subscription Card */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-7">

            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Send size={21} />
              </div>

              <div>
                <h3 className="text-base font-bold text-white">
                  Join Our Newsletter
                </h3>
                <p className="mt-1 text-[11px] text-white/55">
                  Good things start with staying connected.
                </p>
              </div>
            </div>

            <label
              htmlFor="newsletter-email"
              className="mb-2 block text-xs font-semibold text-white/80"
            >
              Your Email Address
            </label>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="h-12 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 text-xs text-white outline-none transition placeholder:text-white/40 focus:border-brand-light"
              />

              <button
                type="button"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-light px-5 text-xs font-bold text-brand transition hover:bg-white"
              >
                Subscribe
                <ArrowRight size={15} />
              </button>
            </div>

            <p className="mt-4 text-[10px] leading-5 text-white/45">
              By subscribing, you can stay updated with
              the latest community activities and opportunities.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
