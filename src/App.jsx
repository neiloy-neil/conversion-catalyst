import { useMemo, useState } from "react";

const trustedBy = ["Stripe", "Shopify", "HubSpot", "Webflow", "Notion"];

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
    <div id="top" className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col">
        <header className="px-6 py-5 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/90 px-5 py-3 shadow-sm backdrop-blur">
            <a href="#top" className="text-lg font-bold tracking-tight text-slate-950">
              GrowthCatalyst
            </a>
            <a href="tel:+1-800-555-2026" className="text-sm font-medium text-slate-600 transition hover:text-slate-950">
              +1 (800) 555-2026
            </a>
          </div>
        </header>

        <main className="flex-1 px-6 pb-16 pt-6 sm:px-8 lg:px-10 lg:pb-24">
          <section className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="relative">
              <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Free 2026 Lead Magnet
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">
                Download the Exact Blueprint We Used to Scale 50+ Startups to $1M ARR.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Get the free 25-page guide on SEO, Content, and Growth Hacking. Sent instantly to your inbox.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Actionable in under 30 minutes",
                  "Written for founders and lean growth teams",
                  "Built from real client wins",
                  "Zero fluff, purely execution focused",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm ring-1 ring-slate-200">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700">
                      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M7.6 13.3 4.3 10l-1.4 1.4 4.7 4.7L17.1 6.6l-1.4-1.4z" />
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute -right-6 top-16 hidden xl:block">
                <svg width="150" height="96" viewBox="0 0 150 96" fill="none" aria-hidden="true">
                  <path
                    d="M4 8C44 8 63 16 88 36C103 48 118 64 142 88"
                    stroke="#2563EB"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="7 10"
                  />
                  <path d="M126 88H142V72" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <div className="mx-auto w-full max-w-xl">
              <div className="rounded-[2rem] bg-white p-7 shadow-2xl ring-1 ring-slate-200 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Get The Blueprint
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
                  Turn traffic into qualified pipeline.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Fill out the form and we&apos;ll send the full framework instantly.
                </p>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Farhad Hossain"
                      className={`w-full rounded-2xl border bg-slate-50 px-4 py-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 ${
                        errors.name ? "border-rose-400 ring-4 ring-rose-100" : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                      }`}
                    />
                    {errors.name ? <p className="mt-2 text-sm text-rose-600">{errors.name}</p> : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="farhad@company.com"
                      className={`w-full rounded-2xl border bg-slate-50 px-4 py-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 ${
                        errors.email ? "border-rose-400 ring-4 ring-rose-100" : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                      }`}
                    />
                    {errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email}</p> : null}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-2xl bg-blue-600 px-5 py-4 text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-90"
                  >
                    {buttonLabel}
                  </button>
                </form>

                <p className="mt-4 text-center text-sm text-slate-500">
                  100% Privacy. No spam, ever.
                </p>

                {isSuccess ? (
                  <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-4 text-sm font-medium text-green-700">
                    Success. The blueprint is on its way to your inbox.
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl rounded-[2rem] border border-slate-200 bg-white px-6 py-7 shadow-sm sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Trusted by founders at:
              </p>
              <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {trustedBy.map((brand) => (
                  <div
                    key={brand}
                    className="flex h-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400 grayscale"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                What&apos;s Inside
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">
                Everything your team needs to build predictable growth systems.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {benefits.map((item) => (
                <article
                  key={item}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700">
                      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M7.6 13.3 4.3 10l-1.4 1.4 4.7 4.7L17.1 6.6l-1.4-1.4z" />
                      </svg>
                    </span>
                    <p className="text-base leading-8 text-slate-700">{item}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                Proof
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">
                The guide is designed to create action, not just downloads.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <p className="text-lg leading-8 text-slate-700">“{testimonial.quote}”</p>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-slate-950">{testimonial.name}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {testimonial.title}, {testimonial.company}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {testimonial.company}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-5xl rounded-[2rem] bg-slate-950 px-8 py-12 text-center shadow-[0_28px_90px_rgba(15,23,42,0.18)]">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Don&apos;t leave your growth to chance.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Claim the blueprint now and give your team a clearer path to qualified traffic, better messaging, and more revenue.
            </p>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-8 inline-flex rounded-2xl bg-orange-600 px-7 py-4 text-base font-semibold text-white transition hover:brightness-110"
            >
              Get The Blueprint
            </a>
          </section>
        </main>

        <footer className="border-t border-slate-200 px-6 py-8 text-sm text-slate-500 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 GrowthCatalyst. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="transition hover:text-slate-950">
                Privacy Policy
              </a>
              <a href="#" className="transition hover:text-slate-950">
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
