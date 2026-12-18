import AnimateIn from "@/components/ui/AnimateIn";
import type { Stat } from "@/types/content";

type Props = { stats: Stat[] };

/** Render only metrics supplied by the content source; never fill missing proof with demo figures. */
export default function Stats({ stats }: Props) {
  if (!stats.length) return null;

  return (
    <section aria-label="Sodoh Nigeria in numbers" className="bg-[#0c2418] px-gutter-sm py-section-md text-white sm:px-gutter-md md:px-gutter-lg md:py-section-lg lg:px-gutter-xl">
      <div className="mx-auto grid max-w-[1320px] gap-inset-xl md:grid-cols-[0.7fr_1.3fr] md:items-start md:gap-stack-3xl">
        <AnimateIn>
          <h2 className="display-font max-w-[14ch] text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
            Sodoh, at a glance
          </h2>
          <p className="mt-inset-relaxed max-w-[36ch] text-sm leading-6 text-white/70">
            Sodoh Nigeria Limited, sourcing agricultural produce in Nigeria.
          </p>
        </AnimateIn>
        <div>
          {stats.map((stat, index) => (
            <AnimateIn key={stat.id} delay={index * 0.08}>
              <div className="grid gap-inline-tight border-t border-white/15 py-inset-loose first:border-t-0 first:pt-0 sm:grid-cols-[minmax(10rem,0.5fr)_1fr] sm:items-baseline sm:gap-inset-xl">
                <span className="display-font text-4xl font-semibold tracking-[-0.04em] text-[#a7f3d0] sm:text-5xl">
                  {stat.value}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-6 text-white">{stat.label}</p>
                  {stat.sub && <p className="mt-stack-tight max-w-[44ch] text-sm leading-6 text-white/70">{stat.sub}</p>}
                </div>
              </div>
            </AnimateIn>
          ))}
          <div aria-hidden="true" className="border-t border-white/15" />
        </div>
      </div>
    </section>
  );
}
