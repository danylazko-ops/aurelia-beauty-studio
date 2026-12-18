import { intro, introStats } from '../content/site'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'

export function Intro() {
  return (
    <section id="about" aria-labelledby="intro-title" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Image with offset frame and stat */}
          <Reveal className="relative lg:col-span-5">
            <div aria-hidden="true" className="absolute -top-5 -left-5 h-full w-full border border-champagne/50" />
            <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-sand">
              <Picture image={intro.image} sizes="(min-width: 1024px) 38vw, 92vw" />
            </div>
            <div className="absolute -right-3 -bottom-10 bg-espresso px-7 py-6 text-ivory sm:-right-6 lg:-right-14">
              <p className="font-serif text-5xl leading-none font-light lining-nums">
                {introStats[0].value}
                <span className="ml-1 text-2xl text-champagne-light italic">{introStats[0].suffix}</span>
              </p>
              <p className="mt-2 text-[0.68rem] tracking-[0.28em] text-ivory/70 uppercase">{introStats[0].label}</p>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow eyebrow-line">{intro.eyebrow}</p>
              <h2 id="intro-title" className="display-md mt-7 text-espresso">
                {intro.statement}
              </h2>
            </Reveal>
            <Reveal delay={120} className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
              {intro.body.map((p) => (
                <p key={p.slice(0, 20)} className="text-[0.98rem] leading-[1.85] text-taupe">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={200} className="mt-10 flex items-center gap-5">
              <span className="font-serif text-3xl text-rose italic">{intro.signature.split(' ')[0]}</span>
              <span className="h-px w-12 bg-linen" aria-hidden="true" />
              <span className="text-[0.65rem] tracking-[0.26em] text-taupe uppercase">{intro.signature}</span>
            </Reveal>

            <Reveal delay={260} className="mt-14 grid grid-cols-2 gap-8 border-t border-linen/70 pt-8">
              {introStats.slice(1).map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-4xl font-light text-espresso lining-nums">
                    {s.value}
                    <span className="text-champagne-deep">{s.suffix}</span>
                  </p>
                  <p className="mt-1 text-[0.65rem] tracking-[0.24em] text-taupe uppercase">{s.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Pillars */}
        <ol className="mt-28 grid gap-12 md:grid-cols-3 md:gap-10 lg:mt-36">
          {intro.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 120} className="group border-t border-linen pt-8">
              <div className="flex items-baseline gap-5">
                <span className="font-serif text-xl text-champagne-deep italic">0{i + 1}</span>
                <h3 className="text-[1.75rem] leading-tight font-normal">{p.title}</h3>
              </div>
              <p className="mt-4 max-w-sm pl-10 text-[0.95rem] leading-relaxed text-taupe">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
