
import {
  ArrowUpRight,
  Camera,
  Heart,
  Sparkles,
} from "lucide-react";

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=85",
    title: "Growing a Greener Future",
    category: "Plantation",
    featured: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=700&q=85",
    title: "Stronger Together",
    category: "Community Service",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&q=85",
    title: "Sharing Knowledge",
    category: "Education",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=700&q=85",
    title: "Helping Hands",
    category: "Volunteering",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=700&q=85",
    title: "Making Memories",
    category: "Togetherness",
  },
];

export default function GallerySection() {
  return (
    <section className="bg-brand-surface px-5 py-16 md:py-20">
      <div className="mx-auto max-w-[1180px]">

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-brand-accent uppercase">
              MOMENTS THAT MATTER
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-brand-ink md:text-3xl">
              Stories of <span className="text-brand-accent">Kindness.</span>
            </h2>

            <p className="mt-2 max-w-md text-xs leading-6 text-brand-muted sm:text-sm">
              Every act of kindness creates a story worth sharing.
              Take a look at our community in action.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-brand">
            <Camera size={16} />
            Moments from our community
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-4 md:gap-4">

          {gallery.map((item, index) => (
            <article
              key={item.title}
              className={`group relative isolate overflow-hidden rounded-xl bg-brand shadow-sm ${
                item.featured
                  ? "col-span-2 row-span-2 h-[250px] md:h-auto"
                  : "h-[165px] md:h-auto"
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#082F23]/90 via-[#082F23]/10 to-transparent" />

              {/* Category */}
              <span className="absolute top-3 left-3 rounded-full border border-white/30 bg-white/90 px-3 py-1 text-[9px] font-semibold text-brand-ink backdrop-blur-sm">
                {item.category}
              </span>

              {/* Open icon */}
              <div className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-brand transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand-light">
                <ArrowUpRight size={16} />
              </div>

              {/* Image content */}
              <div className="absolute right-4 bottom-4 left-4">
                {item.featured && (
                  <span className="mb-2 inline-flex items-center gap-1 text-[9px] font-bold tracking-wider text-brand-light uppercase">
                    <Sparkles size={12} />
                    Featured Moment
                  </span>
                )}

                <h3
                  className={`font-bold text-white ${
                    item.featured
                      ? "text-xl md:text-2xl"
                      : "text-sm md:text-base"
                  }`}
                >
                  {item.title}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-white/70">
                  <Heart size={11} className="text-brand-light" />
                  Making a difference together
                </p>
              </div>
            </article>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-brand/10 bg-white px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-brand-ink">
              Small actions. Beautiful changes.
            </h3>
            <p className="mt-1 text-xs text-brand-muted">
              Every volunteer has a story. Be part of the next one.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-brand">
            <Heart size={15} className="fill-brand-light text-brand-accent" />
            Together for good
          </div>
        </div>

      </div>
    </section>
  );
}
