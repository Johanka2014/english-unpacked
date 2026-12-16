import { test, expect } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import ReadingUnit13 from "../src/components/bb-upper/ReadingUnit13";

const html = renderToStaticMarkup(createElement(ReadingUnit13));

test("each sentence is printed once, not repeated for every gap", () => {
  const sentences = [
    "For customers, the bottom line is how soon they can take their families on a free vacation",
    "Although business people do not appreciate having to mix with ordinary tourists",
    "As a result, profits are up by nearly 30% this year",
    "But respondents almost universally praised the company for its consistency",
    "39% said the quality of the guest rooms was the most important thing",
    "Every day, there is a 15-minute exercise on things like how to greet a guest",
    "Good hotels need to be able to provide good meals as well",
    "They often singled out the company",
  ];

  for (const sentence of sentences) {
    const occurrences = html.split(sentence).length - 1;
    expect(occurrences).toBe(1);
  }
});

test("all five gaps offer the eight letters A to H", () => {
  for (let gap = 1; gap <= 5; gap += 1) {
    for (const letter of "ABCDEFGH") {
      expect(html).toContain(`Gap ${gap}: sentence ${letter}`);
    }
  }
});
