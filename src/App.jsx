import { useMemo, useState } from "react";

const trustedBy = ["Stripe", "Shopify", "HubSpot", "Webflow", "Notion"];

const previewPanels = [
  {
    id: "seo",
    label: "SEO Audit",
    title: "Find the highest-leverage fixes in under 10 minutes.",
    stat: "14 quick wins",
    points: ["Technical blockers", "Priority pages", "Internal link gaps"],
  },
  {
    id: "keywords",
    label: "Keyword Gaps",
    title: "Reveal high-intent terms your competitors still ignore.",
    stat: "37 missed terms",
    points: ["Bottom-funnel intent", "Low-competition topics", "Fast-win pages"],
  },
  {
    id: "emails",
    label: "Email Playbook",
    title: "Use proven follow-up templates that actually get opened.",
    stat: "40% open rate",
    points: ["Subject hooks", "CTA structure", "Reply-driving follow-ups"],
  },
];

const benefits = [
  "The 3-step SEO audit you can do in 10 minutes.",
  "How to find high-intent keywords your competitors missed.",
  "10 email templates that get a 40% open rate.",
  "A content calendar built for compounding traffic growth.",
  "The exact reporting stack used to keep founders focused on revenue.",
  "A one-page checklist to fix broken conversion paths fast.",
];

const testimonials = [
  {
    quote:
      "This guide literally changed how we view marketing. We saw results in the first 14 days.",
    name: "Maya Chen",
    title: "Founder",
    company: "Northlane",
  },
  {
    quote:
      "It gave our team a real system instead of random tactics. Pipeline quality improved almost immediately.",
    name: "Daniel Brooks",
    title: "Growth Lead",
    company: "Circuit Forge",
  },
];

const initialErrors = { name: "", email: "" };

function App() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activePreview, setActivePreview] = useState(previewPanels[0].id);

  const currentPreview =
    previewPanels.find((panel) => panel.id === activePreview) ?? previewPanels[0];

  const buttonLabel = useMemo(() => {
    if (isSuccess) return "Blueprint Sent";
    if (isSubmitting) return "Sending...";
    return "Send Me The Blueprint";
  }, [isSubmitting, isSuccess]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (isSuccess) setIsSuccess(false);
  };

  const validate = () => {
    const nextErrors = { name: "", email: "" };

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setIsSuccess(false);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 1000);
    });

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "" });
    setErrors(initialErrors);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[linear-gradient(180deg,#050816_0%,#0f172a_24%,#111827_62%,#0b1020_100%)] text-white"
    >
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col">
        <header className="px-6 py-5 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.92),rgba(88,28,135,0.34),rgba(30,41,59,0.94))] px-5 py-3 shadow-[0_18px_60px_rgba(37,99,235,0.18)] backdrop-blur">
            <a
              href="#top"
              className="bg-gradient-to-r from-blue-300 via-fuchsia-300 to-orange-300 bg-clip-text text-lg font-bold tracking-tight text-transparent"
            >
              GrowthCatalyst
            </a>
            <a
              href="tel:+1-800-555-2026"
              className="text-sm font-medium text-fuchsia-200 transition hover:text-white"
            >
              +1 (800) 555-2026
            </a>
          </div>
        </header>

        <main className="flex-1 px-6 pb-16 pt-6 sm:px-8 lg:px-10 lg:pb-24">
          <section className="mx-auto grid max-w-7xl gap-12 rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.82),rgba(30,41,59,0.78),rgba(88,28,135,0.24))] px-6 py-8 shadow-[0_24px_90px_rgba(124,58,237,0.16)] backdrop-blur-md lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
            <div className="relative">
              <span className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-2 text-sm font-semibold text-fuchsia-200 shadow-sm">
                Free 2026 Lead Magnet
              </span>
              <h1 className="mt-6 max-w-3xl bg-gradient-to-r from-white via-blue-200 to-fuchsia-300 bg-clip-text text-4xl font-bold tracking-[-0.04em] text-transparent sm:text-5xl">
                Download the Exact Blueprint We Used to Scale 50+ Startups to $1M ARR.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                Get the free 25-page guide on SEO, Content, and Growth Hacking. Sent instantly to your inbox.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Actionable in under 30 minutes",
                  "Written for founders and lean growth teams",
                  "Built from real client wins",
                  "Zero fluff, purely execution focused",
                ].map((item, index) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-4 shadow-sm ring-1 transition duration-200 hover:-translate-y-0.5 ${
                      index % 2 === 0
                        ? "bg-slate-900/80 ring-white/10"
                        : "bg-gradient-to-r from-orange-500/14 to-fuchsia-500/14 ring-orange-300/16"
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700 shadow-inner">
                      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M7.6 13.3 4.3 10l-1.4 1.4 4.7 4.7L17.1 6.6l-1.4-1.4z" />
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-slate-100">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-slate-900/72 p-5 shadow-[0_24px_80px_rgba(37,99,235,0.16)] backdrop-blur">
                <div className="flex flex-wrap gap-3">
                  {previewPanels.map((panel) => (
                    <button
                      key={panel.id}
                      type="button"
                      onClick={() => setActivePreview(panel.id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        activePreview === panel.id
                          ? "bg-gradient-to-r from-blue-600 to-fuchsia-600 text-white shadow-sm"
                          : "bg-white/8 text-slate-200 hover:bg-white/14"
                      }`}
                    >
                      {panel.label}
                    </button>
                  ))}
                </div>
                <div className="mt-5 grid gap-4 rounded-[1.5rem] bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_45%,#7c3aed_100%)] p-5 text-white sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">
                      Blueprint Preview
                    </p>
                    <h3 className="mt-3 max-w-lg text-2xl font-bold tracking-tight">
                      {currentPreview.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {currentPreview.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-full border border-white/12 bg-white/10 px-3 py-2 text-sm text-slate-100"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[1.25rem] border border-white/14 bg-white/12 px-4 py-4 text-right shadow-inner">
                    <p className="text-xs uppercase tracking-[0.18em] text-cyan-100">Outcome</p>
                    <p className="mt-2 text-2xl font-bold text-white">{currentPreview.stat}</p>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -right-6 top-16 hidden xl:block">
                <svg width="150" height="96" viewBox="0 0 150 96" fill="none" aria-hidden="true">
                  <path
                    d="M4 8C44 8 63 16 88 36C103 48 118 64 142 88"
                    stroke="#C084FC"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="7 10"
                  />
                  <path
                    d="M126 88H142V72"
                    stroke="#C084FC"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="mx-auto w-full max-w-xl">
              <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(15,23,42,0.95),rgba(30,41,59,0.9),rgba(88,28,135,0.24))] p-7 shadow-[0_30px_100px_rgba(37,99,235,0.24)] ring-1 ring-white/8 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                  Get The Blueprint
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
                  Turn traffic into qualified pipeline.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Fill out the form and we&apos;ll send the full framework instantly.
                </p>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Farhad Hossain"
                      className={`w-full rounded-2xl border bg-white/8 px-4 py-4 text-base text-white outline-none transition placeholder:text-slate-400 ${
                        errors.name
                          ? "border-rose-400 ring-4 ring-rose-400/10"
                          : "border-white/10 focus:border-fuchsia-500 focus:ring-4 focus:ring-fuchsia-500/10"
                      }`}
                    />
                    {errors.name ? <p className="mt-2 text-sm text-rose-400">{errors.name}</p> : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="farhad@company.com"
                      className={`w-full rounded-2xl border bg-white/8 px-4 py-4 text-base text-white outline-none transition placeholder:text-slate-400 ${
                        errors.email
                          ? "border-rose-400 ring-4 ring-rose-400/10"
                          : "border-white/10 focus:border-fuchsia-500 focus:ring-4 focus:ring-fuchsia-500/10"
                      }`}
                    />
                    {errors.email ? <p className="mt-2 text-sm text-rose-400">{errors.email}</p> : null}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{ color: "#ffffff" }}
                    className="w-full rounded-2xl bg-[linear-gradient(135deg,#2563eb_0%,#7c3aed_55%,#ea580c_100%)] px-5 py-4 text-base font-semibold text-white shadow-[0_16px_40px_rgba(124,58,237,0.28)] transition hover:brightness-110 hover:text-white disabled:cursor-wait disabled:opacity-90"
                  >
                    {buttonLabel}
                  </button>
                </form>

                <p className="mt-4 text-center text-sm text-slate-400">
                  100% Privacy. No spam, ever.
                </p>

                {isSuccess ? (
                  <div className="mt-5 rounded-2xl border border-green-400/20 bg-green-400/10 px-4 py-4 text-sm font-medium text-green-300">
                    Success. The blueprint is on its way to your inbox.
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.78),rgba(30,41,59,0.75),rgba(88,28,135,0.2))] px-6 py-7 shadow-[0_20px_70px_rgba(37,99,235,0.12)] backdrop-blur sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                Trusted by founders at:
              </p>
              <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {trustedBy.map((brand) => (
                  <div
                    key={brand}
                    className="flex h-14 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400 grayscale transition duration-200 hover:-translate-y-0.5 hover:border-fuchsia-300/20 hover:bg-white/10 hover:text-slate-200"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl rounded-[2.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.68),rgba(30,41,59,0.72),rgba(88,28,135,0.16))] px-4 py-6 sm:px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                What&apos;s Inside
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Everything your team needs to build predictable growth systems.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {benefits.map((item) => (
                <article
                  key={item}
                  className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(145deg,rgba(15,23,42,0.95),rgba(30,41,59,0.88),rgba(124,58,237,0.18))] p-6 shadow-[0_18px_50px_rgba(234,88,12,0.12)] transition duration-200 hover:-translate-y-1 hover:border-fuchsia-300/20 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700">
                      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M7.6 13.3 4.3 10l-1.4 1.4 4.7 4.7L17.1 6.6l-1.4-1.4z" />
                      </svg>
                    </span>
                    <p className="text-base leading-8 text-slate-200">{item}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl rounded-[2.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.72),rgba(30,41,59,0.72),rgba(37,99,235,0.12))] px-4 py-6 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                Proof
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                The guide is designed to create action, not just downloads.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(145deg,rgba(15,23,42,0.95),rgba(30,41,59,0.86),rgba(37,99,235,0.18))] p-7 shadow-[0_18px_50px_rgba(37,99,235,0.12)] transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-lg leading-8 text-slate-200">“{testimonial.quote}”</p>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-white">{testimonial.name}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        {testimonial.title}, {testimonial.company}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
                      {testimonial.company}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-5xl rounded-[2rem] bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_42%,#7c3aed_72%,#ea580c_100%)] px-8 py-12 text-center shadow-[0_28px_90px_rgba(124,58,237,0.22)]">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Don&apos;t leave your growth to chance.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-200">
              Claim the blueprint now and give your team a clearer path to qualified traffic, better messaging, and more revenue.
            </p>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{ color: "#0f172a" }}
              className="mt-8 inline-flex rounded-2xl bg-white px-7 py-4 text-base font-semibold text-slate-950 shadow-lg transition hover:brightness-110 hover:text-slate-950"
            >
              Get The Blueprint
            </a>
          </section>
        </main>

        <footer className="mt-6 border-t border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.92),rgba(88,28,135,0.18),rgba(30,41,59,0.92))] px-6 py-8 text-sm text-slate-400 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-slate-300">© 2026 GrowthCatalyst. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="text-fuchsia-200 transition hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="text-fuchsia-200 transition hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
