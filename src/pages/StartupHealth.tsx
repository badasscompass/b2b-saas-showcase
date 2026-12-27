
import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { PracticeLayout, Container, Heading, SectionLabel } from "@/components/practice/Layout";
import { HealthBody } from "@/components/practice/HealthBody";
import { site } from "@/content/site";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { analyticsService } from "@/services/analyticsService";
import { ArrowRight, Heart, Clock, Activity, Info, Flame, Scale, TrendingDown, Wind } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface HealthMetric {
  id: string;
  kpi: string;
  analogy: string;
  icon: React.ReactNode;
  description: string;
  insight: string;
  calculationMethod: string;
}

const healthMetrics: HealthMetric[] = [
  {
    id: "ltv",
    kpi: "LTV",
    analogy: "Resilience potential",
    icon: <Activity className="w-6 h-6" />,
    description: "Lifetime Value reflects endurance capacity. The longer customers stay and the more value they generate, the stronger and more resilient the system becomes.",
    insight: "Short LTV businesses lack endurance — they exhaust customer value faster than they can build sustained performance.",
    calculationMethod: "LTV = (Monthly ARPU × margin%) ÷ monthly churn%",
  },
  {
    id: "nrr",
    kpi: "NRR",
    analogy: "Cardiovascular health",
    icon: <Heart className="w-6 h-6" />,
    description: "Net Revenue Retention is your cardiovascular resilience. If NRR is 115%, your existing organs are strengthening without external stimulus.",
    insight: "If it's 85%, you're constantly losing internal capacity and must compensate by acquiring more customers.",
    calculationMethod: "NRR = (Beginning revenue + expansions − contractions − churn) ÷ Beginning revenue × 100%",
  },
  {
    id: "margin",
    kpi: "Gross margin",
    analogy: "Lung capacity",
    icon: <Wind className="w-6 h-6" />,
    description: "Margin reflects how effectively your lungs supply oxygen to your muscles during training — and how much strength (profit) remains after the effort (delivery costs). High margin means you can run a marathon; low margin means you're gasping for air.",
    insight: "You can have high MRR and still suffocate if margin is thin. Strong margins give you room to invest in growth.",
    calculationMethod: "Gross Margin (%) = (Revenue − service delivery costs) ÷ Revenue × 100%",
  },
  {
    id: "mrr",
    kpi: "MRR",
    analogy: "Body mass",
    icon: <Scale className="w-6 h-6" />,
    description: "Monthly Recurring Revenue is like body mass. You can be heavy and unhealthy. You can be lean and powerful.",
    insight: "Big MRR doesn't tell you if the organism is viable — just that it's large.",
    calculationMethod: "MRR = Sum of all recurring revenue in the month",
  },
  {
    id: "cac",
    kpi: "CAC",
    analogy: "Metabolic cost",
    icon: <Flame className="w-6 h-6" />,
    description: "Customer Acquisition Cost is metabolic cost. If it takes 3,000 calories to build 500 calories of muscle, your body collapses.",
    insight: "If LTV doesn't significantly exceed CAC, you're overtraining and under-recovering.",
    calculationMethod: "CAC = Total sales & marketing spend ÷ New customers acquired",
  },
  {
    id: "churn",
    kpi: "Churn",
    analogy: "Muscle loss",
    icon: <TrendingDown className="w-6 h-6" />,
    description: "Churn is muscle loss. Every customer who leaves is strength you're not rebuilding — you shrink instead of grow.",
    insight: "High MRR + high churn = obesity. High NRR + controlled CAC = endurance athlete.",
    calculationMethod: "Churn = (Customers lost in period ÷ Customers at start) × 100%",
  },
  {
    id: "payback",
    kpi: "Payback period",
    analogy: "Recovery time",
    icon: <Clock className="w-6 h-6" />,
    description: "If you sprint (acquire customers) but need 24 months to recover your energy, you better have serious reserves.",
    insight: "If recovery is 6–9 months, you can train repeatedly without cardiac arrest.",
    calculationMethod: "Payback (months) = CAC ÷ (Monthly ARPU × margin%)",
  },
];

const MetricCard = ({ metric, isActive, onClick }: { metric: HealthMetric; isActive: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={isActive}
    className={`w-full rounded-md border bg-white p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] md:p-5 ${
      isActive ? "border-[#1A1A1A]" : "border-[#E5E5E5] hover:border-[#A3A3A3]"
    }`}
  >
    <div className="flex items-start gap-3">
      <span className={`shrink-0 transition-colors ${isActive ? "text-brand-action" : "text-[#A3A3A3]"}`}>{metric.icon}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold text-foreground font-manrope tracking-tight">{metric.kpi}</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="inline-flex cursor-help text-muted-foreground hover:text-foreground focus:outline-none" aria-label="Calculation method">
                <Info className="w-3.5 h-3.5 shrink-0" />
              </span>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs font-manrope">
              {metric.calculationMethod}
            </TooltipContent>
          </Tooltip>
          <span className="text-xs font-medium text-muted-foreground">=</span>
          <span
            className="text-sm font-semibold transition-colors duration-300"
            style={{ color: isActive ? "#D02E2A" : "#525252" }}
          >
            {metric.analogy}
          </span>
        </div>
        {isActive && (
          <div className="mt-2 animate-fade-up">
            <p className="mb-2 leading-relaxed text-[#404040]">{metric.description}</p>
            <p className="text-sm italic leading-relaxed text-[#525252]">{metric.insight}</p>
          </div>
        )}
      </div>
    </div>
  </button>
);

/* ── KPI Calculator ── */

interface CalculatorInputs {
  arpu: string;
  margin: string;
  churn: string;
  cac: string;
}

interface DiagnosisResult {
  label: string;
  emoji: string;
  color: string;
  overall: string;
  details: string[];
}

/** LTV = (monthly ARPU × margin%) ÷ monthly churn% */
function computeLTV(arpu: number, marginPct: number, churnPct: number): number | null {
  if (!arpu || !marginPct || !churnPct || churnPct <= 0) return null;
  return (arpu * (marginPct / 100)) / (churnPct / 100);
}

/** Payback (months) = CAC ÷ (ARPU × margin%) */
function computePaybackMonths(cac: number, arpu: number, marginPct: number): number | null {
  if (!cac || !arpu || !marginPct || marginPct <= 0) return null;
  const monthlyMarginPerCustomer = arpu * (marginPct / 100);
  return monthlyMarginPerCustomer > 0 ? cac / monthlyMarginPerCustomer : null;
}

function getThresholdIndicators(
  ltvCac: number,
  payback: number,
  churnPct: number
): string[] {
  const ltvCacLine =
    ltvCac >= 5
      ? `LTV:CAC ${ltvCac.toFixed(1)}x (≥5x strong)`
      : ltvCac >= 3
        ? `LTV:CAC ${ltvCac.toFixed(1)}x (3–5x healthy)`
        : `LTV:CAC ${ltvCac.toFixed(1)}x (<3x needs work)`;
  const paybackLine =
    payback <= 9
      ? `Payback ${payback.toFixed(1)} mo (≤9 mo fast)`
      : payback <= 18
        ? `Payback ${payback.toFixed(1)} mo (9–18 mo manageable)`
        : `Payback ${payback.toFixed(1)} mo (>18 mo long)`;
  const churnLine =
    churnPct <= 2
      ? `Churn ${churnPct}% (≤2% strong)`
      : churnPct <= 5
        ? `Churn ${churnPct}% (2–5% moderate)`
        : `Churn ${churnPct}% (>5% high)`;
  return [ltvCacLine, paybackLine, churnLine];
}

function getFitnessInterpretation(
  ltv: number | null,
  ltvCac: number | null,
  payback: number | null,
  churnPct: number
): DiagnosisResult | null {
  if (ltv == null || ltvCac == null || payback == null) return null;
  let score = 0;

  if (ltvCac >= 5) score += 2;
  else if (ltvCac >= 3) score += 1;
  else score -= 1;

  if (payback <= 9) score += 1;
  else if (payback > 18) score -= 1;

  if (churnPct <= 2) score += 1;
  else if (churnPct > 5) score -= 1;

  const indicators = getThresholdIndicators(ltvCac, payback, churnPct);

  if (score >= 4) {
    return {
      label: "Endurance athlete",
      emoji: "🏃",
      color: "#15803D",
      overall: "Your vitals support sustainable, product-led growth. Focus on execution and where to invest the upside.",
      details: [
        ...indicators,
        "Use strong retention to test pricing or expansion without risking the base.",
        "Reinvestment speed means you can fund growth without over-dilution.",
      ],
    };
  }
  if (score >= 2) {
    return {
      label: "Fit and improving",
      emoji: "💪",
      color: "#92400E",
      overall: "You're in good shape with clear levers. Improve one area from the readout before scaling spend.",
      details: [
        ...indicators,
        "Improving retention (churn) lifts LTV and payback together.",
        "If metabolic efficiency is the weak spot, focus on conversion or pricing before adding channels.",
      ],
    };
  }
  if (score >= 0) {
    return {
      label: "Needs attention",
      emoji: "🩺",
      color: "#9A3412",
      overall: "Address the red or yellow vitals above before scaling. Fix one core lever first.",
      details: [
        ...indicators,
        "Often retention improvements improve resilience and recovery in one go.",
        "Avoid new acquisition spend until at least two readout columns are in the green.",
      ],
    };
  }
  return {
    label: "Critical condition",
    emoji: "🚑",
    color: "#D02E2A",
    overall: "Get economics to a sustainable level before growth. Use the readout to see which lever to fix first.",
    details: [
      ...indicators,
      "Tackle resilience (LTV), metabolic efficiency (LTV:CAC), or recovery (payback) in that order of impact.",
      "Don't scale acquisition until vitals improve — it will deepen the hole.",
    ],
  };
}

type ReadoutStatus = "good" | "caution" | "bad";

interface ReadoutCard {
  text: string;
  status: ReadoutStatus;
}

interface ReadoutConclusions {
  resilience: ReadoutCard;
  metabolic: ReadoutCard;
  recovery: ReadoutCard;
}

const READOUT_CARD_CLASSES: Record<ReadoutStatus, { card: string; label: string }> = {
  good: { card: "border-green-500/20 bg-green-500/5", label: "text-green-700" },
  caution: { card: "border-amber-500/20 bg-amber-500/5", label: "text-amber-800" },
  bad: { card: "border-destructive/20 bg-destructive/5", label: "text-brand-action" },
};

function getReadoutConclusions(
  ltv: number | null,
  ltvCac: number | null,
  payback: number | null,
  _churnPct: number
): ReadoutConclusions | null {
  if (ltv == null || ltvCac == null || payback == null) return null;
  const resilience: ReadoutCard =
    ltv >= 10000
      ? { text: "Strong long-term value per customer; resilience potential is high.", status: "good" }
      : ltv >= 5000
        ? { text: "Solid LTV; room to improve via margin or retention.", status: "caution" }
        : { text: "Improve retention or margin to increase resilience (LTV).", status: "bad" };
  const metabolic: ReadoutCard =
    ltvCac >= 5
      ? { text: "Strong unit economics; product can fund its own growth.", status: "good" }
      : ltvCac >= 3
        ? { text: "In the healthy range of unit economics for sustainable product growth.", status: "caution" }
        : { text: "Acquisition cost outweighs value; product economics need work.", status: "bad" };
  const recovery: ReadoutCard =
    payback <= 9
      ? { text: "Fast payback — you can reinvest in product and growth quickly.", status: "good" }
      : payback <= 18
        ? { text: "Manageable payback; watch margin and reinvestment capacity.", status: "caution" }
        : { text: "Long payback — improve margin or efficiency to scale sustainably.", status: "bad" };
  return { resilience, metabolic, recovery };
}

const KPICalculator = () => {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    arpu: "",
    margin: "",
    churn: "",
    cac: "",
  });

  const { ltv, payback, ltvCac, interpretation, conclusions } = useMemo(() => {
    const arpu = parseFloat(inputs.arpu);
    const margin = parseFloat(inputs.margin);
    const churn = parseFloat(inputs.churn);
    const cac = parseFloat(inputs.cac);
    const ltvVal = !isNaN(arpu) && !isNaN(margin) && !isNaN(churn) ? computeLTV(arpu, margin, churn) : null;
    const paybackVal = !isNaN(cac) && !isNaN(arpu) && !isNaN(margin) ? computePaybackMonths(cac, arpu, margin) : null;
    const ltvCacVal = ltvVal != null && cac > 0 && !isNaN(cac) ? ltvVal / cac : null;
    const canInterpret = ltvVal != null && ltvCacVal != null && paybackVal != null && !isNaN(churn);
    const interpretationVal = canInterpret ? getFitnessInterpretation(ltvVal, ltvCacVal, paybackVal, churn) : null;
    const conclusionsVal =
      ltvVal != null && ltvCacVal != null && paybackVal != null && !isNaN(churn)
        ? getReadoutConclusions(ltvVal, ltvCacVal, paybackVal, churn)
        : null;
    return {
      ltv: ltvVal,
      payback: paybackVal,
      ltvCac: ltvCacVal,
      interpretation: interpretationVal,
      conclusions: conclusionsVal,
    };
  }, [inputs]);

  const calculatorConversionFired = useRef(false);
  useEffect(() => {
    if (interpretation && !calculatorConversionFired.current) {
      calculatorConversionFired.current = true;
      analyticsService.trackConversion("startup_health_calculator_complete", {
        conversion_type: "micro",
        fitness_label: interpretation.label,
        location: "startup_health_calculator",
      });
    }
  }, [interpretation]);

  const handleChange = (field: keyof CalculatorInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputs((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const hasOutput = ltv != null || payback != null;

  return (
    <section className="border-t border-[#E5E5E5] bg-white">
      <Container className="py-20">
        <div className="mb-10">
          <SectionLabel>Fitness readout</SectionLabel>
          <Heading className="mb-4 text-3xl leading-tight sm:text-4xl">Check your vital signs</Heading>
          <p className="max-w-2xl font-manrope text-lg leading-relaxed text-[#404040]">
            Enter your numbers once — see resilience (LTV), recovery speed, and fitness level.
          </p>
        </div>

        <div className="space-y-6">
          {/* Single input block */}
          <div className="rounded-md border border-[#E5E5E5] bg-[#FAFAF7] p-6">
            <h3 className="text-lg font-bold text-foreground font-manrope mb-2 tracking-tight">
              Your vital inputs
            </h3>
            <Tooltip>
              <TooltipTrigger asChild>
                <p className="text-sm text-muted-foreground font-manrope mb-4 cursor-help inline-flex items-center gap-1.5 leading-relaxed">
                  Monthly ARPU, margin, churn & CAC → resilience (LTV) & recovery (payback)
                  <Info className="w-3.5 h-3.5 shrink-0" />
                </p>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-sm font-manrope">
                <span className="block mb-1">LTV = (ARPU × margin%) ÷ monthly churn%</span>
                <span className="block">Payback (mo) = CAC ÷ (ARPU × margin%)</span>
              </TooltipContent>
            </Tooltip>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Label htmlFor="health-arpu" className="text-xs font-semibold text-muted-foreground font-manrope block">Monthly ARPU ($)</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-flex cursor-help text-muted-foreground hover:text-foreground focus:outline-none" aria-label="What is ARPU?">
                        <Info className="w-3.5 h-3.5 shrink-0" />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-xs font-manrope">
                      <span className="font-semibold block mb-1">Average Revenue Per User (per month)</span>
                      Total MRR ÷ paying customers, or revenue per seat per month. Using monthly ARPU keeps LTV and payback math simple and comparable.
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input id="health-arpu" type="number" placeholder="5000" value={inputs.arpu} onChange={handleChange("arpu")} className="font-manrope" />
              </div>
              <div>
                <Label htmlFor="health-margin" className="text-xs font-semibold text-muted-foreground font-manrope mb-1.5 block">Margin (%)</Label>
                <Input id="health-margin" type="number" placeholder="70" value={inputs.margin} onChange={handleChange("margin")} className="font-manrope" />
              </div>
              <div>
                <Label htmlFor="health-churn" className="text-xs font-semibold text-muted-foreground font-manrope mb-1.5 block">Monthly churn (%)</Label>
                <Input id="health-churn" type="number" placeholder="2" value={inputs.churn} onChange={handleChange("churn")} className="font-manrope" />
              </div>
              <div>
                <Label htmlFor="health-cac" className="text-xs font-semibold text-muted-foreground font-manrope mb-1.5 block">CAC ($)</Label>
                <Input id="health-cac" type="number" placeholder="800" value={inputs.cac} onChange={handleChange("cac")} className="font-manrope" />
              </div>
            </div>
          </div>

          {/* Output block */}
          <div className="rounded-md border border-[#E5E5E5] bg-[#FAFAF7] p-6">
            <h3 className="text-lg font-bold text-foreground font-manrope mb-2 tracking-tight">Your readout</h3>
            <div className="pt-6 pb-1 border-t border-border/50 mt-1">
            {hasOutput ? (
              <div className="space-y-6 animate-fade-up">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div
                    className={`p-5 rounded-md border flex flex-col ${conclusions ? READOUT_CARD_CLASSES[conclusions.resilience.status].card : "border-border/40 bg-foreground/[0.02]"}`}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p
                          className={`text-xs font-semibold font-manrope mb-2 cursor-help inline-flex items-center gap-1 tracking-wide ${conclusions ? READOUT_CARD_CLASSES[conclusions.resilience.status].label : "text-muted-foreground"}`}
                        >
                          Resilience (LTV)
                          <Info className="w-3 h-3 shrink-0" />
                        </p>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-sm font-manrope">
                        LTV = (Monthly ARPU × margin%) ÷ monthly churn%
                      </TooltipContent>
                    </Tooltip>
                    <p className="text-xl font-bold text-foreground font-manrope mb-3 tracking-tight tabular-nums">
                      {ltv != null ? `$${Math.round(ltv).toLocaleString()}` : "—"}
                    </p>
                    {conclusions?.resilience && (
                      <p className="text-sm text-muted-foreground font-manrope leading-relaxed mt-auto">
                        {conclusions.resilience.text}
                      </p>
                    )}
                  </div>
                  <div
                    className={`p-5 rounded-md border flex flex-col ${conclusions ? READOUT_CARD_CLASSES[conclusions.metabolic.status].card : "border-border/40 bg-foreground/[0.02]"}`}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p
                          className={`text-xs font-semibold font-manrope mb-2 cursor-help inline-flex items-center gap-1 tracking-wide ${conclusions ? READOUT_CARD_CLASSES[conclusions.metabolic.status].label : "text-muted-foreground"}`}
                        >
                          Metabolic efficiency (LTV:CAC)
                          <Info className="w-3 h-3 shrink-0" />
                        </p>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-sm font-manrope">
                        LTV:CAC = LTV ÷ CAC
                      </TooltipContent>
                    </Tooltip>
                    <p className="text-xl font-bold text-foreground font-manrope mb-3 tracking-tight tabular-nums">
                      {ltvCac != null ? ltvCac.toFixed(1) + "x" : "—"}
                    </p>
                    {conclusions?.metabolic && (
                      <p className="text-sm text-muted-foreground font-manrope leading-relaxed mt-auto">
                        {conclusions.metabolic.text}
                      </p>
                    )}
                  </div>
                  <div
                    className={`p-5 rounded-md border flex flex-col ${conclusions ? READOUT_CARD_CLASSES[conclusions.recovery.status].card : "border-border/40 bg-foreground/[0.02]"}`}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p
                          className={`text-xs font-semibold font-manrope mb-2 cursor-help inline-flex items-center gap-1 tracking-wide ${conclusions ? READOUT_CARD_CLASSES[conclusions.recovery.status].label : "text-muted-foreground"}`}
                        >
                          Recovery (Payback)
                          <Info className="w-3 h-3 shrink-0" />
                        </p>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-sm font-manrope">
                        Payback (months) = CAC ÷ (Monthly ARPU × margin%)
                      </TooltipContent>
                    </Tooltip>
                    <p className="text-xl font-bold text-foreground font-manrope mb-3 tracking-tight tabular-nums">
                      {payback != null ? payback.toFixed(1) + " mo" : "—"}
                    </p>
                    {conclusions?.recovery && (
                      <p className="text-sm text-muted-foreground font-manrope leading-relaxed mt-auto">
                        {conclusions.recovery.text}
                      </p>
                    )}
                  </div>
                </div>
                {interpretation && (
                  <div className="pt-6 border-t border-border/40">
                    <div className="flex items-start gap-3 mb-4">
                      <span className="text-3xl leading-none" aria-hidden>{interpretation.emoji}</span>
                      <div className="min-w-0">
                        <h4 className="text-lg font-bold font-manrope tracking-tight mb-1" style={{ color: interpretation.color }}>
                          {interpretation.label}
                        </h4>
                        <p className="text-sm text-muted-foreground font-manrope leading-relaxed">{interpretation.overall}</p>
                      </div>
                    </div>
                    <div className="pl-10 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {interpretation.details.slice(0, 3).map((d, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium font-manrope bg-muted/60 text-foreground/90 border border-border/60"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        {interpretation.details.slice(3).map((d, i) => (
                          <p key={i} className="text-sm text-foreground font-manrope leading-relaxed">
                            {d}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Activity className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p className="text-sm font-manrope leading-relaxed">Fill in monthly ARPU, margin, churn, and CAC to see your readout and fitness level.</p>
              </div>
            )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

/* ── Page ── */

const SIDE_BY_SIDE = "(min-width: 1024px)"; // Tailwind lg

const useSideBySide = () => {
  const [matches, setMatches] = useState(() => window.matchMedia(SIDE_BY_SIDE).matches);
  useEffect(() => {
    const query = window.matchMedia(SIDE_BY_SIDE);
    const update = () => setMatches(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return matches;
};

export default function StartupHealth() {
  const [activeMetric, setActiveMetric] = useState<string | null>("nrr");
  // On phones the list sits below the figure. Each keeps its own choice there, so an explanation
  // opens next to whatever was tapped instead of showing twice.
  const [figureMetric, setFigureMetric] = useState("nrr");
  const [listMetric, setListMetric] = useState<string | null>(null);
  const sideBySide = useSideBySide();
  const openMetric = sideBySide ? activeMetric : listMetric;
  const selected = healthMetrics.find((m) => m.id === figureMetric);

  useSEO({
    title: "Is Your Startup Healthy? | The Fitness Checklist for SaaS Metrics — LMN3",
    description: "MRR is weight. NRR is cardiovascular health. CAC is metabolic cost. LTV is lifespan. Discover whether your startup is an endurance athlete or headed for cardiac arrest.",
    keywords: ["startup health", "SaaS metrics", "unit economics", "MRR", "NRR", "CAC", "LTV", "churn", "startup KPIs", "product metrics", "LMN3"],
    canonicalUrl: "https://lmn3.digital/about/startup-health",
    openGraph: {
      type: "article",
      image: "https://lmn3.digital/lovable-uploads/lmn3_logo_white.jpg",
      url: "https://lmn3.digital/about/startup-health",
    },
    twitter: {
      card: "summary_large_image",
      site: "@LMN3",
      creator: "@IvaRumora",
    },
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://lmn3.digital/" },
            { "@type": "ListItem", "position": 2, "name": "About", "item": "https://lmn3.digital/about" },
            { "@type": "ListItem", "position": 3, "name": "Startup Health", "item": "https://lmn3.digital/about/startup-health" }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What does MRR tell you about startup health?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "MRR (Monthly Recurring Revenue) is like body mass. You can be heavy and unhealthy, or lean and powerful. Big MRR doesn't tell you if the organism is viable — just that it's large."
              }
            },
            {
              "@type": "Question",
              "name": "What is a healthy LTV to CAC ratio for SaaS?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A healthy LTV:CAC ratio is 3x or above. Below 3x means your acquisition cost outweighs the value generated. 5x or higher indicates strong unit economics where the product can fund its own growth."
              }
            },
            {
              "@type": "Question",
              "name": "What does Net Revenue Retention (NRR) indicate?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "NRR is like cardiovascular resilience. If NRR is 115%, your existing customers are expanding without external stimulus. If it's 85%, you're constantly losing capacity and must compensate by acquiring more customers."
              }
            },
            {
              "@type": "Question",
              "name": "What is a good CAC payback period for startups?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A payback period of 6–9 months is healthy — you can reinvest repeatedly. 9–18 months is manageable but watch margins. Over 18 months means you need serious reserves or must improve efficiency."
              }
            },
            {
              "@type": "Question",
              "name": "How do you diagnose if a startup is healthy using metrics?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Think of it as a body: MRR is weight, NRR is cardiovascular health, CAC is metabolic cost, LTV is lifespan, payback period is recovery time, and churn is muscle loss. The real signal is whether the organism recovers faster than it exhausts itself."
              }
            }
          ]
        }
      ]
    },
  });

  useScrollDepth("startup-health");

  useEffect(() => {
    analyticsService.trackEvent("view_item", {
      item_id: "startup-health-guide",
      item_name: "Startup Health Body Analogy",
      item_category: "lead_magnet",
    });
    analyticsService.trackConversion("startup_health_guide_view", {
      conversion_type: "micro",
      location: "startup_health_page",
    });
  }, []);

  const handleMetricClick = (id: string | null) => {
    setActiveMetric(id);
    if (id) {
      analyticsService.trackEvent("select_content", {
        content_type: "health_metric",
        content_id: id,
      });
    }
  };

  return (
    <PracticeLayout>
      <Container className="pb-12 pt-16 sm:pt-24">
        <nav aria-label="Breadcrumb" className="mb-8 font-manrope text-sm text-[#525252]">
          <Link to="/about" className="inline-block py-1 underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-[#1A1A1A]">About</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Startup health</span>
        </nav>
        <SectionLabel>Free diagnostic framework</SectionLabel>
        <Heading as="h1" className="text-4xl leading-[1.12] sm:text-5xl">Is your startup healthy?</Heading>
        <p className="mt-6 max-w-2xl font-manrope text-lg leading-relaxed text-[#404040]">
          The real signal isn't one KPI — it's whether the organism recovers faster than it exhausts itself.
        </p>
        <p className="mt-3 font-manrope text-[#525252]">Seven metrics. One body. Tap each organ to diagnose your startup.</p>
      </Container>

        {/* Interactive Body Section */}
        <section>
          <Container className="pb-20">
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
              {/* Body graphic: pointing at a part previews it, clicking or tapping selects it */}
              <div className="mx-auto w-full max-w-[30rem] lg:sticky lg:top-24 lg:col-span-2">
                <HealthBody metrics={healthMetrics} active={activeMetric} onPreview={(id) => { setActiveMetric(id); setFigureMetric(id); }} onSelect={(id) => { handleMetricClick(id); setFigureMetric(id); }} />
                {/* Where the list sits below the figure, show the part picked in the figure right here.
                    The figure is hidden from screen readers, which use the list, so this is too. */}
                <div aria-hidden="true" className="mt-6 rounded-md border border-[#E5E5E5] bg-white p-5 font-manrope lg:hidden">
                  {selected ? (
                    <>
                      <p className="font-bold text-[#1A1A1A]">{selected.kpi} <span className="font-semibold text-brand-action">= {selected.analogy}</span></p>
                      <p className="mt-2 leading-relaxed text-[#404040]">{selected.description}</p>
                      <p className="mt-2 text-sm italic leading-relaxed text-[#525252]">{selected.insight}</p>
                    </>
                  ) : (
                    <p className="text-[#525252]">Tap a body part to see what it tells you.</p>
                  )}
                </div>
              </div>

              {/* Metric cards */}
              <div className="space-y-3 lg:col-span-3">
                <Heading className="mb-6 text-3xl leading-tight sm:text-4xl">The diagnostic</Heading>
                {healthMetrics.map((metric) => (
                  <MetricCard
                    key={metric.id}
                    metric={metric}
                    isActive={openMetric === metric.id}
                    onClick={() => {
                      const next = openMetric === metric.id ? null : metric.id;
                      handleMetricClick(next);
                      setListMetric(next);
                    }}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Synthesis / Key Insight (quote) */}
        <section className="border-t border-[#E5E5E5]">
          <Container className="grid gap-8 py-20 lg:grid-cols-12 lg:items-center lg:gap-10">
            <blockquote className="font-editorial text-2xl font-medium leading-snug text-[#1A1A1A] sm:text-3xl lg:col-span-5">
              “A startup can look big (high MRR) and still be metabolically unhealthy.”
            </blockquote>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-md border border-destructive/20 bg-destructive/5 p-5">
                <p className="mb-1.5 font-manrope text-sm font-bold text-brand-action">⚠ Warning signal</p>
                <p className="font-manrope leading-relaxed text-[#1A1A1A]">High MRR + low NRR = obesity</p>
              </div>
              <div className="rounded-md border border-green-500/20 bg-green-500/5 p-5">
                <p className="mb-1.5 font-manrope text-sm font-bold text-green-700">✓ Healthy signal</p>
                <p className="font-manrope leading-relaxed text-[#1A1A1A]">High NRR + controlled CAC = endurance athlete</p>
              </div>
            </div>
          </Container>
        </section>

        {/* KPI Calculator */}
        <KPICalculator />

        {/* CTA */}
        <section className="relative bg-gradient-to-r from-brand-red/10 to-brand-orange/15">
          <div className="brand-gradient-bg absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
          <Container className="py-20">
            <h2 className="font-editorial text-3xl font-medium leading-tight sm:text-4xl">Ready to get back in shape?</h2>
            <p className="mt-4 max-w-2xl font-manrope leading-relaxed text-[#404040]">
              Helping founders and product teams build the habits and systems that keep the business fit — so you can grow without burning out your runway.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.calendly}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  analyticsService.trackEvent("calendly_click", { location: "startup_health_cta", label: "Book a Free Strategy Call", category: "conversion" });
                  analyticsService.trackConversion("startup_health_book_strategy_call", { conversion_type: "primary", location: "startup_health_cta" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-action px-6 py-3.5 font-manrope font-semibold text-white transition-colors hover:bg-brand-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                Get a free fit-check call <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                onClick={() => {
                  analyticsService.trackEvent("contact_click", { location: "startup_health_cta", label: "Get in Touch", category: "conversion" });
                  analyticsService.trackConversion("startup_health_get_in_touch", { conversion_type: "secondary", location: "startup_health_cta" });
                }}
                className="inline-flex items-center justify-center rounded-md border border-brand-red bg-white px-6 py-3.5 font-manrope font-semibold text-brand-action transition-colors hover:border-brand-action hover:bg-brand-action hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                Send your fitness notes
              </Link>
            </div>
          </Container>
        </section>
    </PracticeLayout>
  );
}
