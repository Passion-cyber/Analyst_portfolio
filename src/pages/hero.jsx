import React from "react";
import { APP_NAME } from "../config/brand";
import { CheckCircle2 } from "lucide-react";

/* ── Hero ── */
const Hero = () => {
  return (
    <section className="lp-hero-v3">
      <div className="lp-hero-v3-inner">
        {/* Left — copy */}
        <div className="lp-hero-v3-left">
          <h1 className="lp-hero-v3-title">
            The email platform
            <br />
            <span style={{ color: "#f97316" }}>built for growth.</span>
          </h1>

          <p className="lp-hero-v3-sub">
            {APP_NAME} gives you everything you need to launch campaigns, grow
            your audience, and track performance — with simple, transparent
            pricing and a generous free tier to start.
          </p>

          
          <div
            className={cn(
              "mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-start",
              actions.className,
            )}
            style={actions.style}
          >
            <Button href={PRIMARY_CTA.href} size="lg">
              {PRIMARY_CTA.label}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <a
              href="#workflow"
              onClick={scrollToHowItWorks}
              className="group inline-flex h-10 items-center gap-2 rounded-full text-[0.95rem] font-semibold text-cream/80 no-underline transition-colors duration-300 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              See how it works
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 ease-hive group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="lp-hero-checks">
            {[
              "Free tier: 3,000 emails/mo",
              "No credit card required",
              "Cancel anytime",
            ].map((t) => (
              <span key={t} className="lp-hero-check-item">
                <CheckCircle2 size={14} style={{ color: "#10b981" }} /> {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right — dashboard screenshot */}
        <div className="lp-hero-v3-right">
          <img
            src="/dashboard-hero.png"
            alt="Sendhiiv dashboard overview"
            className="lp-hero-v3-shot"
            width="2688"
            height="1966"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      {/* Metrics strip */}
      <div className="lp-hero-metrics">
        <div className="lp-hero-metric">
          <span className="lp-hero-metric-val">SPF</span>
          <span className="lp-hero-metric-label">Domain Auth</span>
        </div>
        <div className="lp-hero-metric-divider" />
        <div className="lp-hero-metric">
          <span className="lp-hero-metric-val">DKIM</span>
          <span className="lp-hero-metric-label">Signed Sending</span>
        </div>
        <div className="lp-hero-metric-divider" />
        <div className="lp-hero-metric">
          <span className="lp-hero-metric-val">Logs</span>
          <span className="lp-hero-metric-label">Delivery Events</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
