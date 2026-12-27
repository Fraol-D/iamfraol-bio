import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SampleDemo = {
  id: string;
  label: string;
  title: string;
  description: string;
  fixBranch: string;
  repoUrl: string;
  fixUrl: string;
};

const sampleDemos: SampleDemo[] = [
  {
    id: "signup-sample",
    label: "Sample 01 · Not client work",
    title: "Signup sample",
    description:
      "A Next.js signup flow that returns HTTP 500 because request.json() is not awaited.",
    fixBranch: "fix/signup-missing-await",
    repoUrl: "https://github.com/Fraol-D/founder-unblock-signup-sample",
    fixUrl:
      "https://github.com/Fraol-D/founder-unblock-signup-sample/compare/main...fix/signup-missing-await",
  },
  {
    id: "payment-sample",
    label: "Sample 02 · Not client work",
    title: "Payment sample",
    description:
      "A Next.js checkout whose Pay button silently fails because the mock config key is misspelled.",
    fixBranch: "fix/payment-config-key",
    repoUrl: "https://github.com/Fraol-D/founder-unblock-payment-sample",
    fixUrl:
      "https://github.com/Fraol-D/founder-unblock-payment-sample/compare/main...fix/payment-config-key",
  },
];

export function Samples() {
  return (
    <section
      id="samples"
      aria-labelledby="samples-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          id="samples-heading"
          eyebrow="Sample demos · Not client work"
          title="Sample fix demos"
          description="Sample demos for the Founder Unblock Sprint, each with a deliberately planted bug. These are standalone samples, not client work."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {sampleDemos.map((sample) => (
            <article
              key={sample.id}
              className="flex h-full flex-col rounded-lg border border-border bg-card p-6"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                {sample.label}
              </p>
              <h3 className="mt-2 font-heading text-2xl tracking-tight text-foreground">
                {sample.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:text-[0.95rem]">
                {sample.description}
              </p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                The broken state is on{" "}
                <code className="text-foreground">main</code> and the fix is on
                the fix branch (
                <code className="text-foreground">{sample.fixBranch}</code>).
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                <a
                  href={sample.fixUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "h-9 min-h-9 px-3",
                  )}
                >
                  View fix
                  <ArrowUpRight data-icon="inline-end" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={sample.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-9 min-h-9 px-3",
                  )}
                >
                  <GitHubIcon data-icon="inline-start" className="size-4" />
                  Repository
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
