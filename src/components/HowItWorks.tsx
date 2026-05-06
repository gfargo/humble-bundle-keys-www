import { AnimateIn } from "./AnimateIn";

const steps = [
  {
    number: "01",
    title: "Install",
    description: "pip install or uv tool install. Then playwright install chromium for the browser engine.",
    code: "pip install humble-bundle-keys && playwright install chromium",
  },
  {
    number: "02",
    title: "Login once",
    description: "First run opens a real Chromium window. Log in normally (2FA works). Session is saved for future runs.",
    code: "humble-bundle-keys  # opens browser for login",
  },
  {
    number: "03",
    title: "Extract everything",
    description: "Walks your entire library, reveals hidden keys, claims Choice games. All unattended after login.",
    code: "humble-bundle-keys --browser-claim --max-claims 200 -v",
  },
  {
    number: "04",
    title: "Use your CSV",
    description: "Sort by bundle, filter by platform, bulk-paste into Steam. One row per key, structured and searchable.",
    code: "open humble-bundle-keys.csv  # 1,247 keys ready",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 px-6">
      {/* Vertical accent line */}
      <div
        className="absolute top-0 left-1/2 w-px h-full bg-linear-to-b from-transparent via-border-bright to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto">
        <AnimateIn trackSection="how-it-works" className="text-center mb-20">
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Four steps to every key
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            From install to CSV in under five minutes. Most of that is Humble&apos;s API responding.
          </p>
        </AnimateIn>

        <div className="space-y-12">
          {steps.map((step, i) => (
            <AnimateIn key={step.number} delay={i * 100}>
              <div className="relative grid grid-cols-1 md:grid-cols-[80px_1fr] gap-6 items-start">
                <div className="hidden md:flex items-center justify-center">
                  <span className="font-display text-4xl font-black text-amber/20">
                    {step.number}
                  </span>
                </div>
                <div className="p-6 rounded-lg border border-border bg-surface/30">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="md:hidden font-display text-lg font-black text-amber/40">
                      {step.number}
                    </span>
                    <h3 className="font-bold text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-muted text-sm mb-4 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="px-4 py-2.5 rounded-md bg-background border border-border font-mono text-xs text-amber-dim overflow-x-auto">
                    <span className="text-dim mr-2">$</span>
                    {step.code}
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
