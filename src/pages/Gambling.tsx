import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Dices, Sparkles, BookOpen, Newspaper, Languages, Youtube, MessagesSquare } from 'lucide-react';
import TechnicalRenderer from '@/components/technical/TechnicalRenderer';
import Flashcards from '@/components/presentations/Flashcards';
import PoliticsWritingBox from '@/components/topics/PoliticsWritingBox';
import GamblingModalsGuide from '@/components/topics/GamblingModalsGuide';
import GamblingSynonymsExercise from '@/components/topics/GamblingSynonymsExercise';
import gamblingHero from '@/assets/topics/gambling-hero.jpg';
import {
  warmUp, gamblingFlashcards, vocabularyActivities, lotteryReading, modernGambling,
  modalsPractice, videoActivities, finalTasks, advicePhrases, POKER_FACE_VIDEO_ID,
} from '@/data/gamblingData';

const Gambling = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Gambling, Lotteries & Addiction · B2/C1 English Topic Lesson"
      description="A B2/C1 English lesson on gambling, lotteries and addiction: gambling idioms, ten facts about lotteries, should/would/could grammar, a Lady Gaga Poker Face video task, role-play and advice writing."
    />
    <Navigation />
    <main className="container mx-auto px-4 py-6 sm:py-12 max-w-4xl">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/members/activities?tab=topics"><ArrowLeft className="h-4 w-4 mr-2" /> Back to Topics</Link>
      </Button>

      <header className="mb-6 sm:mb-8">
        <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2"><Dices className="h-4 w-4 text-primary" /> Topics · B2/C1</p>
        <h1 className="text-3xl sm:text-4xl font-bold font-merriweather text-foreground">Gambling — Luck, Lotteries and Addiction</h1>
        <p className="text-base sm:text-lg text-muted-foreground mt-2">
          Gambling idioms, ten facts about lotteries, the thrill and danger of addiction, should / would / could,
          a Poker Face video task, role-play and advice writing.
        </p>
        <img src={gamblingHero} alt="Poker chips, playing cards, dice and lottery tickets on a green card table" width={1600} height={900} className="w-full h-auto rounded-lg border border-border shadow-sm mt-4" />
      </header>

      <Tabs defaultValue="warmup" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6 mb-6 h-auto">
          <TabsTrigger value="warmup" className="gap-1.5 py-2"><Sparkles className="h-4 w-4" /> Warm-up</TabsTrigger>
          <TabsTrigger value="vocab" className="gap-1.5 py-2"><BookOpen className="h-4 w-4" /> Vocabulary</TabsTrigger>
          <TabsTrigger value="reading" className="gap-1.5 py-2"><Newspaper className="h-4 w-4" /> Reading</TabsTrigger>
          <TabsTrigger value="grammar" className="gap-1.5 py-2"><Languages className="h-4 w-4" /> Grammar</TabsTrigger>
          <TabsTrigger value="video" className="gap-1.5 py-2"><Youtube className="h-4 w-4" /> Video</TabsTrigger>
          <TabsTrigger value="tasks" className="gap-1.5 py-2"><MessagesSquare className="h-4 w-4" /> Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="warmup" className="space-y-4 sm:space-y-6">
          <TechnicalRenderer activities={warmUp} />
        </TabsContent>

        <TabsContent value="vocab" className="space-y-4 sm:space-y-6">
          <Flashcards title="2 · Life is a gamble — flashcards" description="Preview the idioms. Click a card to reveal its meaning and example." cards={gamblingFlashcards} />
          <TechnicalRenderer activities={vocabularyActivities} />
        </TabsContent>

        <TabsContent value="reading" className="space-y-4 sm:space-y-6">
          <TechnicalRenderer activities={lotteryReading} />
          <GamblingSynonymsExercise />
          <TechnicalRenderer activities={modernGambling} />
        </TabsContent>

        <TabsContent value="grammar" className="space-y-4 sm:space-y-6">
          <GamblingModalsGuide />
          <TechnicalRenderer activities={modalsPractice} />
        </TabsContent>

        <TabsContent value="video" className="space-y-4 sm:space-y-6">
          <TechnicalRenderer activities={videoActivities} />
          <p className="text-sm text-muted-foreground">
            Video not playing?{' '}
            <a href={`https://www.youtube.com/watch?v=${POKER_FACE_VIDEO_ID}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">Watch it on YouTube</a>.
          </p>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4 sm:space-y-6">
          <TechnicalRenderer activities={finalTasks} />
          <Card className="service-card p-0">
            <CardContent className="p-4 sm:p-6 space-y-4">
              <h3 className="text-lg sm:text-2xl font-semibold font-merriweather">6b · Writing: problem-solving letter</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                A reader has written to an advice column: “My brother spends half his salary on scratch cards and betting apps. He says he will win it all back. What should I do?”
                Write a reply (150–180 words) with at least three pieces of advice.
              </p>
              <div className="flex flex-wrap gap-2">
                {advicePhrases.map((p) => <span key={p} className="rounded-full border border-border bg-muted/50 px-3 py-1 text-sm">{p}</span>)}
              </div>
              <PoliticsWritingBox
                storageKey="gambling-advice-letter"
                model="Dear Worried Sister, I’m sorry to hear about your brother. First, you should talk to him calmly when he isn’t gambling, and explain that you are worried, not angry. You could suggest that he deletes the betting apps from his phone and asks his bank to block gambling payments. If I were you, I would also find a free helpline, such as GamCare, and offer to make the call with him. You shouldn’t lend him money, because he would probably use it to chase his losses. Finally, remember to look after yourself too. Supporting someone with an addiction is hard, and you could join a support group for families. With patience, he could get his life back on track. Best wishes, Sam"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
    <Footer />
  </div>
);

export default Gambling;
