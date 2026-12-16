import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import hotelPhoto from "@/assets/bb-upper/bb-upper-unit13-old-hotel.jpg.asset.json";

const HOTEL_FIELDS = [
  { id: "name", label: "Name of hotel" },
  { id: "location", label: "Location" },
  { id: "investment", label: "Amount of money invested in modernisation" },
  { id: "rooms", label: "Number of rooms" },
  { id: "quality", label: "Quality of rooms" },
  { id: "room-facilities", label: "Business facilities in rooms" },
  { id: "restaurants", label: "Number and types of restaurants and bars" },
  { id: "conference", label: "Conference facilities" },
  { id: "other-business", label: "Other business facilities" },
  { id: "other", label: "Other features/details" },
];

const useSavedText = (key: string) => {
  const [text, setText] = useState(() => localStorage.getItem(key) || "");
  useEffect(() => {
    const t = setTimeout(() => localStorage.setItem(key, text), 400);
    return () => clearTimeout(t);
  }, [text, key]);
  return [text, setText] as const;
};

const HotelField = ({ id, label }: { id: string; label: string }) => {
  const [text, setText] = useSavedText(`bb13-oldhotel-${id}`);
  const inputId = `bb13-oldhotel-${id}`;
  return (
    <div className="grid gap-1 p-3 sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-4">
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">{label}:</label>
      <Input id={inputId} value={text} onChange={(e) => setText(e.target.value)} className="bg-background" />
    </div>
  );
};

const NotesBox = ({ id, label }: { id: string; label: string }) => {
  const [text, setText] = useSavedText(`bb13-oldhotel-${id}`);
  const inputId = `bb13-oldhotel-${id}`;
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="text-sm font-semibold text-brand-royal">{label}</label>
      <Textarea
        id={inputId}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your notes here… (saved automatically)"
        className="min-h-[100px] bg-background"
      />
    </div>
  );
};

const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <div className="flex gap-3">
    <span className="w-7 h-7 shrink-0 rounded-full bg-brand-royal text-white flex items-center justify-center font-bold text-sm">{n}</span>
    <p className="text-foreground leading-relaxed">{children}</p>
  </div>
);

const OldHotelPresentation = () => (
  <>
    <Card className="service-card">
      <CardContent className="p-6">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-2xl font-semibold font-merriweather text-foreground">Extra practice: An old hotel</h3>
            <p className="text-foreground leading-relaxed">
              You work as PR Directors for a large hotel chain. Your company has just renovated and modernised
              this old hotel (originally built in 1910) as a business hotel and conference centre.
            </p>
          </div>
          <img
            src={hotelPhoto.url}
            alt="A grand old hotel building from the early 1900s"
            loading="lazy"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </CardContent>
    </Card>

    <Card className="service-card">
      <CardContent className="p-6 space-y-4">
        <Step n={1}>Work in pairs or groups of three. Invent details about this hotel and complete the table.</Step>
        <div className="divide-y divide-border rounded-md border border-border">
          {HOTEL_FIELDS.map((f) => (
            <HotelField key={f.id} id={f.id} label={f.label} />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Your answers are saved automatically on this device.</p>
      </CardContent>
    </Card>

    <Card className="service-card">
      <CardContent className="p-6 space-y-4">
        <Step n={2}>
          You have been asked to give a presentation about this hotel to the Annual General Meeting (AGM) of the
          company's shareholders. Work with your partner(s) and prepare the presentation. Divide the presentation
          between you, so that each of you gives part of it.
        </Step>
        <Step n={3}>
          Work with another pair / group of three. Take turns to give your presentations. When you are not giving
          your presentation, you should imagine you are the audience of shareholders. Do not interrupt the
          presentation, but think of some questions to ask at the end.
        </Step>
        <Step n={4}>
          Discuss what things each person did well in their part of the presentation, and what things they could
          improve. If you wish, change groups and give the same presentation again.
        </Step>
        <div className="grid gap-5 md:grid-cols-2">
          <NotesBox id="went-well" label="What went well" />
          <NotesBox id="improve" label="What to improve" />
        </div>
      </CardContent>
    </Card>
  </>
);

export default OldHotelPresentation;
