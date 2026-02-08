import Image from "next/image";
import { AudioPlayer } from "@/components/AudioPlayer";

const featureCards = [
  {
    title: "Handcrafted Melody",
    description:
      "Built note by note with gentle vibrato and subtle echoes to evoke the spirit of a soulful adhan."
  },
  {
    title: "Optimized for Mobile",
    description:
      "Rendered in pristine 44.1kHz WAV for crystal clarity across iOS and Android devices."
  },
  {
    title: "Instant Download",
    description:
      "Tap once to save. Our secure direct link keeps the ringtone ready for your next serene notification."
  }
];

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-16 px-6 pb-20 pt-16 text-slate-100 sm:px-10">
      <div className="absolute inset-0 -z-10 bg-starfield" />
      <section className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-jade/30 bg-jade/10 px-4 py-1 text-sm uppercase tracking-[0.3em] text-jade">
            Noor Resonance
          </span>
          <h1 className="font-display text-4xl leading-tight text-glow md:text-5xl">
            Elevate your moments with a luminous Islamic mobile ringtone
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            Immerse yourself in a modern, reverent adaptation of the adhan. Noor Ringtone blends warm pads,
            graceful slides, and gentle echo to awaken your device with serenity.
          </p>
          <AudioPlayer src="/noor-ringtone.wav" title="Noor Adhan Ringtone" />
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-jade/60 via-transparent to-transparent blur-3xl" />
          <div className="relative mx-auto aspect-square w-72 overflow-hidden rounded-[56px] border border-white/10 bg-black/40 shadow-2xl sm:w-80">
            <Image
              src="https://images.unsplash.com/photo-1578926078642-b25e89e5bb65?auto=format&fit=crop&w=800&q=80"
              alt="Golden hour over a serene mosque silhouette."
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-x-5 bottom-5 rounded-3xl bg-black/60 p-4 text-center text-sm text-slate-200 backdrop-blur">
              Crafted to resonate with heartfelt supplication and calm.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/5 bg-slate-950/50 p-8 shadow-inner shadow-jade/10 sm:grid-cols-3">
        {featureCards.map((feature) => (
          <article key={feature.title} className="space-y-3">
            <h2 className="font-display text-xl text-glow">{feature.title}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl bg-gradient-to-r from-teal/70 via-jade/70 to-emerald-500/60 p-[1px] shadow-2xl shadow-jade/30">
        <div className="flex flex-col gap-6 rounded-[calc(1.5rem-1px)] bg-slate-950/90 p-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-2xl text-glow">Set the tone for reflection</h2>
            <p className="text-sm text-slate-300">
              Apply Noor Ringtone as your call, alarm, or reminder tone to invite tranquility into your daily rhythm.
            </p>
          </div>
          <a
            href="/noor-ringtone.wav"
            download
            className="inline-flex items-center justify-center rounded-full bg-jade px-6 py-3 text-sm font-semibold text-dune shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-1"
          >
            Download WAV (12 MB)
          </a>
        </div>
      </section>
    </main>
  );
}
