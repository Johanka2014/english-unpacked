# Unit 13 workbook pages: what is already there and what needs fixing

## What I found

All of the activities on the workbook pages you sent (pages 30-31) are already in Unit 13, in the tile **Workbook: Hotel Letter & Grammar**. Nothing needs adding, so nothing will be duplicated.

| Workbook activity | Already in the unit? |
| --- | --- |
| Vocabulary 1 - hotel-booking letter, 12 gaps with A-D choices | Yes, same words and choices |
| Vocabulary 2 - paragraph with amenity / found / highly / rated / survey | Yes, same text and word box |
| Vocabulary 3 - write a paragraph describing the pie chart | Yes, with a writing box |
| Grammar 1 - should have + verb in brackets, 5 sentences | Yes, same sentences |
| Grammar 2 - finish 4 sentences with should have | Yes, same sentences |

The Writing tile has a similar-looking survey paragraph, but it comes from the Student's Book (1,200 travellers and hotels), so it is a different activity and stays as it is.

## What does not match the workbook

The two charts are not drawn the way the book shows them. Both currently appear as horizontal bars.

1. **Exercise 2 chart** - the book shows an upright bar chart with a scale from 0% to 50% in steps of 10%, and the bars in this order: Good food and drink (35%), Preferential service (42%), Comfortable seats (23%). The site shows sideways bars in a different order with no scale.
2. **Exercise 3 chart** - the book shows a pie chart with three slices: short check-in queues 66%, VIP lounge 23%, friendly treatment 11%. The site shows sideways bars, so the instruction "describe this pie chart" does not make sense to a student.

Two smaller differences:

3. The instruction for exercise 3 says "this chart" instead of "this pie chart".
4. In Grammar 1 the book gives sentence 1 ("should have told") as a worked example; on the site the student has to type it.

## What I will change

1. Redraw the exercise 2 chart as an upright bar chart with the same title, the same bar order as the book, a 0-50% scale with gridlines every 10%, and the three labels under the bars.
2. Redraw the exercise 3 chart as a pie chart with the same title and the three slices labelled with their percentages, as in the book.
3. Correct the exercise 3 instruction to "Write a paragraph describing this pie chart."
4. Show Grammar 1 sentence 1 as a completed example, so students fill in sentences 2-5 (scored out of 4).
5. Check both charts on a computer screen and on a phone, making sure the labels are readable and nothing is cut off.

Everything else in the tile - the letter, the word box, the answers and the writing boxes - stays exactly as it is.

## Technical details

- File: `src/components/bb-upper/WorkbookUnit13.tsx` only.
- Charts: use `recharts` (already installed) - `BarChart` with `YAxis domain={[0, 50]}`, ticks `[0,10,20,30,40,50]`, `%` tick formatter, horizontal `CartesianGrid`; `PieChart` with three `Cell`s and outside labels `name value%`. Wrap each in `ResponsiveContainer` with a fixed height and brand colours (royal blue, navy, orange). Provide an `aria-label` summarising the data.
- Keep bar data order as in the book: 35, 42, 23.
- Grammar 1: render item 1 with a read-only prefilled answer and exclude it from `checkG1`.
- Verify with Playwright signed in at 1280px and 390px on `/bb-upper/business-hotels-and-sales/workbook` (confirm the route first), then read the build log.
