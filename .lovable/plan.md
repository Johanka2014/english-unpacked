# Unit 13: add the two photocopiable activities

## What I found

Neither activity in this PDF is in Unit 13 yet, so both need adding.

| Activity in the PDF | Already in the unit? |
| --- | --- |
| Photocopiable activity 1 - An old hotel (invent the hotel details, prepare and give a presentation, feedback) | No |
| Photocopiable activity 2 - Travel survey (three charts about London-Hong Kong business travellers, write three paragraphs) | No |

The Writing page has a similar-looking task with three charts, but that one is the Student's Book survey of hotels (guest rooms, Marriott/Hilton/Westin, hotel cost). The Travel survey is about flights and airlines, so it is a different activity and will not duplicate anything.

## What I will add

### 1. An old hotel - at the end of "Talking Point: Presenting Your Opinions"

This is a presentation task, so it belongs with the other presentation practice.

- A new tile titled "Extra practice: An old hotel", in two columns: the situation on the left (you are PR Directors, the hotel was built in 1910 and has been modernised as a business hotel and conference centre) and a photo of a grand old hotel on the right. On phones it stacks.
- Step 1: the table from the worksheet with a text box beside each of the ten headings (name, location, money invested, number of rooms, quality of rooms, business facilities in rooms, restaurants and bars, conference facilities, other business facilities, other features). Answers are saved automatically and not marked, because students invent them.
- Steps 2-4: the presentation to shareholders, listening as the audience and thinking of questions, and the feedback discussion, shown as numbered steps with a notes box for "what went well" and "what to improve".

### 2. Travel survey - at the end of "Writing: Results of a Survey"

- A new tile titled "Extra practice: Travel survey" with the worksheet instruction.
- The three charts redrawn as upright bar charts, matching the worksheet:

```text
Chart 1  What are the most important amenities for Business-Class Travellers?
         scale 0-40 in steps of 5
         Express check-in 37 | VIP lounge 17 | Wider seats 16

Chart 2  Which is your favourite airline?
         scale 0-35 in steps of 5
         British Airways 27 | Cathay Pacific 33 | Qantas 19

Chart 3  How important is the cost of the ticket in making your travel plans?
         scale 0-60 in steps of 10
         Very important 15 | Quite important 57 | Not important 29
```

  Each chart keeps the worksheet's title, the "per cent" label on the side, horizontal gridlines, the bar order and the labels under the bars.
- Under each chart, a writing box for that paragraph (saved automatically, with a word count), in the same style as the existing writing boxes, plus a model paragraph the student can reveal.
- The "Useful language - Contrasting ideas" box stays last on the page.

### 3. Checks

- Open both pages signed in, on a computer screen and on a phone, and confirm the charts match the worksheet, labels are readable, nothing is cut off and the text boxes save.
- Update the two tile descriptions on the Unit 13 page so they mention the new extra practice.

## Things to confirm

- **Chart numbers.** The worksheet prints no figures on the bars, so I read them from the gridlines. Chart 2 is clear. In charts 1 and 3 some bars end between lines (VIP lounge about 17, Wider seats about 16, Quite important about 57). If you have the exact figures, tell me and I will use them.
- **Hotel photo.** The worksheet photo is a small black-and-white scan from the book, so I will make a new photorealistic photo of a grand early-1900s hotel instead of copying it.
- **Model paragraphs.** The worksheet has no answer key, so the three model paragraphs will be written by me for you to check.

## Technical details

- New `src/components/bb-upper/OldHotelPresentation.tsx` (ungraded inputs, localStorage keys `bb13-oldhotel-*`), rendered at the end of `TalkingPoint1Unit13.tsx` before the Useful language card.
- New `src/components/bb-upper/TravelSurveyWriting.tsx` with typed chart data (`title`, `max`, `step`, `bars`) and a small `VerticalBarChart` built with `recharts` (already installed): `BarChart`, `YAxis domain=[0,max]` with explicit ticks and a "per cent" axis label, horizontal `CartesianGrid`, `ResponsiveContainer` at fixed height, brand royal bars, `aria-label` describing the data. Rendered in `WritingUnit13.tsx` before the Useful language card.
- `WritingBox` is currently local to `WritingUnit13.tsx`; export it and reuse it with keys `bb13-travel-survey-1..3`.
- Image: generate with the Lovable CLI, upload with `lovable-assets`, pointer in `src/assets/bb-upper/`.
- Update the `writing` and `talking-point-1` descriptions in `src/data/businessBenchmarkUpperData.ts`.
- The existing Student's Book charts and the Workbook tile are not touched.
