/**
 * SAMPLE DATA for the facilitator prototype: one invented cohort.
 *
 * What a facilitator can see is deliberately narrow: participation metadata,
 * plus whatever a student has explicitly chosen to share. There is no field
 * here for private reflections, because the facilitator view never gets them.
 */

import type { CircleMode, StageId } from "../content/circle";
import type { EngineId } from "../content/framework";

export type CohortStudent = {
  id: string;
  name: string;
  mode: CircleMode;
  started: number;
  closed: number;
  /** Where the most recent Circle currently sits. */
  at: StageId | "reality" | "closed" | "none";
  engine?: EngineId;
  quietDays: number;
  privateCircles: number;
  shared: { kind: "takeaway" | "full"; text: string; daysAgo: number }[];
  asked?: string; // the student asked for a conversation
};

export const COHORT = {
  name: "Cohort 26-A",
  programme: "Study Success — Semester 1",
  org: "Hogeschool Westerkwartier",
  weeks: 20,
  week: 13,
};

export const STUDENTS: CohortStudent[] = [
  { id: "s1", name: "Iris J.", mode: "independent", started: 5, closed: 4, at: "reality", engine: "decisions", quietDays: 1, privateCircles: 3, shared: [{ kind: "takeaway", text: "The essay only gets attention when I book it before the week starts.", daysAgo: 9 }] },
  { id: "s2", name: "Milan P.", mode: "guided", started: 2, closed: 1, at: "try", engine: "execution", quietDays: 4, privateCircles: 2, shared: [], asked: "Could we look at my experiment together? I think it's too big." },
  { id: "s3", name: "Noor A.", mode: "accelerated", started: 9, closed: 8, at: "closed", engine: "habits", quietDays: 2, privateCircles: 7, shared: [{ kind: "takeaway", text: "Two minutes after coffee is enough to get me to the desk.", daysAgo: 12 }, { kind: "takeaway", text: "I don't need the worksheet for the small ones any more.", daysAgo: 3 }] },
  { id: "s4", name: "Jesse V.", mode: "guided", started: 1, closed: 0, at: "notice", quietDays: 19, privateCircles: 1, shared: [] },
  { id: "s5", name: "Amira K.", mode: "independent", started: 4, closed: 3, at: "learn", engine: "energy", quietDays: 0, privateCircles: 2, shared: [{ kind: "full", text: "Shared a whole Circle: whether moving hard reading to the morning changes anything.", daysAgo: 5 }] },
  { id: "s6", name: "Tim d. W.", mode: "guided", started: 3, closed: 1, at: "guess", engine: "focus", quietDays: 6, privateCircles: 3, shared: [] },
  { id: "s7", name: "Lieke B.", mode: "independent", started: 6, closed: 5, at: "reality", engine: "support", quietDays: 3, privateCircles: 5, shared: [{ kind: "takeaway", text: "Asking the support office what the form was actually asking for took ten minutes.", daysAgo: 15 }] },
  { id: "s8", name: "Ravi S.", mode: "guided", started: 0, closed: 0, at: "none", quietDays: 31, privateCircles: 0, shared: [] },
  { id: "s9", name: "Elin H.", mode: "accelerated", started: 7, closed: 7, at: "closed", engine: "learning", quietDays: 5, privateCircles: 6, shared: [{ kind: "takeaway", text: "My Best Guess was wrong, and that was the useful part.", daysAgo: 6 }] },
];
