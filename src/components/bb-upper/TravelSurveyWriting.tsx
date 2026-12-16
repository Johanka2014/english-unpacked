import { Card, CardContent } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { useIsMobile } from "@/hooks/use-mobile";
import WritingBox from "./Unit13WritingBox";

interface SurveyChart {
  id: number;
  title: string;
  max: number;
  step: number;
  bars: { label: string; value: number }[];
  model: string;
}

// Values and model paragraphs follow the Teacher's Book sample answer for Photocopiable activity 2.
export const TRAVEL_SURVEY_CHARTS: SurveyChart[] = [
  {
    id: 1,
    title: "What are the most important amenities for Business-Class Travellers?",
    max: 40,
    step: 5,
    bars: [
      { label: "Express check-in", value: 37 },
      { label: "VIP lounge", value: 17 },
      { label: "Wider seats", value: 15 },
    ],
    model:
      "In our survey of 1,300 business travellers, which we carried out in March 2005, we found that 37% rated the express check-in as the most important amenity for business-class travellers. On the other hand, 17% valued the VIP lounge most highly and 15% considered wider seats to be most important.",
  },
  {
    id: 2,
    title: "Which is your favourite airline?",
    max: 35,
    step: 5,
    bars: [
      { label: "British Airways", value: 27 },
      { label: "Cathay Pacific", value: 33 },
      { label: "Qantas", value: 19 },
    ],
    model:
      "When we asked them about their favourite airline, 33% preferred Cathay Pacific, whereas 27% mentioned British Airways. The third most popular airline was Qantas, which was preferred by 19% of respondents.",
  },
  {
    id: 3,
    title: "How important is the cost of the ticket in making your travel plans?",
    max: 60,
    step: 10,
    bars: [
      { label: "Very important", value: 15 },
      { label: "Quite important", value: 57 },
      { label: "Not important", value: 28 },
    ],
    model:
      "Only 15% of travellers considered the cost of the ticket to be very important, while 57% thought it was quite important and 28% said it was not important at all.",
  },
];

const ticksFor = (max: number, step: number) =>
  Array.from({ length: max / step + 1 }, (_, i) => i * step);

// Category labels: one line on wide screens, one word per line on phones so they never overlap.
const CategoryTick = ({ x, y, payload, wrap }: { x?: number; y?: number; payload?: { value: string }; wrap: boolean }) => {
  const label = payload?.value ?? "";
  const lines = wrap ? label.split(" ") : [label];
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={11} fill="hsl(var(--foreground))">
      {lines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 12 : 13}>{line}</tspan>
      ))}
    </text>
  );
};

const VerticalBarChart = ({ chart }: { chart: SurveyChart }) => {
  const wrap = useIsMobile();
  return (
  <figure
    className="mx-auto w-full max-w-xl rounded-md border border-border bg-background p-3 sm:p-4"
    data-testid={`travel-survey-chart-${chart.id}`}
    role="img"
    aria-label={`Bar chart: ${chart.title} ${chart.bars.map((b) => `${b.label} about ${b.value} per cent`).join(", ")}.`}
  >
    <figcaption className="mb-2 text-center text-sm font-semibold text-brand-royal sm:text-base">
      {chart.title}
    </figcaption>
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chart.bars} margin={{ top: 8, right: 8, bottom: 4, left: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
          <XAxis
            dataKey="label"
            interval={0}
            tickLine={false}
            height={wrap ? 40 : 28}
            tick={<CategoryTick wrap={wrap} />}
          />
          <YAxis
            domain={[0, chart.max]}
            ticks={ticksFor(chart.max, chart.step)}
            allowDecimals={false}
            width={48}
            tick={{ fontSize: 11, fill: "hsl(var(--foreground))" }}
            label={{
              value: "per cent",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle", fontSize: 11, fill: "hsl(var(--muted-foreground))" },
            }}
          />
          <Bar dataKey="value" fill="hsl(var(--brand-royal))" isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </figure>
  );
};

const TravelSurveyWriting = () => (
  <>
    <Card className="service-card">
      <CardContent className="p-6 space-y-3">
        <h3 className="text-2xl font-semibold font-merriweather text-foreground">Extra practice: Travel survey</h3>
        <p className="text-muted-foreground">
          Below are the results of a survey of 1,300 business travellers flying between London and Hong Kong, carried out in March 2005.
          Write three paragraphs describing the findings of the survey – one paragraph for each chart.
        </p>
      </CardContent>
    </Card>

    {TRAVEL_SURVEY_CHARTS.map((chart) => (
      <Card key={chart.id} className="service-card">
        <CardContent className="p-4 sm:p-6 space-y-4">
          <VerticalBarChart chart={chart} />
          <p className="text-sm font-semibold text-brand-royal">Paragraph {chart.id}</p>
          <WritingBox storageKey={`bb13-travel-survey-${chart.id}`} model={chart.model} />
        </CardContent>
      </Card>
    ))}
  </>
);

export default TravelSurveyWriting;
