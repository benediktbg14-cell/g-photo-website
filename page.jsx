export default function GPhotoByBeneWebsite() {
  const portfolio = [
    {
      title: "Portrait Sessions",
      text: "Clean, modern portraits with a bold look and natural expression.",
    },
    {
      title: "Couples & Love Stories",
      text: "Emotional images with style, intimacy, and strong visual storytelling.",
    },
    {
      title: "Events & Nightlife",
      text: "Fast-paced coverage with crisp edits and an editorial vibe.",
    },
  ];

  const steps = [
    "Shoot",
    "Edit",
    "Done",
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,0,0,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_22%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm tracking-[0.25em] text-white/75">
                <span className="inline-block h-2 w-2 rounded-full bg-red-500" />
                G-PHOTO BY BENE
              </div>
              <h1 className="max-w-xl text-5xl font-semibold tracking-tight md:text-7xl">
                Sharp visuals.
                <span className="block text-red-500">Bold identity.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                Modern photography for portraits, couples, nightlife, and brands.
                Minimal look, premium edits, and a signature visual style that stays in memory.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] transition hover:bg-red-500"
                >
                  Book a Shoot
                </a>
                <a
                  href="#work"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-white/85 transition hover:bg-white/10"
                >
                  View Portfolio
                </a>
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/50">Signature</p>
                    <p className="mt-2 text-4xl font-semibold">G-PHOTO</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white/60">by Bene</div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {steps.map((step) => (
                    <div
                      key={step}
                      className="rounded-2xl border border-white/10 bg-black/40 px-4 py-6 text-center"
                    >
                      <div className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">Process</div>
                      <div className="text-xl font-medium">{step}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-red-500/25 bg-red-500/10 p-5 text-white/75">
                  Clean branding. Dark luxury. Social-first visuals.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-white/50">Based in</p>
                  <p className="mt-3 text-2xl font-semibold">Germany</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-white/50">Style</p>
                  <p className="mt-3 text-2xl font-semibold">Modern / Bold</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-red-500">Selected Work</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Photography with edge.</h2>
          </div>
          <p className="max-w-xl text-white/65">
            Built for clients who want more than standard photos — strong mood, clean direction, and edits that feel premium.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.map((item, index) => (
            <div
              key={item.title}
              className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-red-500/40 hover:bg-white/[0.07]"
            >
              <div className="mb-10 aspect-[4/5] rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-4">
                <div className="flex h-full items-end rounded-[1.25rem] border border-dashed border-white/10 p-5 text-sm uppercase tracking-[0.25em] text-white/35">
                  Gallery {String(index + 1).padStart(2, "0")}
                </div>
              </div>
              <h3 className="text-2xl font-medium">{item.title}</h3>
              <p className="mt-3 leading-7 text-white/65">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-red-500">About</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">A strong visual identity for every shoot.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-white/70">
            <p>
              G-Photo by Bene stands for clean composition, modern edits, and a memorable look.
              The brand combines minimal luxury with a bold, social-ready style.
            </p>
            <p>
              Whether it is portraits, couples, events, or branded content, the goal is always the same:
              make every frame feel intentional.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-red-600/10 to-white/5 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-red-500">Contact</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Let’s create your next shoot.</h2>
            <p className="mt-5 max-w-2xl text-white/70 leading-8">
              Ready for portraits, couple shoots, events, or social media content? Reach out and let’s plan something sharp.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-black/40 p-6">
            <div className="space-y-5 text-white/80">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Instagram</p>
                <p className="mt-2 text-lg">@gphoto.bybene</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Email</p>
                <p className="mt-2 text-lg">hello@gphotobybene.com</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Booking</p>
                <p className="mt-2 text-lg">DM or direct inquiry</p>
              </div>
            </div>
            <button className="mt-8 w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:opacity-90">
              Send Inquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
