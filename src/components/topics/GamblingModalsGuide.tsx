import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const rows = [
  { modal: 'should', use: 'advice and what is the right thing to do', examples: ['You should set a budget before you play.', 'Gambling adverts shouldn’t target children.'] },
  { modal: 'would', use: 'imagined situations, polite requests and offers', examples: ['If I won the jackpot, I would buy a house.', 'Would you like to buy a raffle ticket?'] },
  { modal: 'could', use: 'possibility, past ability and suggestions', examples: ['Online betting could become addictive.', 'You could talk to a helpline.'] },
];

const past = [
  { form: 'should have + past participle', meaning: 'regret or criticism — it was a good idea, but it didn’t happen', example: 'I should have stopped when I was winning.' },
  { form: 'would have + past participle', meaning: 'an imagined past result', example: 'If I’d bought a ticket, I would have won.' },
  { form: 'could have + past participle', meaning: 'a past possibility that didn’t happen', example: 'He could have lost his house.' },
];

const GamblingModalsGuide = () => (
  <Card className="service-card p-0">
    <CardContent className="p-4 sm:p-6 space-y-5">
      <div>
        <p className="text-sm text-muted-foreground mb-1">Grammar focus</p>
        <h3 className="text-lg sm:text-2xl font-semibold font-merriweather text-foreground">4 · Should, would and could</h3>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          These modal verbs are followed by the infinitive without <em>to</em>: <em>You should <strong>stop</strong></em> (not <s>should to stop</s>).
          They have the same form for every person.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {rows.map((r) => (
          <div key={r.modal} className="rounded-lg border border-border bg-muted/40 p-4 space-y-2">
            <p className="text-lg font-semibold text-primary">{r.modal}</p>
            <p className="text-sm text-muted-foreground">{r.use}</p>
            <ul className="space-y-1">
              {r.examples.map((e) => <li key={e} className="text-sm italic text-foreground">{e}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-foreground">Talking about the past</h4>
        <div className="grid gap-3 md:grid-cols-3">
          {past.map((p) => (
            <div key={p.form} className="rounded-lg border border-border p-4 space-y-1">
              <p className="text-sm font-semibold text-primary">{p.form}</p>
              <p className="text-sm text-muted-foreground">{p.meaning}</p>
              <p className="text-sm italic">{p.example}</p>
            </div>
          ))}
        </div>
      </div>

      <Button asChild variant="outline" size="sm">
        <Link to="/grammar/if-and-wish">
          Practise conditionals in Grammar → If and Wish <ArrowRight className="h-4 w-4 ml-2" />
        </Link>
      </Button>
    </CardContent>
  </Card>
);

export default GamblingModalsGuide;
