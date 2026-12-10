import type { Activity } from './engineeringData';
import type { FlashcardItem } from '@/components/presentations/Flashcards';
import lotteryBalls from '@/assets/topics/gambling-lottery-balls.jpg.asset.json';

export const POKER_FACE_VIDEO_ID = 'bESGLojNjSo';

export const warmUp: Activity[] = [
  {
    type: 'intro',
    title: '1 · Are you one of life’s gamblers?',
    body: 'Read each statement and decide: Yes, No or Not sure? Then compare your answers with a partner and explain them.',
    bullets: [
      'I never put money on a horse, a race, or anything like that.',
      'If I was investing money, I’d probably hedge my bets and split it up.',
      'There’s no excuse for taking risks when you’re driving.',
      'I’m always prepared to stick my neck out if someone asks my opinion.',
      'When people threaten to do things, I rarely call their bluff.',
      'I’m not the kind of person to get myself into difficult situations.',
      'In life, I think I tend to play it safe most of the time.',
      'Would I risk my neck to save someone else? That’s a difficult one.',
    ],
  },
  {
    type: 'discussion',
    title: '1b · Lotteries in your country',
    body: 'Choose two of these questions to ask and answer with a partner.',
    bullets: [
      'How many lotteries do you know about in your country?',
      'Do you know countries where lotteries are popular?',
      'What do you think about lotteries?',
      'Would you ever spend money on a lottery?',
    ],
  },
];

export const gamblingFlashcards: FlashcardItem[] = [
  { term: 'put money on sth', definition: 'bet money on a horse, team, etc. in a race or game', example: 'I wouldn’t put money on them winning the league.' },
  { term: 'hedge your bets', definition: 'reduce the risk of losing by choosing several possibilities instead of one', example: 'She hedged her bets and applied to five universities.' },
  { term: 'split sth up', definition: 'divide something into smaller parts', example: 'Split your savings up into different accounts.' },
  { term: 'stick your neck out', definition: 'take a risk by saying or doing something that may be criticised', example: 'He stuck his neck out and predicted the result.' },
  { term: 'call sb’s bluff', definition: 'tell someone to do what they threaten because you don’t believe they will', example: 'She threatened to resign, so her boss called her bluff.' },
  { term: 'get yourself into sth', definition: 'become involved in a difficult situation, often without intending to', example: 'He got himself into serious debt with online betting.' },
  { term: 'play (it) safe', definition: 'avoid taking any big risks', example: 'I’ll play it safe and keep my money in the bank.' },
  { term: 'risk your neck', definition: 'risk being killed or injured to do something', example: 'Firefighters risk their necks every day.' },
  { term: 'hit the jackpot', definition: 'have great success or luck', example: 'She really hit the jackpot with her new job.' },
  { term: 'against all the odds', definition: 'despite very great difficulties', example: 'Against all the odds, the small team won the cup.' },
  { term: 'on the cards', definition: 'likely to happen', example: 'A rise in prices has been on the cards for months.' },
  { term: 'the luck of the draw', definition: 'a result decided by chance, not skill', example: 'Who gets the window seat is just the luck of the draw.' },
];

export const vocabularyActivities: Activity[] = [
  {
    type: 'type-blanks',
    title: '2b · Literal meanings',
    body: 'Life is full of uncertainties, so we often talk about it as if it were gambling. Complete the definitions with: jackpot, toss, hand, stake, chips, deals, odds, bluff.',
    phraseBank: true,
    blanks: [
      { prompt: 'If you get three aces when you are playing poker, you probably have a winning ___.', answer: 'hand' },
      { prompt: 'Before a football match, the captains ___ a coin to see who will start the game.', answer: 'toss' },
      { prompt: 'The ___ in favour of winning the National Lottery are about 14 million to one.', answer: 'odds' },
      { prompt: 'When you are playing cards, one person ___ the cards to the other players.', answer: 'deals' },
      { prompt: 'The top prize you can win in a lottery is the ___.', answer: 'jackpot' },
      { prompt: 'The money that you gamble on a horse, for example, is a ___.', answer: 'stake' },
      { prompt: 'If you ___ when playing cards, you pretend to have a better hand than you actually have.', answer: 'bluff' },
      { prompt: 'If you ___ your way, you pretend to know a lot about something when, in fact, you know very little.', answer: 'bluff' },
      { prompt: 'In a casino, you don’t use money; you use ___.', answer: 'chips' },
    ],
  },
  {
    type: 'multiple-choice',
    title: '2c · A lousy hand',
    body: 'Choose the expression that best completes each reply.',
    mcq: [
      { question: '“Jim’s been made redundant again. He’s had no luck at all in the last ten years.” — “You’re right. If you ask me, he’s been dealt ___.”', options: ['a lousy hand', 'a bit of a gamble', 'something up your sleeve'], answerIndex: 0 },
      { question: '“Don’t worry. I’ve got an idea I haven’t told you about yet.” — “Thank goodness you’ve always got ___!”', options: ['the chips are down', 'something up your sleeve', 'a lousy hand'], answerIndex: 1 },
      { question: '“I’ve decided to give up my job and go self-employed.” — “Well, good luck! Working for yourself can be ___.”', options: ['a bit of a gamble', 'play your cards right', 'a lousy hand'], answerIndex: 0 },
      { question: '“I’ve just got a job at Mexy’s.” — “Congratulations. If you ___, you’ll do very well there.”', options: ['the chips are down', 'play your cards right', 'put money on it'], answerIndex: 1 },
      { question: '“I think the company is having a bad year.” — “We’ll just have to work that bit harder. We usually do when ___.”', options: ['the chips are down', 'a bit of a gamble', 'something up your sleeve'], answerIndex: 0 },
      { question: '“I hope the weather clears up by the weekend. I’ve promised the kids a picnic.” — “___ if I were you!”', options: ['Play your cards right', 'I wouldn’t put money on it', 'You’ve been dealt a lousy hand'], answerIndex: 1 },
    ],
  },
  {
    type: 'type-blanks',
    title: '2d · The luck of the draw',
    body: 'Complete each sentence with one of these idioms: show your hand, at stake, on the cards, you win some, you lose some, bluff my way, the luck of the draw, against all the odds, a toss-up, take my chances, hit the jackpot.',
    phraseBank: true,
    blanks: [
      { prompt: '“Why do you think I’ve been chosen to make the speech?” — “Don’t ask me! It’s just ___!”', answer: 'the luck of the draw' },
      { prompt: 'When you start negotiating, let the other person make the first offer. Never ___ too early.', answer: 'show your hand' },
      { prompt: 'Get to work 5 minutes early, not 5 minutes late. Do you realise your job’s ___?', answer: 'at stake' },
      { prompt: '“Don’t worry. I can look after myself. I can always ___ out of trouble.”', answer: 'bluff my way' },
      { prompt: 'I’m philosophical about failure. My view is: ___.', answer: 'you win some, you lose some' },
      { prompt: 'Thanks for your advice, but I don’t want to go to university. I’ll ___ in the real world.', answer: 'take my chances' },
      { prompt: 'I don’t know how they found that yachtsman in the South Atlantic. But he survived ___.', answer: 'against all the odds' },
      { prompt: 'We can’t decide where to go on holiday this year. It’s ___ between Spain and Italy.', answer: 'a toss-up' },
      { prompt: 'I’ve passed my exam, got the travel grant and been offered a fantastic job. I guess I’ve ___.', answer: 'hit the jackpot' },
      { prompt: 'I think the Government is going to have to put VAT up. It’s been ___ for a while.', answer: 'on the cards' },
    ],
  },
  {
    type: 'type-blanks',
    title: '2e · Revision',
    body: 'Put these verbs into the expressions: put, got, play, show, dealt, take.',
    phraseBank: true,
    blanks: [
      { prompt: 'I’ve been ___ a lousy hand.', answer: 'dealt' },
      { prompt: 'If you ___ your cards right, …', answer: 'play' },
      { prompt: 'I wouldn’t ___ money on it.', answer: 'put' },
      { prompt: 'I’ve ___ something up my sleeve.', answer: 'got' },
      { prompt: 'Don’t ___ your hand too early.', answer: 'show' },
      { prompt: 'I’ll ___ my chances.', answer: 'take' },
    ],
  },
  {
    type: 'matching',
    title: '2f · Risk-taking collocations',
    body: 'Match the verbs with the endings.',
    pairs: [
      { id: 1, left: 'stick', right: 'your neck out' },
      { id: 2, left: 'risk', right: 'your neck' },
      { id: 3, left: 'call', right: 'someone’s bluff' },
      { id: 4, left: 'split', right: 'something up' },
      { id: 5, left: 'hedge', right: 'your bets' },
      { id: 6, left: 'play', right: 'it safe' },
    ],
  },
  {
    type: 'type-blanks',
    title: '2g · Take a risk?',
    body: 'Complete the sentences with one word in each gap.',
    blanks: [
      { prompt: 'Most people would say nothing in that situation, but my brother is always prepared to ___ his neck out and say what he thinks.', answer: 'stick' },
      { prompt: 'I’m always very careful not to get myself ___ debt.', answer: 'into' },
      { prompt: 'I wanted a photo of the shark, but I wouldn’t risk my ___ trying to get it.', answer: 'neck' },
      { prompt: 'He threatened me, saying he had a gun, but I called his ___ and he had nothing.', answer: 'bluff' },
      { prompt: 'I wasn’t sure who would win, so I ___ my bets and put money on two of them.', answer: 'hedged' },
      { prompt: 'Accountants often advise you to play it safe and ___ the money up into different investments.', answer: 'split' },
    ],
  },
  {
    type: 'discussion',
    title: '2h · About you',
    body: 'Go back to the “Are you one of life’s gamblers?” survey. Explain your answers to a partner using the new idioms.',
    bullets: ['When was the last time you hit the jackpot in some way?', 'When do you prefer to play it safe?', 'Have you ever stuck your neck out at work or school?'],
  },
];

export const lotteryReading: Activity[] = [
  {
    type: 'reading',
    title: '3 · Ten facts about … lotteries',
    newspaper: true,
    source: 'Power & Money',
    image: lotteryBalls.url,
    imageAlt: 'Colourful numbered lottery balls in a lottery drum',
    passage: [
      '1 · The concept of a lottery goes back to ancient times. There were recorded examples of lotteries in ancient China, Greece and Roman societies. In Ancient Rome, lotteries were organised to raise money for city repairs and were used quite often as entertainment at dinner parties.',
      '2 · The English word lottery comes from the Dutch word loterij, which is derived from the Dutch word lot meaning fate. The staatsloterij, the lottery of the Dutch state, is the oldest lottery still running.',
      '3 · The majority of modern lotteries are run by governments who use the money for various projects. They are a form of voluntary tax.',
      '4 · The national lottery of Britain has created quite a number of millionaires (some say over 1,500), and on average three people win a prize almost every second.',
      '5 · Contrary to what most people believe, many very large lottery prizes are not given in one big payment. This is especially the case in the United States, where winners have the choice of an annual payment or a lump sum. The lump sum can often be quite low, or at least lower than the advertised jackpot.',
      '6 · Lotteries exploit poor people. Families with very low incomes often spend quite a lot more on the lottery than those with high incomes. Sales of lottery tickets also go up in difficult economic times.',
      '7 · It is generally believed that Spain’s El Gordo Christmas lottery is the world’s largest lottery. The winning number is printed on multiple tickets, which are then sold in fractions, meaning that El Gordo prizes are usually split between the multiple winners.',
      '8 · The chances of winning a lottery are very small. A lottery ticket buyer (in the US) is 5 times more likely to be eaten by a shark, 6,000 times more likely to be hit by a car and 500,000 times more likely to die in an airline crash.',
      '9 · Lottery projects have been quite valuable as a source of funds for many government projects. In Britain the first decade of the modern national lottery showed many positive results. It funded major projects in the arts, and money from lotteries was used to help various health and education projects.',
      '10 · A lottery is a form of gambling. All experts agree that gambling is addictive, so lotteries are also addictive.',
    ],
  },
  {
    type: 'multiple-choice',
    title: '3b · Where did each fact come from?',
    body: 'The facts come from three sources. Decide which source each fact probably came from.',
    mcq: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
      question: `Fact ${n}`,
      options: ['an encyclopaedia article', 'a business article about the benefits of lotteries', 'a website about gambling addiction'],
      answerIndex: [0, 0, 0, 1, 0, 2, 0, 2, 1, 2][n - 1],
    })),
  },
  {
    type: 'discussion',
    title: '3c · Your opinion',
    body: 'Which facts did you find most interesting? Do you think lotteries are a good or a bad thing? Why? Tell a partner.',
  },
];

export const thrillPassage = [
  'The thrill of gambling has accompanied mankind throughout its whole complex history. The ancient people whose {{1}} of life was {{2}} by a belief in {{3}} phenomena considered their existence a game of chance governed by their gods’ {{4}}. Therefore, the objects of gambling frequently became the items of a {{5}} offering which were supposed to influence the gods’ decisions on the events to come. In the course of time, gambling turned into a highly favoured {{6}} among {{7}} members of many societies and at present it is said to be one of the most rapidly developing branches of the entertainment industry.',
  'It is practised in its different forms in almost all the corners of the globe. Annually, millions of individuals {{8}} their luck in casinos at bingo, roulette, dice or card games. Another {{9}} habit of gambling takes the form of betting on the results of sports events like horse racing or football matches.',
  'Unfortunately, on many occasions the practice of gambling turns into an addictive habit. {{10}} players find it an irresistible {{11}} to place a bet so as to provide themselves with the desirable thrill. The alluring prospect of winning {{12}} fortunes {{13}} the notorious gamblers to seek excitement, often at the cost of a disrupted family life and damaged psyche. Those who escape into the {{14}} world of gambling successes experience the illusory feeling of being independent, {{15}} and always within the reach of a stroke of good luck.',
];

export interface SynonymItem { n: number; word: string; options: string[]; answer: string }

export const thrillSynonyms: SynonymItem[] = [
  { n: 1, word: 'perception', options: ['discernment', 'eyesight', 'sensation', 'glimpse'], answer: 'discernment' },
  { n: 2, word: 'determined', options: ['implied', 'referred', 'pertained', 'influenced'], answer: 'influenced' },
  { n: 3, word: 'mysterious', options: ['unanswerable', 'unresolved', 'inexplicable', 'dubious'], answer: 'inexplicable' },
  { n: 4, word: 'good-will', options: ['fancy', 'benevolence', 'affection', 'charity'], answer: 'benevolence' },
  { n: 5, word: 'spiritual', options: ['extraterrestrial', 'secular', 'divine', 'supernatural'], answer: 'divine' },
  { n: 6, word: 'pastime', options: ['diversion', 'distortion', 'derailment', 'disruption'], answer: 'diversion' },
  { n: 7, word: 'wealthy', options: ['prolific', 'bountiful', 'efficacious', 'affluent'], answer: 'affluent' },
  { n: 8, word: 'try', options: ['make do with', 'take a turn for', 'pull rank on', 'have a go at'], answer: 'have a go at' },
  { n: 9, word: 'widespread', options: ['plentiful', 'luxuriant', 'prominent', 'prevalent'], answer: 'prevalent' },
  { n: 10, word: 'Habitual', options: ['Compulsive', 'Assured', 'Ceaseless', 'Compelling'], answer: 'Compulsive' },
  { n: 11, word: 'temptation', options: ['allure', 'appetite', 'ambition', 'appeal'], answer: 'allure' },
  { n: 12, word: 'vast', options: ['immense', 'extensive', 'spacious', 'roomy'], answer: 'immense' },
  { n: 13, word: 'drives', options: ['impels', 'steers', 'transports', 'conducts'], answer: 'impels' },
  { n: 14, word: 'imaginary', options: ['illusory', 'imaginative', 'ingenious', 'idealistic'], answer: 'illusory' },
  { n: 15, word: 'unbeatable', options: ['invincible', 'unbeaten', 'unrivalled', 'indelible'], answer: 'invincible' },
];

export const scoreSynonyms = (answers: Record<number, string>) =>
  thrillSynonyms.filter((s) => answers[s.n] === s.answer).length;

export const modernGambling: Activity[] = [
  {
    type: 'intro',
    title: '3e · Gambling today',
    body: 'Gambling has moved from the casino to the phone in your pocket. Discuss these modern forms with a partner.',
    bullets: [
      'Betting apps let people place bets 24 hours a day, often during a live match.',
      'Scratch cards and online instant-win games give a result in seconds, which can make them very habit-forming.',
      'Loot boxes in video games let players pay for a random reward. Some countries now treat them as gambling.',
      'Warning signs of addiction include chasing losses, hiding gambling from family and borrowing money to bet.',
      'Help is available: in the UK, GamCare and the National Gambling Helpline offer free, confidential support. Many countries have similar services.',
    ],
  },
];

export const modalsPractice: Activity[] = [
  {
    type: 'multiple-choice',
    title: '4b · Choose the modal',
    body: 'Choose should, would or could to complete each sentence.',
    mcq: [
      { question: 'You ___ set a spending limit before you start playing.', options: ['should', 'would', 'could'], answerIndex: 0 },
      { question: 'If I won the lottery, I ___ pay off my parents’ mortgage.', options: ['should', 'would', 'could'], answerIndex: 1 },
      { question: 'I’m not sure, but the jackpot ___ be over £100 million this week.', options: ['should', 'would', 'could'], answerIndex: 2 },
      { question: '___ you lend me £20 until Friday?', options: ['Should', 'Could', 'Would'], answerIndex: 1 },
      { question: 'He lost everything. He ___ have stopped when he was winning.', options: ['should', 'would', 'could'], answerIndex: 0 },
      { question: 'If she had bought a ticket, she ___ have won – her numbers came up!', options: ['should', 'would', 'could'], answerIndex: 1 },
      { question: 'When I was younger, I ___ count cards really fast.', options: ['should', 'would', 'could'], answerIndex: 2 },
      { question: 'You ___ try calling a helpline – they are free and confidential.', options: ['would', 'could', 'should have'], answerIndex: 1 },
    ],
  },
  {
    type: 'type-blanks',
    title: '4c · Complete the advice',
    body: 'Type should, would or could, or the past form (should have / would have / could have).',
    blanks: [
      { prompt: 'Gamblers ___ never borrow money to place a bet.', answer: 'should' },
      { prompt: 'I ___ quit my job tomorrow if I hit the jackpot.', answer: 'would' },
      { prompt: 'If he’d told us about his debts earlier, we ___ helped him.', answer: 'could have' },
      { prompt: 'I regret it. I ___ listened to my wife.', answer: 'should have' },
      { prompt: 'If I were you, I ___ delete that betting app.', answer: 'would' },
      { prompt: 'Online casinos ___ be more dangerous than real ones because they never close.', answer: 'could' },
    ],
  },
  {
    type: 'multiple-choice',
    title: '4d · Find the correct sentence',
    body: 'One sentence in each group is correct. Choose it.',
    mcq: [
      { question: 'Advice', options: ['You should to stop gambling.', 'You should stop gambling.', 'You should stopping gambling.'], answerIndex: 1 },
      { question: 'Imagined situation', options: ['If I would win, I would travel.', 'If I won, I would travel.', 'If I won, I will travel.'], answerIndex: 1 },
      { question: 'Past regret', options: ['I should have saved my money.', 'I should saved my money.', 'I should had saved my money.'], answerIndex: 0 },
      { question: 'Past possibility', options: ['He could lost his house.', 'He could have lose his house.', 'He could have lost his house.'], answerIndex: 2 },
      { question: 'Polite request', options: ['Would you mind to help me?', 'Could you help me?', 'Should you help me?'], answerIndex: 1 },
    ],
  },
];

export const videoActivities: Activity[] = [
  {
    type: 'matching',
    title: '5a · Before you watch — poker words',
    body: 'Lady Gaga’s song Poker Face uses the language of card games. Match the words with their meanings.',
    pairs: [
      { id: 1, left: 'poker face', right: 'an expression that shows no feelings' },
      { id: 2, left: 'bluff', right: 'pretend you have better cards than you do' },
      { id: 3, left: 'hold ’em', right: 'a popular type of poker (Texas hold ’em)' },
      { id: 4, left: 'fold', right: 'give up your cards and stop playing the round' },
      { id: 5, left: 'all in', right: 'bet everything you have' },
    ],
  },
  { type: 'video', title: '5b · Watch the video', videoId: POKER_FACE_VIDEO_ID, videoLabel: 'Lady Gaga – Poker Face (official video)' },
  {
    type: 'multiple-choice',
    title: '5c · While you watch',
    body: 'Watch the video and answer the questions.',
    mcq: [
      { question: 'Where does the video begin?', options: ['by a swimming pool', 'in a casino', 'on a boat'], answerIndex: 0 },
      { question: 'Which game appears in the video?', options: ['roulette', 'strip poker', 'bingo'], answerIndex: 1 },
      { question: 'What kind of dog appears in the video?', options: ['Great Danes', 'poodles', 'bulldogs'], answerIndex: 0 },
      { question: 'What is the overall mood of the video?', options: ['sad and quiet', 'glamorous and playful', 'scary and dark'], answerIndex: 1 },
    ],
  },
  {
    type: 'discussion',
    title: '5d · After you watch',
    body: 'Discuss with a partner. Use should, would and could in your answers.',
    bullets: [
      'Outside card games, when might you need a “poker face” — at work, in a negotiation, in a relationship?',
      'Could you keep a poker face if you won a lot of money? What would you do?',
      'Should pop stars use gambling images in songs and videos? Why or why not?',
      'Would a song like this make gambling seem more exciting to young people?',
    ],
  },
];

export const finalTasks: Activity[] = [
  {
    type: 'task',
    title: '6 · Role-play: a friend in trouble',
    body: 'Student A: you have been betting on football every day and you have lost a lot of money. You haven’t told your partner. Student B: you are A’s friend. Give advice using should, could and If I were you, I would…. Then swap roles.',
    bullets: ['You should talk to someone you trust.', 'You could delete the apps on your phone.', 'If I were you, I would set up a bank block.', 'You shouldn’t try to win the money back.'],
  },
];

export const advicePhrases = [
  'I think you should…',
  'You could try…',
  'If I were you, I would…',
  'It might be a good idea to…',
  'You shouldn’t…',
  'Have you thought about…?',
];
