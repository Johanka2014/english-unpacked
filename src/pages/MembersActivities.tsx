import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BookOpen, GraduationCap, Shield, FileText, Briefcase, Star, Mic,
  Megaphone, Wrench, Trophy, Award, Compass, Search, History, X, Presentation, Smartphone, Shuffle, Gamepad2, ArrowLeft, ScrollText, Moon, Music, Heart, Library, ShieldCheck, Recycle, Landmark, Castle, Dices, type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ── Types & data ────────────────────────────────────────────────────────────

interface Activity {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  color: string;
  group?: string;
  external?: boolean;
}

interface TabDef {
  value: string;
  label: string;
  icon: LucideIcon;
  activities: Activity[];
  groupOrder?: string[];
}

const TABS: TabDef[] = [
  {
    value: 'grammar',
    label: 'Grammar',
    icon: GraduationCap,
    activities: [
      {
        title: 'Grammar',
        description: "Murphy's English Grammar in Use — 145 units of theory, book exercises and supplementary practice",
        icon: FileText,
        path: '/grammar',
        color: 'text-rose-600',
      },
    ],
  },
  {
    value: 'business',
    label: 'Business',
    icon: Briefcase,
    groupOrder: ['Core courses', 'Profession-specific', 'Single lessons'],
    activities: [
      {
        title: 'Business Vocabulary',
        description: 'Master essential business English vocabulary across 47 topics with theory, practice and tests',
        icon: BookOpen,
        path: '/business-vocabulary',
        color: 'text-blue-600',
        group: 'Core courses',
      },
      {
        title: 'Business Benchmark Pre-Int to Int',
        description: 'B1 business English across 24 modules — reading, listening, writing, speaking, vocabulary and grammar',
        icon: Briefcase,
        path: '/business-benchmark',
        color: 'text-teal-600',
        group: 'Core courses',
      },
      {
        title: 'Business Benchmark Upper Intermediate',
        description: 'B2 business English across 24 units with reading, listening, writing, speaking, vocabulary and grammar workshops',
        icon: Briefcase,
        path: '/bb-upper',
        color: 'text-sky-600',
        group: 'Core courses',
      },
      {
        title: 'Oxford English for Human Resources',
        description: 'HR English across 6 units — recruitment, selection, employee relations, development, remuneration and industrial relations',
        icon: BookOpen,
        path: '/hr-english',
        color: 'text-teal-700',
        group: 'Profession-specific',
      },
      {
        title: 'Cambridge English for Engineering',
        description: 'Engineering English across 10 units — technology, materials, design, safety, monitoring, and pushing the boundaries',
        icon: Wrench,
        path: '/engineering-english',
        color: 'text-slate-700',
        group: 'Profession-specific',
      },
      {
        title: 'Tech Talk Intermediate',
        description: 'Oxford Business English — 18 units pairing Student\u2019s Book with Workbook practice and Teacher\u2019s Book answer keys & audio scripts',
        icon: Wrench,
        path: '/tech-talk',
        color: 'text-cyan-700',
        group: 'Profession-specific',
      },
      {
        title: 'Technical English: Vocabulary and Grammar',
        description: 'Brieger & Pohl — 50 topics across professional activities, industry profiles and 20 grammar uses',
        icon: BookOpen,
        path: '/technical-english',
        color: 'text-slate-600',
        group: 'Profession-specific',
      },
      {
        title: 'Insurance Vocabulary',
        description: 'Master essential insurance terminology for business and travel',
        icon: Shield,
        path: '/insurance-vocabulary',
        color: 'text-orange-600',
        group: 'Single lessons',
      },
      {
        title: 'Pensions & Finance Vocabulary',
        description: 'Learn 33 essential pension and financial product terms — flashcards, gap-fill, matching and multiple choice',
        icon: Landmark,
        path: '/pensions-finance',
        color: 'text-brand-royal',
        group: 'Single lessons',
      },
      {
        title: 'English for Presentations',
        description: 'Master the language of business presentations: welcoming audiences, structuring talks, attention-grabbing openings, and dealing with nervousness',
        icon: Presentation,
        path: '/presentations',
        color: 'text-blue-700',
        group: 'Single lessons',
      },
      {
        title: 'Business Phrasal Verbs',
        description: 'Mobile-friendly app to master 16 business phrasal verbs — dictionary, flashcards and sentence quiz',
        icon: Smartphone,
        path: '/bizphrasal',
        color: 'text-blue-600',
        group: 'Single lessons',
      },
      {
        title: 'Top 20 Business Vocabulary',
        description: 'Mobile-first app covering 290+ essential business words across 14 areas — banking, contracts, marketing, law and more',
        icon: Smartphone,
        path: '/business-vocab-app',
        color: 'text-blue-600',
        group: 'Single lessons',
      },
      {
        title: 'Sports Idioms for Business',
        description: 'Learn and practise 16 common sports idioms used at work — searchable study list, flashcards and sentence quiz',
        icon: BookOpen,
        path: '/business-idioms',
        color: 'text-brand-royal',
        group: 'Single lessons',
      },
      {
        title: 'Word Scramble',
        description: 'Timed letter-tile game — build as many words as you can in 60 seconds. Themed sets for everyday, travel and business English.',
        icon: Shuffle,
        path: '/word-scramble',
        color: 'text-indigo-600',
        group: 'Single lessons',
      },
    ],
  },
  {
    value: 'pronunciation',
    label: 'Pronunciation',
    icon: Mic,
    activities: [
      {
        title: 'Pronunciation Practice Course',
        description: 'Master English pronunciation across 8 sections — sounds, connected speech, word stress, intonation and more',
        icon: Mic,
        path: '/pronunciation',
        color: 'text-indigo-600',
      },
      {
        title: 'Connected Speech',
        description: 'Master 6 lessons on linking, intrusive /r/, elision, assimilation and reductions — with theory, examples and quizzes',
        icon: Megaphone,
        path: '/connected-speech',
        color: 'text-indigo-500',
      },
    ],
  },
  {
    value: 'exams',
    label: 'Exams',
    icon: Award,
    groupOrder: ['PET (B1)', 'FCE (B2)', 'CAE (C1)', 'Maturita'],
    activities: [
      {
        title: 'PET Word Quest',
        description: 'Gamified Cambridge PET (B1) vocabulary trainer — flashcards, quizzes, spelling, listen & spell, plus a 60-second daily challenge',
        icon: Gamepad2,
        path: '/pet-word-quest',
        color: 'text-violet-600',
        group: 'PET (B1)',
      },
      {
        title: 'English File Intermediate',
        description: 'New English File 5th edition (B1+) — File 1 "How we eat" with vocabulary, pronunciation, reading, video interviews and grammar. Files 2–12 coming soon.',
        icon: Library,
        path: '/english-file-intermediate',
        color: 'text-sky-600',
        group: 'PET (B1)',
      },
      {
        title: 'FCE Vocabulary Practice',
        description: 'Build your FCE vocabulary with comprehensive exercises',
        icon: BookOpen,
        path: '/fce-vocab-practice',
        color: 'text-green-600',
        group: 'FCE (B2)',
      },
      {
        title: 'FCE Word Quest',
        description: 'Gamified Cambridge FCE (B2) vocabulary trainer — flashcards, quizzes, spelling, listen & spell, plus a 60-second daily challenge',
        icon: Gamepad2,
        path: '/fce-word-quest',
        color: 'text-emerald-600',
        group: 'FCE (B2)',
      },
      {
        title: 'CAE Exam Practice',
        description: 'Prepare for Cambridge Advanced English with targeted practice',
        icon: GraduationCap,
        path: '/cae-exam-practice',
        color: 'text-purple-600',
        group: 'CAE (C1)',
      },
      {
        title: 'CAE Word Quest',
        description: 'Gamified Cambridge CAE (C1) vocabulary trainer built from the Oxford CAE Result! wordlist — flashcards, quizzes, spelling, listen & spell, plus a 60-second daily challenge',
        icon: Gamepad2,
        path: '/cae-word-quest',
        color: 'text-purple-600',
        group: 'CAE (C1)',
      },
      {
        title: 'Maturita Speaking Practice',
        description: 'Master all 28 maturita speaking topics with structured learning, sample sentences and official exam practice',
        icon: GraduationCap,
        path: '/maturita-speaking',
        color: 'text-red-600',
        group: 'Maturita',
      },
      {
        title: 'Solutions Intermediate — Maturita Practice',
        description: 'Interactive practice built from the Solutions Intermediate (3rd edition) coursebook — ten units of vocabulary, grammar, listening, reading, speaking and writing',
        icon: GraduationCap,
        path: '/solutions-intermediate',
        color: 'text-red-600',
        group: 'Maturita',
      },
    ],
  },

  {
    value: 'topics',
    label: 'Topics',
    icon: Compass,
    activities: [
      {
        title: 'Sport',
        description: 'Explore sport-themed lessons — starting with "The Price of Passion", a B2 lesson on dynamic ticket pricing',
        icon: Compass,
        path: '/topics/sport',
        color: 'text-orange-600',
      },
      {
        title: 'Sleep',
        description: 'B2 lesson on sleep — reading, sleep vocabulary and similes, "used to / be used to / get used to" grammar, and a mixed quiz',
        icon: Moon,
        path: '/topics/sleep',
        color: 'text-indigo-600',
      },
      {
        title: 'Music Festivals',
        description: 'B1–B2 lesson on music festivals — festival vocabulary, a British Council video, compound nouns and readings on Glastonbury, Notting Hill Carnival, the Sahara and the BBC Proms',
        icon: Music,
        path: '/topics/music-festivals',
        color: 'text-pink-600',
      },
      {
        title: 'Weddings',
        description: 'B2 lesson on weddings — wedding vocabulary and flashcards, customs around the world, giving notice of marriage in the UK, a TED-Ed talk on the history of marriage, and speaking & writing tasks',
        icon: Heart,
        path: '/topics/weddings',
        color: 'text-rose-600',
      },
      {
        title: 'Insurance',
        description: 'B2 lesson on travel and health insurance — policy vocabulary and flashcards, a dental emergency abroad, lost baggage, UK and US health systems, a TED talk on the psychology of insurance, roleplays and an essay',
        icon: ShieldCheck,
        path: '/topics/insurance',
        color: 'text-emerald-600',
      },
      {
        title: 'Dolly Parton: Building an Empire',
        description: 'B2 business lesson — how Dolly Parton turned fame into a $450m empire: business vocabulary flashcards, a word-order activity, readings on Dollywood and 9 to 5, a licensing roleplay and a writing task',
        icon: Music,
        path: '/topics/dolly-parton',
        color: 'text-amber-600',
      },
      {
        title: 'Recycling: Rubbish or Resource?',
        description: 'B2 lesson on waste and recycling — vocabulary flashcards and gap-fills, Scotland\'s deposit return scheme, a Cambridge-style gapped text on the recycling symbol, a Use of English cloze, a TED talk on the circular economy, plus speaking and writing',
        icon: Recycle,
        path: '/topics/recycling',
        color: 'text-green-600',
      },
      {
        title: 'Politics: Power and Participation',
        description: 'B2 lesson on political systems and elections — vocabulary flashcards, global voting and misinformation, UK election night, second conditional policies, media literacy, a manifesto builder, roleplay and opinion writing',
        icon: Landmark,
        path: '/topics/politics',
        color: 'text-blue-700',
      },
      {
        title: 'A Trip to Budapest',
        description: 'B1 lesson mixing Budapest history with places visited — statues, City Park, the Danube memorials, Buda Castle, Hungarian food and thermal baths, with reading, comprehension and vocabulary',
        icon: Castle,
        path: '/topics/budapest',
        color: 'text-red-700',
      },
      {
        title: 'Gambling: Luck, Lotteries and Addiction',
        description: 'B2/C1 lesson on gambling — idioms from card games, ten facts about lotteries, the thrill of gambling, should/would/could, a Lady Gaga Poker Face video task, role-play and advice writing',
        icon: Dices,
        path: '/topics/gambling',
        color: 'text-emerald-700',
      },
    ],
  },
  {
    value: 'young-learners',
    label: 'Young Learners',
    icon: Star,
    activities: [
      {
        title: 'Get Ready for Movers',
        description: 'Cambridge A1 Movers — numbers, addresses, action words and language practice',
        icon: BookOpen,
        path: '/movers-practice',
        color: 'text-brand-royal',
      },
      {
        title: 'Practice Tests for Starters',
        description: 'Fun practice tests for the Cambridge Pre A1 Starters exam with Listening, Reading & Writing, and Speaking',
        icon: Star,
        path: '/starters-practice',
        color: 'text-pink-600',
      },
      {
        title: 'Starters Word Games',
        description: 'Picture flashcards and word games for the full Cambridge Pre A1 Starters vocabulary — listen, match and spell',
        icon: Gamepad2,
        path: 'https://sara-vocab-challenge.lovable.app',
        color: 'text-amber-600',
        external: true,
      },
    ],
  },
];

const LEGACY_SLUG_MAP: Record<string, string> = {
  vocabulary: 'business',
  cambridge: 'exams',
  maturita: 'exams',
  hr: 'business',
  engineering: 'business',
};

// ── Recently opened ─────────────────────────────────────────────────────────

const RECENTS_KEY = 'eu:recent-activities';
const RECENTS_MAX = 3;

interface RecentEntry {
  path: string;
  title: string;
  tab: string;
}

function loadRecents(): RecentEntry[] {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    return raw ? (JSON.parse(raw) as RecentEntry[]) : [];
  } catch {
    return [];
  }
}

function pushRecent(entry: RecentEntry) {
  try {
    const current = loadRecents().filter((r) => r.path !== entry.path);
    const next = [entry, ...current].slice(0, RECENTS_MAX);
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

// ── Tile renderer ───────────────────────────────────────────────────────────

const ActivityTile = ({
  activity,
  tabValue,
  showTabBadge = false,
  onOpen,
}: {
  activity: Activity;
  tabValue: string;
  showTabBadge?: boolean;
  onOpen: (a: Activity, tab: string) => void;
}) => {
  const Icon = activity.icon;
  const tabLabel = TABS.find((t) => t.value === tabValue)?.label;
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    activity.external ? (
      <a href={activity.path} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(activity, tabValue)}>
        {children}
      </a>
    ) : (
      <Link to={activity.path} onClick={() => onOpen(activity, tabValue)}>{children}</Link>
    );
  return (
    <Wrapper>
      <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
        <CardHeader>
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className={`p-2 rounded-lg bg-muted ${activity.color}`}>
              <Icon className="h-6 w-6" />
            </div>
            {showTabBadge && tabLabel && (
              <Badge variant="secondary" className="text-xs">in {tabLabel}</Badge>
            )}
          </div>
          <CardTitle className="text-xl">{activity.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base">{activity.description}</CardDescription>
        </CardContent>
      </Card>
    </Wrapper>
  );
};

const ActivityGroup = ({
  title,
  activities,
  tabValue,
  onOpen,
}: {
  title?: string;
  activities: Activity[];
  tabValue: string;
  onOpen: (a: Activity, tab: string) => void;
}) => (
  <div className="mb-10 last:mb-0">
    {title && (
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-1">
        {title}
      </h2>
    )}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {activities.map((a) => (
        <ActivityTile key={a.path} activity={a} tabValue={tabValue} onOpen={onOpen} />
      ))}
    </div>
  </div>
);

interface ExamGroupMeta {
  id: string;
  group: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

const EXAM_GROUPS: ExamGroupMeta[] = [
  {
    id: 'pet',
    group: 'PET (B1)',
    title: 'PET (B1)',
    description: 'Cambridge Preliminary English Test — B1 level vocabulary games and practice activities',
    icon: Award,
    color: 'text-violet-600',
  },
  {
    id: 'fce',
    group: 'FCE (B2)',
    title: 'FCE (B2)',
    description: 'Cambridge First Certificate — B2 level vocabulary trainer and exam-focused practice',
    icon: Trophy,
    color: 'text-emerald-600',
  },
  {
    id: 'cae',
    group: 'CAE (C1)',
    title: 'CAE (C1)',
    description: 'Cambridge Advanced English — C1 level vocabulary trainer and exam practice',
    icon: GraduationCap,
    color: 'text-purple-600',
  },
  {
    id: 'maturita',
    group: 'Maturita',
    title: 'Maturita',
    description: 'Czech school-leaving exam — structured speaking practice across all 28 topics',
    icon: ScrollText,
    color: 'text-red-600',
  },
];

const TabBody = ({
  tab,
  onOpen,
  examId,
  onSelectExam,
  onClearExam,
}: {
  tab: TabDef;
  onOpen: (a: Activity, tab: string) => void;
  examId?: string | null;
  onSelectExam?: (id: string) => void;
  onClearExam?: () => void;
}) => {
  // Special two-level view for Exams tab
  if (tab.value === 'exams') {
    if (!examId) {
      return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {EXAM_GROUPS.map((eg) => {
            const Icon = eg.icon;
            return (
              <button
                key={eg.id}
                type="button"
                onClick={() => onSelectExam?.(eg.id)}
                className="text-left"
              >
                <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  <CardHeader>
                    <div className={`p-2 rounded-lg bg-muted w-fit ${eg.color} mb-2`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{eg.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{eg.description}</CardDescription>
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      );
    }
    const eg = EXAM_GROUPS.find((e) => e.id === examId);
    if (!eg) return null;
    const items = tab.activities.filter((a) => a.group === eg.group);
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" size="sm" onClick={onClearExam} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            All exams
          </Button>
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-md bg-muted ${eg.color}`}>
              <eg.icon className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-semibold">{eg.title}</h2>
          </div>
        </div>
        {items.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            No activities yet for this exam.
          </div>
        ) : (
          <ActivityGroup activities={items} tabValue={tab.value} onOpen={onOpen} />
        )}
      </div>
    );
  }

  if (!tab.groupOrder) {
    return <ActivityGroup activities={tab.activities} tabValue={tab.value} onOpen={onOpen} />;
  }
  return (
    <>
      {tab.groupOrder.map((group) => {
        const items = tab.activities.filter((a) => a.group === group);
        if (items.length === 0) return null;
        return (
          <ActivityGroup
            key={group}
            title={group}
            activities={items}
            tabValue={tab.value}
            onOpen={onOpen}
          />
        );
      })}
    </>
  );
};

// ── Page ────────────────────────────────────────────────────────────────────

const MembersActivities = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const rawTab = searchParams.get('tab');
  const resolvedTab = rawTab && LEGACY_SLUG_MAP[rawTab] ? LEGACY_SLUG_MAP[rawTab] : rawTab;
  const validTab = TABS.find((t) => t.value === resolvedTab)?.value ?? TABS[0].value;
  const examId = searchParams.get('exam');
  const setExam = (id: string) => navigate(`/members/activities?tab=exams&exam=${id}`, { replace: true });
  const clearExam = () => navigate(`/members/activities?tab=exams`, { replace: true });

  const [query, setQuery] = useState('');
  const [recents, setRecents] = useState<RecentEntry[]>([]);

  useEffect(() => {
    setRecents(loadRecents());
  }, []);

  // Redirect legacy slugs in the URL
  useEffect(() => {
    if (rawTab && LEGACY_SLUG_MAP[rawTab]) {
      navigate(`/members/activities?tab=${LEGACY_SLUG_MAP[rawTab]}`, { replace: true });
    }
  }, [rawTab, navigate]);

  const handleOpen = (activity: Activity, tab: string) => {
    const entry: RecentEntry = { path: activity.path, title: activity.title, tab };
    pushRecent(entry);
    setRecents((prev) => [entry, ...prev.filter((r) => r.path !== entry.path)].slice(0, RECENTS_MAX));
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const out: { tabValue: string; activity: Activity }[] = [];
    TABS.forEach((t) => {
      t.activities.forEach((a) => {
        if (a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) {
          out.push({ tabValue: t.value, activity: a });
        }
      });
    });
    return out;
  }, [query]);

  const allActivities = useMemo(() => {
    const map = new Map<string, { activity: Activity; tabValue: string }>();
    TABS.forEach((t) => t.activities.forEach((a) => map.set(a.path, { activity: a, tabValue: t.value })));
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-20">
        <div className="mb-10 text-center">
          <Badge className="mb-4">Members Only</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">Practice Activities</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enhance your English skills with our exclusive interactive practice tools
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Recently opened */}
          {recents.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                <History className="h-4 w-4" />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Recently opened</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {recents.map((r) => {
                  const meta = allActivities.get(r.path);
                  const Icon = meta?.activity.icon ?? FileText;
                  return (
                    <Link
                      key={r.path}
                      to={r.path}
                      onClick={() => meta && handleOpen(meta.activity, meta.tabValue)}
                      className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                    >
                      <div className={`p-2 rounded-md bg-muted ${meta?.activity.color ?? ''}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-medium truncate">{r.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search activities by title or description…"
              className="pl-9 pr-9"
              aria-label="Search activities"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Results or tabs */}
          {searchResults ? (
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                {searchResults.length} result{searchResults.length === 1 ? '' : 's'} for "{query}"
              </p>
              {searchResults.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  No activities match your search. Try a different keyword.
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map(({ activity, tabValue }) => (
                    <ActivityTile
                      key={activity.path}
                      activity={activity}
                      tabValue={tabValue}
                      showTabBadge
                      onOpen={handleOpen}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Tabs value={validTab} onValueChange={(v) => navigate(`/members/activities?tab=${v}`, { replace: true })}>
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6 mb-8 h-auto flex-wrap">
                {TABS.map((t) => {
                  const Icon = t.icon;
                  return (
                    <TabsTrigger key={t.value} value={t.value} className="gap-2">
                      <Icon className="h-4 w-4" />
                      <span>{t.label}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
              {TABS.map((t) => (
                <TabsContent key={t.value} value={t.value}>
                  <TabBody
                    tab={t}
                    onOpen={handleOpen}
                    examId={t.value === 'exams' ? examId : null}
                    onSelectExam={setExam}
                    onClearExam={clearExam}
                  />
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MembersActivities;
