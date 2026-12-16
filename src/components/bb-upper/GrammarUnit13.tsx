import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const whilePrompts = [
  {
    n: 1,
    prompt: 'Marriott Hotel / situated / city centre / Hyatt Hotel / located / near airport',
    sample:
      'While the Marriott Hotel is situated in the city centre, the Hyatt Hotel is located near the airport.',
  },
  {
    n: 2,
    prompt: 'Expo Hotel / caters / business people / Bali Hotel / looks / tourists',
    sample:
      'While the Expo Hotel caters for business people, the Bali Hotel looks after tourists.',
  },
  {
    n: 3,
    prompt: 'British Airways / offers / business class and tourist class / EasyJet / has / only one class',
    sample:
      'Whereas British Airways offers business class and tourist class, EasyJet has only one class.',
  },
  {
    n: 4,
    prompt:
      'Forty per cent of business travellers / choose airlines / price / 35% of business travellers choose them / schedules',
    sample:
      'While forty per cent of business travellers choose airlines on price, 35% of business travellers choose them on schedules.',
  },
  {
    n: 5,
    prompt: 'Hilton Hotel / excellent conference facilities / Paradise Hotel / quiet / small / family-run',
    sample:
      'While the Hilton Hotel has excellent conference facilities, the Paradise Hotel is quiet, small and family-run.',
  },
];

const GrammarUnit13 = () => {
  const [whileAnswers, setWhileAnswers] = useState<Record<number, string>>({});
  const [whileShown, setWhileShown] = useState(false);

  return (
    <div className="space-y-10">
      {/* Intro */}
      <Card className="service-card">
        <CardContent className="p-6">
          <h2 className="text-2xl md:text-3xl font-bold font-merriweather text-foreground mb-2">
            Grammar Workshop — Unit 13
          </h2>
          <p className="text-muted-foreground">
            Practise contrasting ideas with <em>while</em> and <em>whereas</em>.
          </p>
        </CardContent>
      </Card>

      {/* While / Whereas */}
      <Card className="service-card">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold font-merriweather text-foreground mb-3">
            1. While and whereas for contrasting ideas
          </h3>
          <div className="bg-muted/30 rounded-lg p-4 border border-border mb-5 text-sm space-y-2">
            <p>
              <strong>While</strong> and <strong>whereas</strong> can be used to join two sentences with
              contrasting meanings:
            </p>
            <p className="italic">
              While/Whereas Rhône Poulenc produces chemicals, Nestlé produces food products.
            </p>
            <p>This can also be expressed:</p>
            <p className="italic">
              Rhône Poulenc produces chemicals while/whereas Nestlé produces food products.
            </p>
          </div>
          <p className="text-foreground mb-4">
            Use these prompts to write sentences using <em>while</em> or <em>whereas</em>.
          </p>
          <div className="space-y-4">
            {whilePrompts.map((p) => (
              <div key={p.n} className="border-l-4 border-primary/40 pl-4">
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>{p.n}.</strong> {p.prompt}
                </p>
                <Textarea
                  rows={2}
                  placeholder="Write your sentence..."
                  value={whileAnswers[p.n] || ''}
                  onChange={(e) => setWhileAnswers((prev) => ({ ...prev, [p.n]: e.target.value }))}
                />
                {whileShown && (
                  <p className="text-sm text-green-700 mt-2">
                    <strong>Sample:</strong> {p.sample}
                  </p>
                )}
              </div>
            ))}
          </div>
          <Button className="mt-5" onClick={() => setWhileShown(true)}>
            Show Sample Answers
          </Button>
        </CardContent>
      </Card>

    </div>
  );
};

export default GrammarUnit13;
