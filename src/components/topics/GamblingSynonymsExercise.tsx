import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, X } from 'lucide-react';
import useActivityTracking from '@/hooks/useActivityTracking';
import { scoreSynonyms, thrillPassage, thrillSynonyms } from '@/data/gamblingData';

const GamblingSynonymsExercise = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const track = useActivityTracking();
  const score = scoreSynonyms(answers);

  const check = () => {
    setChecked(true);
    track({ activityTitle: '3d The thrill of gambling', activityType: 'synonyms', score: scoreSynonyms(answers), total: thrillSynonyms.length });
  };

  return (
    <Card className="service-card p-0">
      <CardContent className="p-4 sm:p-6 space-y-5">
        <div>
          <h3 className="text-lg sm:text-2xl font-semibold font-merriweather text-foreground">3d · The thrill of gambling</h3>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Read the text. Each highlighted word has a number. Choose the word that means the same for each one.
          </p>
        </div>

        <article className="rounded-lg border border-border bg-background p-4 sm:p-6 space-y-3 max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold">Society</p>
          <h4 className="text-xl sm:text-2xl font-bold font-merriweather">The thrill of gambling</h4>
          {thrillPassage.map((para, i) => (
            <p key={i} className="text-sm sm:text-base leading-relaxed text-foreground">
              {para.split(/(\{\{\d+\}\})/).map((part, j) => {
                const m = part.match(/\{\{(\d+)\}\}/);
                if (!m) return <span key={j}>{part}</span>;
                const item = thrillSynonyms[Number(m[1]) - 1];
                return (
                  <strong key={j} className="italic text-brand-royal">
                    {item.word} <sup>({item.n})</sup>
                  </strong>
                );
              })}
            </p>
          ))}
        </article>

        <div className="grid gap-3 sm:grid-cols-2">
          {thrillSynonyms.map((item) => {
            const value = answers[item.n];
            const ok = value === item.answer;
            return (
              <div key={item.n} className="rounded-md border border-border p-3 space-y-1">
                <p className="text-sm font-medium">
                  {item.n}. <em>{item.word}</em>
                </p>
                <div className="flex items-center gap-2">
                  <Select value={value} onValueChange={(v) => { setAnswers((a) => ({ ...a, [item.n]: v })); setChecked(false); }}>
                    <SelectTrigger aria-label={`Synonym ${item.n}`} className="w-full">
                      <SelectValue placeholder="Choose…" />
                    </SelectTrigger>
                    <SelectContent>
                      {item.options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  {checked && (ok ? <Check className="h-5 w-5 text-green-600 shrink-0" /> : <X className="h-5 w-5 text-destructive shrink-0" />)}
                </div>
                {checked && !ok && <p className="text-xs text-green-700">Answer: {item.answer}</p>}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={check}>Check answers</Button>
          <Button variant="outline" onClick={() => { setAnswers({}); setChecked(false); }}>Reset</Button>
          {checked && <span className="text-sm font-medium">Score: {score} / {thrillSynonyms.length}</span>}
        </div>
      </CardContent>
    </Card>
  );
};

export default GamblingSynonymsExercise;
