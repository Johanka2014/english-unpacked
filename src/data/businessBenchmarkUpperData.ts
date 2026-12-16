export interface BBUpperSkill {
  id: string;
  title: string;
  description: string;
  type: 'reading' | 'listening' | 'writing' | 'speaking' | 'vocabulary' | 'grammar';
  audioTrack?: string; // placeholder for audio file links
  content?: any;
}

export interface BBUpperModule {
  id: string;
  number: number;
  title: string;
  isGrammarWorkshop?: boolean;
  skills: BBUpperSkill[];
}

export const bbUpperModules: BBUpperModule[] = [
  // --- Units 1–4 ---
  {
    id: 'staff-development-and-training',
    number: 1,
    title: 'Staff Development and Training',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Introductory discussion about work, study and career plans', type: 'vocabulary', content: true },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Job training: bonus schemes, promotion, training budget, learning goals', type: 'vocabulary', content: true },
      { id: 'grammar', title: 'Grammar', description: 'Comparison of adjectives and adverbs', type: 'grammar', content: true },
      { id: 'reading', title: 'Reading', description: 'Recruitment brochure', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Conversation about a training course', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Who should pay for training? Preparing a staff training scheme', type: 'speaking' },
    ],
  },
  {
    id: 'job-descriptions',
    number: 2,
    title: 'Job Descriptions',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Job title abbreviations, matching descriptions to roles, and vocabulary building', type: 'vocabulary', content: true },
      { id: 'reading', title: 'Reading', description: 'Brief job descriptions; A human resources manager', type: 'reading', content: true },
      { id: 'listening', title: 'Listening', description: 'What people like about their jobs', type: 'listening', audioTrack: '', content: true },
      { id: 'listening-2', title: 'Listening: A Human Resources Manager', description: 'Christina Bunt from Tesco talks about her job in HR', type: 'listening', audioTrack: '', content: true },
      
      { id: 'vocabulary', title: 'Vocabulary', description: 'Acronyms for job titles; Job titles; Describing your job; Job descriptions', type: 'vocabulary', content: true },
    ],
  },
  {
    id: 'letters-of-enquiry-and-applications',
    number: 3,
    title: 'Letters of Enquiry and Applications',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'What makes a company a great place to work? Useful language for talking about importance', type: 'speaking', content: true },
      { id: 'reading', title: 'Reading: Job Satisfaction at EMI', description: 'Four EMI Music employees describe what they love about their jobs', type: 'reading', content: true },
      { id: 'listening', title: 'Listening: Advice on Job Applications', description: 'Five HR officers give advice about applying for jobs', type: 'listening', audioTrack: '', content: true },
      { id: 'writing-letter', title: 'Writing: A Letter of Enquiry', description: 'Structure, sample letter and complex questions for a letter of enquiry', type: 'writing', content: true },
      { id: 'writing-email', title: 'Writing: An Email of Application', description: 'Choose the more formal phrase in a model email of application', type: 'writing', content: true },
      { id: 'speaking', title: 'Speaking: Talking Point', description: 'Discussion about job applications, interviews and great workplaces', type: 'speaking', content: true },
      { id: 'vocabulary', title: 'Vocabulary & Grammar', description: 'Work words, prepositions in letters of enquiry, and complex questions practice', type: 'vocabulary', content: true },
    ],
  },
  {
    id: 'telephone-skills',
    number: 4,
    title: 'Telephone Skills',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Discussion: phoning in English, common problems and how to prepare', type: 'speaking', content: true },
      { id: 'listening-1', title: 'Listening: Telephone Language', description: 'Hotel reservation: complete the form and the extracts from the call', type: 'listening', audioTrack: '', content: true },
      { id: 'speaking', title: 'Speaking: Role-plays & Talking Point', description: 'Booking a meeting room; Recruiting an assistant; Telephone-skills course', type: 'speaking', content: true },
      { id: 'reading-1', title: 'Reading: A Telephone Quiz', description: '10 questions on how to speak on the phone in English', type: 'reading', content: true },
      { id: 'listening-2', title: 'Listening: Enquiring About a Job', description: 'Tick the phrases used and complete the notes from the call', type: 'listening', audioTrack: '', content: true },
      { id: 'reading-2', title: 'Reading: Phone-Answering Tips', description: 'Texts A & B: advice from Susan Ward on winning business by phone', type: 'reading', content: true },
      { id: 'workbook', title: 'Workbook: Telephone Practice', description: 'Match advice to telephone conversations and complete two gap-fill calls', type: 'reading', content: true },
    ],
  },
  {
    id: 'grammar-workshop-1',
    number: 0,
    title: 'Grammar Workshop 1 (Units 1–4)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'Comparison of adjectives; Forming questions; Asking complex questions; Formal/informal style', type: 'grammar' },
    ],
  },

  // --- Units 5–8 ---
  {
    id: 'promotional-activities-and-branding',
    number: 5,
    title: 'Promotional Activities and Branding',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Promotional activities: advantages, disadvantages and choosing the right channel', type: 'speaking', content: true },
      { id: 'reading', title: 'Reading', description: 'Promoting AXE — how Unilever launched its deodorant spray in the USA', type: 'reading', content: true },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Marketing terms from the AXE text: launch, ploys, hits, brand awareness, market share…', type: 'vocabulary', content: true },
      { id: 'speaking', title: 'Speaking', description: 'Role-play: prepare a promotional campaign to launch a shampoo', type: 'speaking', content: true },
      { id: 'listening', title: 'Listening', description: "Christina Bunt on Tesco's own brands", type: 'listening', audioTrack: '', content: true },
      { id: 'reading-2', title: 'Reading 2', description: 'The power of brands — matching statements to extracts from an article', type: 'reading', content: true },
      { id: 'talking-point', title: 'Talking Point', description: 'Discuss a brand you know: image, feelings, marketing', type: 'speaking', content: true },
      { id: 'workbook', title: 'Workbook', description: 'Vocabulary multi-choice and grammar: countable/uncountable nouns and -ing/infinitive', type: 'grammar', content: true },
    ],
  },
  {
    id: 'new-product-development',
    number: 6,
    title: 'New Product Development',
    skills: [
      { id: 'reading', title: 'Reading', description: "Developing and launching 'chai'", type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Developing and launching a new product', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: New products; Launching a product; Role-play: Promoting a new service', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Entrepreneurial, upmarket, etc.; Marketing vocabulary; Expressing purpose', type: 'vocabulary' },
    ],
  },
  {
    id: 'a-stand-at-a-trade-fair',
    number: 7,
    title: 'A Stand at a Trade Fair',
    skills: [
      { id: 'reading', title: 'Reading', description: 'The International Food Exhibition', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Conversation with a trade-fair organiser', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'An email giving information; A fax answering enquiries; A memo informing staff', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Trade fairs; Forming questions', type: 'speaking' },
    ],
  },
  {
    id: 'establishing-relationships-and-negotiating',
    number: 8,
    title: 'Establishing Relationships and Negotiating',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Discussion: How retailers find new products and what makes a good negotiator', type: 'speaking', content: true },
      { id: 'listening-1', title: 'Listening: Establishing a Business Relationship', description: 'Buyers and salespeople meeting at a trade fair — order topics and complete the conversation', type: 'listening', audioTrack: '', content: true },
      { id: 'reading', title: 'Reading: Asking About a Product', description: 'The Talking Kitchen Scale — complete the questions buyers ask sellers', type: 'reading', audioTrack: '', content: true },
      { id: 'vocabulary', title: 'Vocabulary: Terms and Conditions', description: 'Match key trading vocabulary and classify discount, payment and delivery terms', type: 'vocabulary', content: true },
      { id: 'listening-2', title: 'Listening: Negotiating a Deal', description: 'Tessa, Susie and Jack negotiate — note the final terms of the agreement', type: 'listening', audioTrack: '', content: true },
      { id: 'grammar', title: 'Grammar Workshop: First Conditional', description: 'Match clauses and complete sentences using the first conditional', type: 'grammar', content: true },
      { id: 'writing', title: 'Writing: Summarising an Agreement', description: 'Write an email summarising the deal you negotiated', type: 'writing', content: true },
      { id: 'speaking', title: 'Speaking: Negotiating Role-play', description: 'Role-play cards for negotiating CorkPops and Speedy Peel deals', type: 'speaking', content: true },
    ],
  },
  {
    id: 'grammar-workshop-2',
    number: 0,
    title: 'Grammar Workshop 2 (Units 5–8)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'Expressing purpose; First conditional; Forming questions', type: 'grammar' },
    ],
  },

  // --- Units 9–12 ---
  {
    id: 'going-it-alone',
    number: 9,
    title: 'Going It Alone',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Buying into a franchise; Advice on buying a franchise', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Why start your own business?; Questions to ask a franchiser', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'A letter to a franchiser', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Why start your own business?', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Make a go, expertise, premises, mortgage, etc.; Financial terms', type: 'vocabulary' },
      { id: 'grammar', title: 'Grammar', description: 'Tenses in time clauses', type: 'grammar' },
    ],
  },
  {
    id: 'financing-the-start-up',
    number: 10,
    title: 'Financing the Start-Up',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Match statements with people; Discussion: If you started your own business...', type: 'speaking', content: true },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Start-up opportunities: raise, borrow, carry out, launch, cover, write, repay + business collocations', type: 'vocabulary', content: true },
      { id: 'listening-1', title: 'Listening: Food Consultancy', description: 'Jane Milton talks about setting up notjustfood consultancy — complete the notes', type: 'listening', audioTrack: '', content: true },
      { id: 'reading', title: 'Reading: Raising Finance', description: 'Bank loans, friends & family, venture capital — match statements to paragraphs', type: 'reading', content: true },
      { id: 'speaking', title: 'Role-play: Business Advice', description: 'Entrepreneurs consult business advisors on financing a small printing business', type: 'speaking', content: true },
      { id: 'listening-2', title: 'Listening: Multimedia Company', description: 'Lewis Bronze on setting up Espresso Ltd — multiple-choice questions', type: 'listening', audioTrack: '', content: true },
      { id: 'talking-point', title: 'Talking Point', description: 'What is important when looking for finance to start a business?', type: 'speaking', content: true },
      { id: 'grammar-workshop', title: 'Grammar Workshop', description: 'The second conditional — imaginary & hypothetical situations', type: 'grammar', content: true },
    ],
  },
  {
    id: 'starting-up-in-a-new-location',
    number: 11,
    title: 'Starting Up in a New Location',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Read an email about opening an R&D facility in Scotland; Discuss location factors', type: 'speaking', content: true },
      { id: 'listening', title: 'Listening: A New Location in Scotland', description: 'Listen and complete notes about opening a facility in Scotland', type: 'listening', content: true },
      { id: 'reading', title: 'Reading: Glasgow or Edinburgh?', description: 'Match Alicia\'s notes to the correct city using Scottish Enterprise information', type: 'reading', content: true },
      { id: 'reading-proposal', title: 'Reading: A Proposal', description: 'Read and complete a business proposal with gap-fill exercise', type: 'reading', content: true },
      { id: 'writing', title: 'Writing: Making Recommendations', description: 'Learn recommendation phrases, highlight them in a proposal, and write your own', type: 'writing', content: true },
      { id: 'grammar-workshop', title: 'Grammar Workshop: Contrasting Ideas', description: 'Learn to use although, however, on the other hand, in spite of and despite', type: 'grammar', content: true },
      { id: 'talking-point', title: 'Talking Point: Agents and Distributors', description: 'Gap-fill and discussion: agents, distributors and joint ventures', type: 'speaking', content: true },
      { id: 'writing-proposal', title: 'Writing: A Distributor Proposal', description: 'Write a proposal recommending a distributor using the adverts and model proposal', type: 'writing', content: true },
      { id: 'vocabulary', title: 'Vocabulary Practice', description: 'Odd one out, compound nouns and adjectives exercises', type: 'vocabulary', content: true },
    ],
  },
  {
    id: 'presenting-your-business-idea',
    number: 12,
    title: 'Presenting Your Business Idea',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Discuss giving presentations and label items of presentation equipment', type: 'vocabulary', content: true },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Match descriptions to presentation equipment; signalling phrases for presentations', type: 'vocabulary', content: true },
      { id: 'listening', title: 'Listening: Signalling a Presentation', description: 'Peter Furlong presents Clock Options Express — match signalling phrases and complete notes', type: 'listening', audioTrack: '', content: true },
      { id: 'reading', title: 'Reading: Making the Most of Presentations', description: 'Read advice paragraphs A–D and match the eight pieces of advice', type: 'reading', content: true },
      { id: 'speaking', title: 'Speaking: Structure & Role-play', description: 'Order the seven stages of a presentation and prepare a business angel pitch', type: 'speaking', content: true },
      { id: 'grammar', title: 'Grammar Workshop: Modal Verbs', description: 'Match modal-verb meanings, rewrite sentences and choose the best modal verb', type: 'grammar', content: true },
    ],
  },
  {
    id: 'grammar-workshop-3',
    number: 0,
    title: 'Grammar Workshop 3 (Units 9–12)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'Tenses in time clauses; The second conditional; Comparing and contrasting ideas; Modal verbs', type: 'grammar' },
    ],
  },

  // --- Units 13–16 ---
  {
    id: 'business-hotels-and-sales',
    number: 13,
    title: 'Business Hotels and Sales Conferences',
    skills: [
      { id: 'getting-started', title: 'Getting Started', description: 'Discussion: business travellers vs tourists; ranking hotel amenities', type: 'speaking', content: true },
      { id: 'writing', title: 'Writing: Results of a Survey', description: 'Gap-fill a survey paragraph, write paragraphs from two charts, plus extra travel survey practice', type: 'writing', content: true },
      { id: 'reading', title: 'Reading: Business Accommodation', description: 'Home Sweet Hotel — choose the best sentence A–H for each gap', type: 'reading', content: true },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Find words and phrases in the Home Sweet Hotel article', type: 'vocabulary', content: true },
      { id: 'talking-point-1', title: 'Talking Point: Presenting Your Opinions', description: 'Mini-presentations on business hotels, foreign trips and airlines, plus an old hotel presentation', type: 'speaking', content: true },
      { id: 'listening', title: 'Listening: Conference Problems', description: 'Five colleagues complain about conferences — match the topic and complete extracts', type: 'listening', audioTrack: '/__l5e/assets-v1/2ec56e82-6d79-4f7b-88c2-99e18295c630/unit13-listening.mp3', content: true },
      { id: 'reading-2', title: 'Reading: Planning a Lively Sales Conference', description: 'Bye-bye BORING — choose the best word for each gap', type: 'reading', content: true },
      { id: 'talking-point-2', title: 'Talking Point: Planning a Conference', description: 'Plan a two-day company conference with a partner or group', type: 'speaking', content: true },
      { id: 'grammar', title: 'Grammar Workshop: While/Whereas & Modal Perfect Forms', description: 'Contrasting ideas with while/whereas and modal verbs: perfect forms', type: 'grammar', content: true },
      { id: 'workbook', title: 'Workbook: Hotel Letter & Grammar', description: 'Hotel-booking letter gap-fill, survey paragraphs and should have practice', type: 'grammar', content: true },
    ],
  },
  {
    id: 'business-conferences',
    number: 14,
    title: 'Business Conferences',
    skills: [
      { id: 'reading', title: 'Reading', description: 'A conference programme; A destination management company', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Arranging conference facilities', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'Networking at a conference', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Planning a conference; Role-play: Networking; Discussion: Choosing a conference destination', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Conference vocabulary: keynote speech, tailor, etc.; Networking, reinventing, enhancing', type: 'vocabulary' },
    ],
  },
  {
    id: 'reports',
    number: 15,
    title: 'Reports',
    skills: [
      { id: 'reading', title: 'Reading', description: 'The Forest Conference Centre', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'A report on the use of private company jets', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'A report on the use of private company jets', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Saying what charts show; Discussion: Private jets', type: 'speaking' },
    ],
  },
  {
    id: 'business-meetings',
    number: 16,
    title: 'Business Meetings',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Think before you meet', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Talking about meetings', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'A report about meetings; An email agreeing to a meeting', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Meetings; A survey of meetings; Speaking at a meeting; Role-play: A finance meeting', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Types of meeting; Meeting vocabulary; Verbs for meetings; Expressing opinions', type: 'vocabulary' },
      { id: 'grammar', title: 'Grammar', description: 'Using the passive', type: 'grammar' },
    ],
  },
  {
    id: 'grammar-workshop-4',
    number: 0,
    title: 'Grammar Workshop 4 (Units 13–16)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'While and whereas for contrasting ideas; Modal verbs: perfect forms; Passives 1 & 2; Too/enough', type: 'grammar' },
    ],
  },

  // --- Units 17–20 ---
  {
    id: 'new-technologies-and-change',
    number: 17,
    title: 'New Technologies and Change',
    skills: [
      { id: 'reading', title: 'Reading', description: 'The Internet and change; Change at Adobe Systems', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Changes at work', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Discussions: New technologies and change; What is important when making changes?; Role-play: Introducing new technology', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Vocabulary for expressing changes; New technology, customer base', type: 'vocabulary' },
    ],
  },
  {
    id: 'using-the-internet',
    number: 18,
    title: 'Using the Internet',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Website design', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'E-shopping at Tesco.com', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'Email requesting an upgrade to a website', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussions: Your favourite websites; What is important when buying over the Internet?', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Knowledge worker, licence fees, applications, etc.; Computers; Internet; Straightforward, target audience', type: 'vocabulary' },
    ],
  },
  {
    id: 'flexible-working',
    number: 19,
    title: 'Flexible Working',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Reading a report; A staff survey', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'A working party', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'Report on staff survey to modernise office', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: The results of a survey', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Flexible working; Expressing numbers; Reported speech; Reporting verbs', type: 'vocabulary' },
    ],
  },
  {
    id: 'offshoring-and-outsourcing',
    number: 20,
    title: 'Offshoring and Outsourcing',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Can outsourcing work for small businesses?; Offshoring from Britain', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'What should we offshore?', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Advantages/disadvantages of offshoring; Role-plays: Offshoring parts of a clothing manufacturer; Outsourcing to reduce risk', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Discussion phrases; Expressing causes', type: 'vocabulary' },
    ],
  },
  {
    id: 'grammar-workshop-5',
    number: 0,
    title: 'Grammar Workshop 5 (Units 17–20)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'Used to; Articles; Reported speech', type: 'grammar' },
    ],
  },

  // --- Units 21–24 ---
  {
    id: 'customer-loyalty',
    number: 21,
    title: 'Customer Loyalty',
    skills: [
      { id: 'reading', title: 'Reading', description: 'From satisfaction to loyalty', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'A supermarket and customer loyalty', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: What makes you a loyal customer?', type: 'speaking' },
      { id: 'vocabulary', title: 'Vocabulary', description: 'Bond, revenue, vendor, etc.; Relative pronouns', type: 'vocabulary' },
    ],
  },
  {
    id: 'communication-with-customers',
    number: 22,
    title: 'Communication with Customers',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Turning complaints to your advantage; Customer communication at Not Just Food', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Communicating with customers at Espresso; Training in customer communication skills', type: 'listening', audioTrack: '' },
      { id: 'speaking', title: 'Speaking', description: 'Role-play: A staff meeting; Discussion: Effective methods of communication; Advice on dealing with complaints; Role-play: Dealing with losing customers', type: 'speaking' },
    ],
  },
  {
    id: 'corresponding-with-customers',
    number: 23,
    title: 'Corresponding with Customers',
    skills: [
      { id: 'reading', title: 'Reading', description: 'A letter about a new service', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'A letter from a dissatisfied customer', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'A letter about a new service; A letter of complaint', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: Communicating new products and services, keeping customers happy', type: 'speaking' },
    ],
  },
  {
    id: 'a-business-seminar',
    number: 24,
    title: 'A Business Seminar',
    skills: [
      { id: 'reading', title: 'Reading', description: 'Advertisement for a business seminar', type: 'reading' },
      { id: 'listening', title: 'Listening', description: 'Speakers at a business seminar', type: 'listening', audioTrack: '' },
      { id: 'writing', title: 'Writing', description: 'A short talk', type: 'writing' },
      { id: 'speaking', title: 'Speaking', description: 'Discussion: What you can learn from other people in business; Speaking at a business seminar', type: 'speaking' },
    ],
  },
  {
    id: 'grammar-workshop-6',
    number: 0,
    title: 'Grammar Workshop 6 (Units 21–24)',
    isGrammarWorkshop: true,
    skills: [
      { id: 'grammar', title: 'Grammar', description: 'Relative pronouns; Expressing causes; Expressing results', type: 'grammar' },
    ],
  },
];
