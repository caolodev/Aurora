import React from "react";
import { Link } from "react-router-dom";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { NetworkParticles } from "../ui/network-particles";
import { useLanguage } from "../../context/LanguageContext";
import { routes } from "../../lib/routes";

export const FinalCtaSection: React.FC<{ onOpenQuote: () => void }> = ({
  onOpenQuote,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 lg:py-32 bg-[#050B18] text-white overflow-hidden text-center border-t border-blue-900/50">
      {/* Network Particles */}
      <NetworkParticles
        particleCount={24}
        nodeColor="rgba(212, 175, 55, 0.7)"
        lineColor="rgba(212, 175, 55, 0.12)"
        maxDistance={110}
        speedMultiplier={0.25}
      />

      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Badge
          variant="outline"
          className="text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/10 font-mono"
        >
          {t("finalCtaBadge")}
        </Badge>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight"
          dangerouslySetInnerHTML={{
            __html: t("finalCtaTitle")
              .replace(
                "logística",
                '<em class="accent-word accent-word--gold">logística</em>',
              )
              .replace(
                "logistics",
                '<em class="accent-word accent-word--gold">logistics</em>',
              )
              .replace(
                "logistique",
                '<em class="accent-word accent-word--gold">logistique</em>',
              ),
          }}
        />

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          {t("finalCtaText")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button variant="light" size="lg" onClick={onOpenQuote} withArrow>
            {t("finalCtaBtnPrimary")}
          </Button>
          <Link to={routes.contact}>
            <Button
              variant="dark"
              size="lg"
              className="bg-[#0A1F44] text-white hover:bg-[#1E5EFF] border border-white/20"
            >
              {t("finalCtaBtnSecondary")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
